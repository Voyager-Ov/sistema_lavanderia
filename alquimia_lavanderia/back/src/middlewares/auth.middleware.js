import jwt from "jsonwebtoken";
import { getJwtSecret } from "../config/env.config.js";
import { AppError } from "../utils/appError.js";

const extractBearerToken = (authorizationHeader) => {
    if (typeof authorizationHeader !== "string") {
        return null;
    }
    const [scheme, token] = authorizationHeader.trim().split(/\s+/);
    if (scheme !== "Bearer" || !token) {
        return null;
    }
    return token;
};

const isNonEmptyValue = (value) => {
    if (typeof value === "number") {
        return Number.isFinite(value);
    }
    return typeof value === "string" && value.trim() !== "";
};

/**
 * Verifica el JWT del encabezado Authorization y exige todos los claims esperados en req.user.
 * En Sprint 1 incorporará además la verificación de Sesion vigente y resolución de Empleado en BD.
 */
export const verificarToken = (req, _res, next) => {
    const token = extractBearerToken(req.headers.authorization);
    if (!token) {
        return next(new AppError("Autenticación requerida. Token ausente o inválido.", 401, "UNAUTHORIZED"));
    }

    try {
        const decoded = jwt.verify(token, getJwtSecret());
        const hasRequiredClaims =
            decoded &&
            typeof decoded === "object" &&
            isNonEmptyValue(decoded.id) &&
            isNonEmptyValue(decoded.nombre) &&
            isNonEmptyValue(decoded.rol) &&
            isNonEmptyValue(decoded.sesionId) &&
            isNonEmptyValue(decoded.empleadoId);

        if (!hasRequiredClaims) {
            return next(new AppError("Token con estructura inválida: faltan claims obligatorios.", 401, "INVALID_TOKEN"));
        }

        // Nunca se acepta empleadoId desde req.body; la identidad operativa vive en req.user.
        req.user = {
            id: decoded.id,
            nombre: decoded.nombre,
            rol: decoded.rol,
            sesionId: decoded.sesionId,
            empleadoId: decoded.empleadoId
        };

        return next();
    } catch (error) {
        if (error instanceof AppError) {
            return next(error);
        }
        return next(new AppError("Sesión expirada o token inválido.", 401, "INVALID_TOKEN"));
    }
};
