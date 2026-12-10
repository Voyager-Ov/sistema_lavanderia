import { Sequelize } from "sequelize";
import { getDatabaseUrl } from "./env.config.js";

let sequelizeInstance = null;

const shouldUsePostgresSsl = (databaseUrl) => {
    if (process.env.NODE_ENV === "production") {
        return true;
    }
    const lowerUrl = databaseUrl.toLowerCase();
    return lowerUrl.includes("sslmode=require") || !lowerUrl.includes("localhost");
};

const createSequelizeInstance = () => {
    if (process.env.NODE_ENV === "test") {
        return new Sequelize({
            dialect: "sqlite",
            storage: ":memory:",
            logging: false
        });
    }

    const databaseUrl = getDatabaseUrl();
    const useSsl = shouldUsePostgresSsl(databaseUrl);

    return new Sequelize(databaseUrl, {
        dialect: "postgres",
        logging: false,
        dialectOptions: useSsl
            ? {
                  ssl: {
                      require: true,
                      rejectUnauthorized: false
                  }
              }
            : {}
    });
};

/**
 * Devuelve la instancia Singleton de Sequelize (PostgreSQL o SQLite :memory: en test).
 * @returns {Sequelize}
 */
export const getSequelize = () => {
    if (!sequelizeInstance) {
        sequelizeInstance = createSequelizeInstance();
    }
    return sequelizeInstance;
};

/**
 * Verifica la conectividad activa con la base de datos configurada.
 * @returns {Promise<Sequelize>}
 */
export const testDatabaseConnection = async () => {
    const sequelize = getSequelize();
    await sequelize.authenticate();
    return sequelize;
};

/**
 * Cierra la instancia Singleton activa y libera el pool (útil en teardown de pruebas).
 */
export const closeDatabaseConnection = async () => {
    if (!sequelizeInstance) {
        return;
    }
    const current = sequelizeInstance;
    sequelizeInstance = null;
    await current.close();
};
