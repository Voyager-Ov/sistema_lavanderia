import { getSequelize } from "../config/database.js";

/**
 * Registro centralizado del Singleton Sequelize y futuras entidades del MODP (20 clases).
 * Las definiciones y asociaciones de modelos se incorporan en Sprint 0.5.
 */
export const initModels = () => {
    const sequelize = getSequelize();
    return {
        sequelize,
        models: sequelize.models
    };
};
