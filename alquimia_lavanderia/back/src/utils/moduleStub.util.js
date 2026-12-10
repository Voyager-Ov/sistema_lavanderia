import express from "express";
import { AppError } from "./appError.js";

/**
 * Construye un router stub con respuesta 501 Not Implemented para módulos en Etapa 0.
 *
 * @param {string} moduleName - Nombre del subdominio de negocio.
 * @param {string} summary - Descripción breve del alcance futuro del módulo.
 * @returns {import("express").Router}
 */
export const buildModuleStubRouter = (moduleName, summary) => {
    const router = express.Router();

    router.use((req, res, next) => {
        next(
            new AppError(
                `El módulo '${moduleName}' aún no está implementado en Etapa 0.`,
                501,
                "NOT_IMPLEMENTED",
                { module: moduleName, summary }
            )
        );
    });

    return router;
};
