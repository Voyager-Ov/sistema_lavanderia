/**
 * Registra peticiones HTTP con método, ruta, código de respuesta y duración.
 */
export const requestLogger = (req, res, next) => {
    if (process.env.NODE_ENV === "test") {
        return next();
    }

    const startMs = Date.now();

    res.on("finish", () => {
        const durationMs = Date.now() - startMs;
        const line = `[HTTP] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)`;

        if (res.statusCode >= 500) {
            console.error(line);
        } else if (res.statusCode >= 400) {
            console.warn(line);
        } else {
            console.log(line);
        }
    });

    next();
};
