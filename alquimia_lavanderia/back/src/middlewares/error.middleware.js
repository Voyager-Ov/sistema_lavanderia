import { AppError } from "../utils/appError.js";

/**
 * Manejador centralizado de errores Express: traduce AppError y errores de sintaxis JSON
 * al formato estándar { success: false, error, message, detalles? }.
 */
export const errorHandler = (err, req, res, _next) => {
    const isJsonSyntaxError = err instanceof SyntaxError && err.status === 400 && "body" in err;

    let statusCode = 500;
    let errorCode = "INTERNAL_SERVER_ERROR";
    let message = "Error interno del servidor.";
    let detalles = null;

    if (isJsonSyntaxError) {
        statusCode = 400;
        errorCode = "BAD_JSON";
        message = "El cuerpo JSON de la petición es inválido.";
    } else if (err instanceof AppError) {
        statusCode = err.statusCode;
        errorCode = err.code;
        message = err.message;
        detalles = err.detalles;
    }

    if (process.env.NODE_ENV !== "test") {
        const routeLabel = `${req.method} ${req.originalUrl}`;
        if (statusCode >= 500) {
            console.error(`[ERROR ${statusCode}] ${routeLabel}:`, err);
        } else {
            console.warn(`[WARN ${statusCode}] ${routeLabel} (${errorCode}): ${message}`);
        }
    }

    return res.status(statusCode).json({
        success: false,
        error: errorCode,
        message,
        ...(detalles !== null ? { detalles } : {})
    });
};
