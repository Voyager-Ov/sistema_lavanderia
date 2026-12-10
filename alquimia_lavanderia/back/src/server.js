import "dotenv/config";
import http from "http";
import app from "./app.js";
import { getEnvConfig } from "./config/env.config.js";
import { closeDatabaseConnection, testDatabaseConnection } from "./config/database.js";
import { initModels } from "./models/index.js";

let httpServer = null;

/**
 * Inicializa la base de datos y levanta el servidor HTTP del monolito modular.
 */
const startServer = async () => {
    const { port, nodeEnv } = getEnvConfig();

    await testDatabaseConnection();
    initModels();

    httpServer = http.createServer(app);
    httpServer.listen(port, "0.0.0.0", () => {
        console.log(`[Server] Alquimia Lavandería API escuchando en puerto ${port} (${nodeEnv})`);
    });
};

const shutdown = async (signal) => {
    console.log(`[Server] Recibida señal ${signal}, cerrando conexiones...`);
    if (httpServer) {
        await new Promise((resolve) => httpServer.close(resolve));
    }
    await closeDatabaseConnection();
    process.exit(0);
};

process.on("SIGINT", () => {
    shutdown("SIGINT");
});

process.on("SIGTERM", () => {
    shutdown("SIGTERM");
});

process.on("unhandledRejection", (reason) => {
    console.error("[Server] Promesa rechazada sin capturar:", reason);
});

process.on("uncaughtExceptionMonitor", (error, origin) => {
    console.error(`[Server] Excepción no capturada (${origin}):`, error);
});

startServer().catch(async (error) => {
    console.error("[Server] Fallo crítico al iniciar:", error);
    await closeDatabaseConnection();
    process.exit(1);
});
