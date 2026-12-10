/**
 * Roles operativos de Fase 1 en Alquimia Lavandería.
 */
export const ROLES = Object.freeze({
    ADMIN: "ADMIN",
    EMPLEADA: "EMPLEADA"
});

/**
 * Roles extendidos proyectados para Fase 2 (Delivery).
 */
export const ROLES_FASE_2 = Object.freeze({
    ...ROLES,
    DELIVERY: "DELIVERY"
});

export const ROLES_LIST = Object.freeze(Object.values(ROLES));
