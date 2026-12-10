import "dotenv/config";
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { validarVariablesEntorno, getEnvConfig } from "./config/env.config.js";
import { MODULOS_FASE_1 } from "./constants/domain.constant.js";
import { corsMiddleware } from "./middlewares/cors.middleware.js";
import { requestLogger } from "./middlewares/requestLogger.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { AppError } from "./utils/appError.js";
import { successResponse } from "./utils/response.util.js";

import authRoutes from "./modules/auth/auth.routes.js";
import clientesRoutes from "./modules/clientes/clientes.routes.js";
import serviciosRoutes from "./modules/servicios/servicios.routes.js";
import suscripcionesRoutes from "./modules/suscripciones/suscripciones.routes.js";
import pedidosRoutes from "./modules/pedidos/pedidos.routes.js";
import cobrosRoutes from "./modules/cobros/cobros.routes.js";
import cajaRoutes from "./modules/caja/caja.routes.js";
import reportesRoutes from "./modules/reportes/reportes.routes.js";

validarVariablesEntorno();

const MODULE_ROUTES = [
    { path: "/api/auth", router: authRoutes },
    { path: "/api/clientes", router: clientesRoutes },
    { path: "/api/servicios", router: serviciosRoutes },
    { path: "/api/suscripciones", router: suscripcionesRoutes },
    { path: "/api/pedidos", router: pedidosRoutes },
    { path: "/api/cobros", router: cobrosRoutes },
    { path: "/api/cajas", router: cajaRoutes },
    { path: "/api/reportes", router: reportesRoutes }
];

const app = express();

app.use(helmet());
app.use(corsMiddleware);
app.use(express.json({ limit: "1mb" }));
app.use(requestLogger);

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => process.env.NODE_ENV === "test",
    handler: (_req, _res, next) => {
        next(new AppError("Has excedido el límite de peticiones. Intenta más tarde.", 429, "RATE_LIMIT_EXCEEDED"));
    }
});

app.use("/api", apiLimiter);

app.get("/api/health", (_req, res) => {
    const { nodeEnv } = getEnvConfig();
    return successResponse(res, 200, "Alquimia Lavandería API operativa", {
        service: "alquimia-lavanderia-back",
        environment: nodeEnv,
        modules: MODULOS_FASE_1,
        timestamp: new Date().toISOString()
    });
});

for (const { path, router } of MODULE_ROUTES) {
    app.use(path, router);
}

app.use((req, _res, next) => {
    next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404, "NOT_FOUND"));
});

app.use(errorHandler);

export default app;
