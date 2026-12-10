import { AppError } from "../utils/appError.js";

/**
 * Middleware RBAC que restringe el acceso a los roles operativos permitidos.
 *
 * @param {...string} rolesPermitidos - Roles autorizados (ej. ROLES.ADMIN, ROLES.EMPLEADA).
 */
export const autorizarRoles = (...rolesPermitidos) => {
    const allowedNormalized = rolesPermitidos.map((rol) => String(rol).toUpperCase().trim());

    return (req, _res, next) => {
        if (!req.user || !req.user.rol) {
            return next(new AppError("Autenticación requerida para verificar permisos.", 401, "UNAUTHORIZED"));
        }

        const userRole = String(req.user.rol).toUpperCase().trim();
        if (!allowedNormalized.includes(userRole)) {
            return next(new AppError("No tenés permisos para realizar esta acción.", 403, "FORBIDDEN"));
        }

        return next();
    };
};
