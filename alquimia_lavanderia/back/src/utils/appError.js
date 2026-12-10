/**
 * Error operacional controlado para traducir reglas de negocio y fallos HTTP.
 */
export class AppError extends Error {
    /**
     * @param {string} message - Mensaje legible para el cliente o log.
     * @param {number} [statusCode=500] - Código HTTP asociado.
     * @param {string} [code="INTERNAL_SERVER_ERROR"] - Código estable de error de aplicación.
     * @param {unknown} [detalles=null] - Información adicional opcional (ej. errores de validación).
     */
    constructor(message, statusCode = 500, code = "INTERNAL_SERVER_ERROR", detalles = null) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.detalles = detalles;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
