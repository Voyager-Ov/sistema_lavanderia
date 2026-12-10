/**
 * Error operacional controlado para traducir reglas de negocio y fallos HTTP.
 */
export class AppError extends Error {
    /**
     * @param {string} message - Mensaje legible para el cliente o log.
     * @param {number} statusCode - Código HTTP asociado.
     * @param {string} code - Código estable de error de aplicación.
     * @param {unknown} [detalles=null] - Información adicional opcional (ej. errores de validación).
     */
    constructor(message, statusCode, code, detalles = null) {
        if (typeof message !== "string" || message.trim() === "") {
            throw new TypeError("AppError requiere un message no vacío.");
        }
        if (!Number.isInteger(statusCode) || statusCode < 400 || statusCode > 599) {
            throw new TypeError(`AppError requiere un statusCode HTTP válido (recibido: ${statusCode}).`);
        }
        if (typeof code !== "string" || code.trim() === "") {
            throw new TypeError("AppError requiere un code no vacío.");
        }

        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.detalles = detalles;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
