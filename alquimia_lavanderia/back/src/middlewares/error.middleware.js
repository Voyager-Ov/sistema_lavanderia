/**
 * Manejador centralizado de errores Express: traduce AppError y errores de sintaxis JSON
 * al formato estándar { success: false, error, message, detalles? }.
 */
export const errorHandler = (err, req, res, _next) => {
    const isJsonSyntaxError = err instanceof SyntaxError && err.status === 400 && "body" in err;
    const statusCode = isJsonSyntaxError ? 400 : err.statusCode || 500;
    const errorCode = isJsonSyntaxError ? "BAD_JSON" : err.code || "INTERNAL_SERVER_ERROR";
    const message = isJsonSyntaxError
        ? "El cuerpo JSON de la petición es inválido."
        : err.message || "Error interno del servidor.";

    if (process.env.NODE_ENV !== "test") {
        const routeLabel = `${req.method} ${req.originalUrl || req.url}`;
        if (statusCode >= 500) {
            console.error(`[ERROR ${statusCode}] ${routeLabel}:`, err.stack || err);
        } else {
            console.warn(`[WARN ${statusCode}] ${routeLabel} (${errorCode}): ${message}`);
        }
    }

    return res.status(statusCode).json({
        success: false,
        error: errorCode,
        message,
        ...(err.detalles ? { detalles: err.detalles } : {})
    });
};
