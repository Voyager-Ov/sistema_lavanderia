import { AppError } from "../utils/appError.js";

const VALID_NODE_ENVS = new Set(["development", "test", "production"]);
const REQUIRED_COMMON_VARS = ["NODE_ENV", "PORT", "JWT_SECRET", "JWT_EXPIRES_IN", "FRONTEND_URL"];

const readRequiredEnv = (name) => {
    const raw = process.env[name];
    if (typeof raw !== "string" || raw.trim() === "") {
        throw new AppError(
            `Error crítico de configuración: la variable de entorno ${name} no está definida.`,
            500,
            "CRITICAL_ENV_MISSING"
        );
    }
    return raw.trim();
};

const parsePort = (rawPort) => {
    if (!/^\d+$/.test(rawPort)) {
        throw new Error(`Configuración inválida: PORT debe ser un entero positivo (recibido: "${rawPort}").`);
    }
    const port = Number(rawPort);
    if (port < 1 || port > 65535) {
        throw new Error(`Configuración inválida: PORT fuera de rango 1-65535 (recibido: ${port}).`);
    }
    return port;
};

/**
 * Valida en modo Fail-Fast las variables de entorno obligatorias al arrancar.
 */
export const validarVariablesEntorno = () => {
    const nodeEnv = readRequiredEnv("NODE_ENV");
    if (!VALID_NODE_ENVS.has(nodeEnv)) {
        throw new Error(
            `Configuración inválida: NODE_ENV debe ser development, test o production (recibido: "${nodeEnv}").`
        );
    }

    const requeridas =
        nodeEnv === "test"
            ? REQUIRED_COMMON_VARS
            : [...REQUIRED_COMMON_VARS, "DATABASE_URL"];

    const faltantes = requeridas.filter((name) => {
        const val = process.env[name];
        return typeof val !== "string" || val.trim() === "";
    });

    if (faltantes.length > 0) {
        throw new Error(
            `Configuración incompleta: faltan variables de entorno obligatorias (${faltantes.join(", ")}).`
        );
    }

    parsePort(readRequiredEnv("PORT"));
};

/**
 * Retorna el secreto JWT validado.
 * @returns {string}
 */
export const getJwtSecret = () => readRequiredEnv("JWT_SECRET");

/**
 * Retorna la duración configurada para JWT.
 * @returns {string}
 */
export const getJwtExpiresIn = () => readRequiredEnv("JWT_EXPIRES_IN");

/**
 * Retorna la URL de frontend autorizada para CORS.
 * @returns {string}
 */
export const getFrontendUrl = () => readRequiredEnv("FRONTEND_URL");

/**
 * Retorna la cadena de conexión a PostgreSQL validada.
 * @returns {string}
 */
export const getDatabaseUrl = () => readRequiredEnv("DATABASE_URL");

/**
 * Retorna la configuración normalizada de ejecución del backend sin fallbacks silenciosos.
 */
export const getEnvConfig = () => ({
    nodeEnv: readRequiredEnv("NODE_ENV"),
    port: parsePort(readRequiredEnv("PORT")),
    jwtExpiresIn: getJwtExpiresIn(),
    frontendUrl: getFrontendUrl()
});
