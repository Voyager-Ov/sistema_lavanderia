import { AppError } from "../utils/appError.js";

const REQUIRED_RUNTIME_VARS = ["DATABASE_URL", "JWT_SECRET"];

const readTrimmedEnv = (name) => {
    const value = process.env[name];
    return typeof value === "string" ? value.trim() : "";
};

/**
 * Valida en modo Fail-Fast las variables de entorno obligatorias al arrancar.
 */
export const validarVariablesEntorno = () => {
    if (process.env.NODE_ENV === "test") {
        return;
    }

    const requeridas =
        process.env.NODE_ENV === "production"
            ? [...REQUIRED_RUNTIME_VARS, "FRONTEND_URL"]
            : REQUIRED_RUNTIME_VARS;

    const faltantes = requeridas.filter((name) => readTrimmedEnv(name) === "");
    if (faltantes.length > 0) {
        throw new Error(
            `Configuración incompleta: faltan variables de entorno obligatorias (${faltantes.join(", ")}).`
        );
    }
};

/**
 * Retorna el secreto JWT validando que exista y no esté vacío.
 * @returns {string}
 */
export const getJwtSecret = () => {
    const secret = readTrimmedEnv("JWT_SECRET");
    if (!secret) {
        throw new AppError(
            "Error crítico de configuración: JWT_SECRET no está definido.",
            500,
            "CRITICAL_ENV_MISSING"
        );
    }
    return secret;
};

/**
 * Retorna la cadena de conexión a PostgreSQL validada en modo no-test.
 * @returns {string}
 */
export const getDatabaseUrl = () => {
    const url = readTrimmedEnv("DATABASE_URL");
    if (!url) {
        throw new AppError(
            "Error crítico de configuración: DATABASE_URL no está definido.",
            500,
            "CRITICAL_ENV_MISSING"
        );
    }
    return url;
};

/**
 * Retorna la configuración normalizada de ejecución del backend.
 */
export const getEnvConfig = () => ({
    nodeEnv: readTrimmedEnv("NODE_ENV") || "development",
    port: Number(readTrimmedEnv("PORT")) || 5000,
    jwtExpiresIn: readTrimmedEnv("JWT_EXPIRES_IN") || "12h",
    frontendUrl: readTrimmedEnv("FRONTEND_URL") || "http://localhost:3000"
});
