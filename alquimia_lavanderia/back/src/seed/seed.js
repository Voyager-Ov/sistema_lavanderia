import "dotenv/config";
import { closeDatabaseConnection, testDatabaseConnection } from "../config/database.js";
import { validarVariablesEntorno } from "../config/env.config.js";
import { initModels } from "../models/index.js";

/**
 * Punto de entrada de semilla inicial (catálogos base y tarifario real).
 * Los datos semilla completos del MODP se implementan en Sprint 0.5.
 */
export const runSeed = async () => {
    validarVariablesEntorno();
    await testDatabaseConnection();
    initModels();
    console.log("Semilla Etapa 0 verificada: la carga de entidades del MODP se ejecutará en Sprint 0.5.");
};

if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
    runSeed()
        .catch((error) => {
            console.error("Error al ejecutar semilla:", error);
            process.exitCode = 1;
        })
        .finally(async () => {
            await closeDatabaseConnection();
        });
}
