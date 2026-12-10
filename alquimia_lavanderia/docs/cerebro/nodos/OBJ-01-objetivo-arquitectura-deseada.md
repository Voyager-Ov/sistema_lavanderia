---
id: OBJ-01
titulo: Objetivo y Lineamientos Tecnicos Acordados
tipo: objetivo
sprint: 0
epica: Definicion Base
asignee: Octavio
estado: Completado
tags: [objetivo, single-tenant, monolito-modular, express]
depende_de: [EST-00, EST-01, EST-02]
conectado_con: [DOM-01, ARQ-01, ROAD-01]
archivos_back:
  - back/src/app.js
archivos_front: []
modelos_db: []
---

# OBJ-01 — Objetivo y Arquitectura Objetivo

- **Pivot clave:** Sistema único para **Alquimia Lavandería** (sin arquitectura multi-tenant SaaS; el intento previo queda únicamente como aprendizaje).
- **Documentos alineados:** [01-estudio-inicial.md](../../01-estudio-inicial.md) *(v0.8)* · [02-plan-de-solucion.md](../../02-plan-de-solucion.md) *(v1.4 — Scrum Adaptado)*
- **Modelo de dominio:** MODP oficial de Fase 1 (`20` clases con `Empleado` y `Sesion`) congelado en [[DOM-01-modp-alquimia]].
- **Arquitectura acordada:**
  - **Backend:** Monolito Modular en Express (`back/`) por subdominios de negocio y capas `Rutas -> Validadores -> Controladores -> Servicios -> Modelos` (PostgreSQL Neon + SQLite `:memory:` en tests), aplicando los lineamientos teóricos DDS. Ver [[ARQ-01-monolito-modular-express]].
  - **Frontend:** Next.js 16 + Tailwind v4 + shadcn/Radix migrando `shared/ui/` y construyendo una Landing pública para Alquimia Lavandería. Ver [[ROAD-01-roadmap-teorico-sprints]].
