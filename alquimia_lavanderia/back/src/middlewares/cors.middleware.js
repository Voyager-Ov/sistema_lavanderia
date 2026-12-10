import cors from "cors";
import { AppError } from "../utils/appError.js";

const buildAllowedOrigins = () => {
    const configuredOrigins = (process.env.FRONTEND_URL || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);

    if (process.env.NODE_ENV !== "production") {
        configuredOrigins.push("http://localhost:3000", "http://127.0.0.1:3000");
    }

    return new Set(configuredOrigins);
};

/**
 * Middleware CORS estricto para entorno single-tenant de Alquimia Lavandería.
 */
export const corsMiddleware = cors({
    origin: (origin, callback) => {
        if (!origin) {
            return callback(null, true);
        }

        const allowedOrigins = buildAllowedOrigins();
        if (allowedOrigins.has(origin) || process.env.NODE_ENV !== "production") {
            return callback(null, true);
        }

        return callback(new AppError("Origen no permitido por política CORS.", 403, "CORS_FORBIDDEN"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept", "X-Requested-With"]
});
