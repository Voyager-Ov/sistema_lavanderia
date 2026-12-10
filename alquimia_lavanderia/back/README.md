# Alquimia Lavandería — Backend (`back/`)

Backend Monolito Modular en **Express 5 + Sequelize** (arquitectura *single-tenant* para Alquimia Lavandería).

## Requisitos

- Node.js >= 20
- PostgreSQL (Neon en desarrollo/producción) — en tests automatizados usa SQLite `:memory:`

## Puesta en marcha local

```bash
cp .env.example .env
npm install
npm run dev
```

## Pruebas automatizadas

```bash
npm test
```

## Estructura base (Etapa 0)

- `src/app.js`: pipeline Express (`helmet`, `cors`, `json`, `rateLimit`, rutas `/api/*`, 404 y `errorHandler`).
- `src/server.js`: arranque HTTP, validación *Fail-Fast* de entorno y verificación de conexión DB.
- `src/config/`: `env.config.js` (12-Factor) y `database.js` (Singleton Sequelize Postgres / SQLite `:memory:`).
- `src/constants/`: constantes de roles y reglas del dominio (`RN-01..RN-09`).
- `src/middlewares/`: autenticación, RBAC, validación `express-validator`, CORS, logger y manejo de errores.
- `src/modules/`: 8 subdominios de Fase 1 (`auth`, `clientes`, `servicios`, `suscripciones`, `pedidos`, `cobros`, `caja`, `reportes`).
- `src/tests/`: suite Jest + Supertest sobre SQLite `:memory:`.
