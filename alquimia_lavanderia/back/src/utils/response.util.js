/**
 * Envía una respuesta JSON exitosa con el formato uniforme del proyecto.
 *
 * @param {import("express").Response} res
 * @param {number} statusCode
 * @param {string} message
 * @param {unknown} [data=null]
 */
export const successResponse = (res, statusCode, message, data = null) => {
    if (!Number.isInteger(statusCode) || statusCode < 200 || statusCode > 299) {
        throw new TypeError(`successResponse requiere un statusCode 2xx válido (recibido: ${statusCode}).`);
    }
    if (typeof message !== "string" || message.trim() === "") {
        throw new TypeError("successResponse requiere un message explícito no vacío.");
    }

    return res.status(statusCode).json({
        status: "success",
        success: true,
        message,
        ...(data !== null ? { data } : {})
    });
};
