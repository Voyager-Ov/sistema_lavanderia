import request from "supertest";
import jwt from "jsonwebtoken";
import { jest } from "@jest/globals";
import app from "../app.js";
import { closeDatabaseConnection, getSequelize, testDatabaseConnection } from "../config/database.js";
import { getEnvConfig, getJwtSecret, validarVariablesEntorno } from "../config/env.config.js";
import { MODULOS_FASE_1 } from "../constants/domain.constant.js";
import { ROLES } from "../constants/roles.constant.js";
import { verificarToken } from "../middlewares/auth.middleware.js";
import { autorizarRoles } from "../middlewares/role.middleware.js";
import { initModels } from "../models/index.js";
import { AppError } from "../utils/appError.js";

describe("Etapa 0 — Fundación Backend Alquimia Lavandería (Fail-Fast)", () => {
    afterAll(async () => {
        await closeDatabaseConnection();
    });

    test("GET /api/health responde 200 con contrato uniforme y los 8 módulos Fase 1", async () => {
        const res = await request(app).get("/api/health");

        expect(res.status).toBe(200);
        expect(res.body.status).toBe("success");
        expect(res.body.success).toBe(true);
        expect(res.body.data.service).toBe("alquimia-lavanderia-back");
        expect(res.body.data.environment).toBe("test");
        expect(res.body.data.modules).toEqual(MODULOS_FASE_1);
        expect(typeof res.body.data.timestamp).toBe("string");
    });

    test("Rutas inexistentes responden 404 con formato de error unificado", async () => {
        const res = await request(app).get("/api/ruta-inexistente");

        expect(res.status).toBe(404);
        expect(res.body.success).toBe(false);
        expect(res.body.error).toBe("NOT_FOUND");
        expect(res.body.message).toContain("Ruta no encontrada");
    });

    test("JSON malformado en request body responde 400 BAD_JSON vía errorHandler", async () => {
        const res = await request(app)
            .post("/api/auth")
            .set("Content-Type", "application/json")
            .send("{ json_invalido ");

        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
        expect(res.body.error).toBe("BAD_JSON");
    });

    test("CORS rechaza con 403 orígenes no declarados en FRONTEND_URL", async () => {
        const res = await request(app)
            .get("/api/health")
            .set("Origin", "https://origen-no-autorizado.example");

        expect(res.status).toBe(403);
        expect(res.body.success).toBe(false);
        expect(res.body.error).toBe("CORS_FORBIDDEN");
    });

    test.each(MODULOS_FASE_1)("Módulo montado /api/%s responde 501 NOT_IMPLEMENTED en Etapa 0", async (modulo) => {
        const res = await request(app).get(`/api/${modulo}`);

        expect(res.status).toBe(501);
        expect(res.body.success).toBe(false);
        expect(res.body.error).toBe("NOT_IMPLEMENTED");
    });

    test("Singleton Sequelize conecta correctamente con SQLite :memory: en test", async () => {
        const sequelize = await testDatabaseConnection();
        const { sequelize: sameInstance } = initModels();

        expect(sequelize).toBe(sameInstance);
        expect(getSequelize().getDialect()).toBe("sqlite");
    });

    test("Fail-Fast de env.config falla ante variables faltantes o PORT inválido", () => {
        const snapshot = {
            NODE_ENV: process.env.NODE_ENV,
            PORT: process.env.PORT,
            DATABASE_URL: process.env.DATABASE_URL,
            JWT_SECRET: process.env.JWT_SECRET,
            JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
            FRONTEND_URL: process.env.FRONTEND_URL
        };

        try {
            process.env.NODE_ENV = "production";
            delete process.env.DATABASE_URL;
            delete process.env.JWT_SECRET;

            expect(() => validarVariablesEntorno()).toThrow(/Configuración incompleta/);
            expect(() => getJwtSecret()).toThrow(/JWT_SECRET/);

            process.env.DATABASE_URL = "postgresql://localhost:5432/test";
            process.env.JWT_SECRET = "secret_valido";
            process.env.PORT = "abc";
            expect(() => validarVariablesEntorno()).toThrow(/PORT/);
            expect(() => getEnvConfig()).toThrow(/PORT/);
        } finally {
            for (const [key, val] of Object.entries(snapshot)) {
                if (val === undefined) {
                    delete process.env[key];
                } else {
                    process.env[key] = val;
                }
            }
        }
    });

    test("AppError exige message, statusCode y code explícitos sin defaults silenciosos", () => {
        expect(() => new AppError("Solo mensaje")).toThrow(TypeError);
        expect(() => new AppError("Sin code", 400)).toThrow(TypeError);
    });

    test("verificarToken rechaza tokens con claims faltantes sin rellenar nulls ni undefined", () => {
        const incompleteToken = jwt.sign({ id: 10, rol: ROLES.ADMIN }, getJwtSecret());
        const nextIncomplete = jest.fn();

        verificarToken({ headers: { authorization: `Bearer ${incompleteToken}` } }, {}, nextIncomplete);
        expect(nextIncomplete.mock.calls[0][0].statusCode).toBe(401);
        expect(nextIncomplete.mock.calls[0][0].code).toBe("INVALID_TOKEN");
    });

    test("Middlewares auth y role validan JWT completo y RBAC estricto", () => {
        const nextMissing = jest.fn();
        verificarToken({ headers: {} }, {}, nextMissing);
        expect(nextMissing.mock.calls[0][0].statusCode).toBe(401);

        const token = jwt.sign(
            { id: 10, nombre: "Lorena", rol: ROLES.ADMIN, sesionId: 55, empleadoId: 1 },
            getJwtSecret()
        );
        const reqValid = { headers: { authorization: `Bearer ${token}` }, body: { empleadoId: 999 } };
        const nextValid = jest.fn();

        verificarToken(reqValid, {}, nextValid);
        expect(nextValid).toHaveBeenCalledWith();
        expect(reqValid.user).toEqual({
            id: 10,
            nombre: "Lorena",
            rol: ROLES.ADMIN,
            sesionId: 55,
            empleadoId: 1
        });

        const roleGuardAdmin = autorizarRoles(ROLES.ADMIN);
        const nextRoleOk = jest.fn();
        roleGuardAdmin(reqValid, {}, nextRoleOk);
        expect(nextRoleOk).toHaveBeenCalledWith();

        const nextForbidden = jest.fn();
        roleGuardAdmin({ user: { id: 11, rol: ROLES.EMPLEADA } }, {}, nextForbidden);
        expect(nextForbidden.mock.calls[0][0].statusCode).toBe(403);
    });
});
