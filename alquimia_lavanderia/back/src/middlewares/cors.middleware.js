import cors from "cors";
import { getFrontendUrl } from "../config/env.config.js";
import { AppError } from "../utils/appError.js";

const buildAllowedOrigins = () => {
    const origins = getFrontendUrl()
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);

    if (origins.length === 0) {
        throw new AppError("FRONTEND_URL debe contener al menos un origen válido.", 500, "CRITICAL_ENV_MISSING");
    }

    return new Set(origins);
};

/**
 * Middleware CORS estricto: solo admite los orígenes explícitos de FRONTEND_URL.
 */
export const corsMiddleware = cors({
    origin: (origin, callback) => {
        if (!origin) {
            return callback(null, true);
        }

        try {
            const allowedOrigins = buildAllowedOrigins();
            if (allowedOrigins.has(origin)) {
                return callback(null, true);
            }
            return callback(new AppError("Origen no permitido por política CORS.", 403, "CORS_FORBIDDEN"));
        } catch (error) {
            return callback(error);
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept", "X-Requested-With"]
});
