/**
 * Envía una respuesta JSON exitosa con el formato uniforme del proyecto.
 *
 * @param {import("express").Response} res
 * @param {number} [statusCode=200]
 * @param {string} [message="Operación exitosa"]
 * @param {unknown} [data=null]
 */
export const successResponse = (res, statusCode = 200, message = "Operación exitosa", data = null) => {
    return res.status(statusCode).json({
        status: "success",
        success: true,
        message,
        ...(data !== null ? { data } : {})
    });
};
