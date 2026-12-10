import { validationResult } from "express-validator";
import { AppError } from "../utils/appError.js";

/**
 * Ejecuta la verificación de express-validator y falla rápido con 400 Bad Request.
 */
export const validarCampos = (req, _res, next) => {
    const result = validationResult(req);
    if (result.isEmpty()) {
        return next();
    }

    const detalles = result.array().map((item) => ({
        campo: item.path,
        mensaje: item.msg
    }));

    return next(new AppError("Error de validación en los datos enviados.", 400, "VALIDATION_ERROR", detalles));
};
