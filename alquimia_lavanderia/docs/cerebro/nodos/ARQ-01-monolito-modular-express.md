---
id: ARQ-01
titulo: Arquitectura Monolito Modular Express (DDS + Plan v1.4)
tipo: arquitectura
sprint: 0
epica: Definicion Base
asignee: Octavio
estado: Completado
tags: [arquitectura, express, sequelize, monolito-modular, dds, backend, modp]
depende_de: [OBJ-01, DOM-01, REQ-01]
conectado_con: [ROAD-01, REF-01]
archivos_back:
  - back/src/app.js
  - back/src/server.js
  - back/src/config/env.config.js
  - back/src/config/database.js
  - back/src/models/index.js
  - back/src/constants/domain.constant.js
  - back/src/middlewares/error.middleware.js
  - back/src/middlewares/auth.middleware.js
  - back/src/middlewares/role.middleware.js
  - back/src/middlewares/validation.middleware.js
archivos_front: []
modelos_db:
  - Rol
  - Usuario
  - Sesion
  - Empleado
  - Cliente
  - PlanSuscripcion
  - DetallePlanSuscripcion
  - SuscripcionCliente
  - DetalleSuscripcion
  - CategoriaServicio
  - Servicio
  - PedidoServicio
  - DetallePedido
  - EstadoPedido
  - CambioEstadoPedido
  - Cobro
  - FormaPago
  - TurnoCaja
  - MovimientoCaja
  - TipoMovimientoCaja
---

# ARQ-01 — Monolito Modular en Express (Base Implementada)

- **Documentos maestros:** [02-plan-de-solucion.md](../../02-plan-de-solucion.md) *(v1.4 — Sección 9 integrada)* · [03-roadmap-y-arquitectura.md](../../03-roadmap-y-arquitectura.md) *(v1.3 — Referencia técnica)* · [[DOM-01-modp-alquimia]] · [[REQ-01-especificacion-rfg-rnf]]
- **Decisiones acordadas:**
  - Single-tenant exclusivo para **Alquimia Lavandería** (sin `Negocio`, `SuperAdmin` ni esquemas `tenant_{id}`).
  - Persistencia **PostgreSQL (Neon)** en dev/prod mediante Singleton `Sequelize` (`back/src/config/database.js`) + **SQLite `:memory:`** para tests con **Jest + Supertest**.
  - Flujo de capas DDS + `back2`: `Routes` (`express.Router()`) → `Middlewares` (`helmet`, `cors`, `auth`, `role`, `validation`) → `Controllers` → `Services` → `Models` → `errorHandler`.
  - 8 subdominios Fase 1 montados en `back/src/modules/`: `auth` (`Usuario`/`Sesion`/`Rol`/`Empleado`), `clientes`, `servicios` (`CategoriaServicio`/`Servicio`/Adicionales/`Estadía tardía`), `suscripciones` (snapshot 30 días), `pedidos` (`PedidoServicio` + Máquina de Estados), `cobros` (`Cobro 0..1` + `FormaPago`), `caja` (`TurnoCaja`/`MovimientoCaja`/`TipoMovimientoCaja`) y `reportes`.
