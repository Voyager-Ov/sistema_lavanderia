---
id: ROAD-01
titulo: Roadmap Tecnico, Migracion y Scrum Adaptado (Integrado en Plan v1.4)
tipo: arquitectura
sprint: 0
epica: Planificacion y Migracion
asignee: Octavio
estado: En Progreso
tags: [roadmap, migracion, nextjs, landing, sprints, dds, scrum-adaptado]
depende_de: [OBJ-01, DOM-01, REQ-01, ARQ-01]
conectado_con: [REF-01]
archivos_back:
  - back/package.json
  - back/src/tests/app.health.test.js
archivos_front: []
modelos_db: []
---

# ROAD-01 — Roadmap Técnico, Arquitectura y Migración (`sistema_lavanderia` → `alquimia_lavanderia`)

- **Documento maestro consolidado (Drive y Local):** [02-plan-de-solucion.md](../../02-plan-de-solucion.md) *(v1.4 — [Google Doc oficial](https://docs.google.com/document/d/1sF_Xvpmu2CJPFfgzwA_Tua4Wa2LH-ruy7tKdolqQ46w/edit))* · [03-roadmap-y-arquitectura.md](../../03-roadmap-y-arquitectura.md) *(v1.3 — Referencia técnica local)* · [[DOM-01-modp-alquimia]]
- **Nota de Integración (Scrum Adaptado):** El Roadmap Técnico, los Guardrails de Auditoría y la Arquitectura viven integrados oficialmente en la **Sección 9** de `02-plan-de-solucion.md` (`v1.4`) y su Google Doc homólogo en Drive, junto al **Product Backlog Inicial del MVP Piloto** (**Sección 8**: `5 Épicas / 18 US / 78 SP`), dejando cerrado el marco inicial para comenzar el **Seguimiento del Proyecto**.
- **Qué hacer con los repos previos (aprendizajes pasados):**
  - `sisteam antiguo/next`: descartar por completo (prototipo obsoleto Prisma/Firebase/SaaS).
  - `sistema_lavanderia/back2`: rescatar patrón *feature-first*, middlewares, `AppError`, contabilidad dual y guía ARCA (Fase 2); descartar multi-tenancy, Google OAuth, emails 6 dígitos y `CuentaCorriente` acoplada.
  - `sistema_lavanderia/front`: mantener **Next.js 16 + Tailwind v4 + Radix/shadcn**; migrar los +40 componentes de `shared/ui/` y patrones UX de mostrador; reemplazar marca **WASHER** y construir nueva Landing pública de **Alquimia Lavandería** (`/` + acceso `/login`).
- **Sprints proyectados (alineados al MODP Fase 1):**
  1. **Etapa 0:** Esqueleto `back/` (listo) + MODP oficial Fase 1 (listo) → Esqueleto `front/` + migración `shared/ui/` + nueva Landing Alquimia.
  2. **Sprint 0.5:** Modelos Sequelize de las 20 clases del MODP (`v8082`) + Seed tarifario real (incluyendo adicionales y `Estadía tardía`).
  3. **Sprint 1:** `auth` (`Empleado`/`Usuario`/`Rol`/`Sesion`) + `servicios` (`CategoriaServicio`/`Servicio`/Adicionales/`Estadía tardía`) + `clientes`.
  4. **Sprint 2:** `suscripciones` (30 días con snapshot) + `pedidos` (`PedidoServicio` + Máquina de Estados + QR + WhatsApp + `validarEstadia` 10/30 días).
  5. **Sprint 3:** `caja` (`TurnoCaja`/`MovimientoCaja`/`TipoMovimientoCaja`/Sobre Digital) + `cobros` (`Cobro 0..1` individual o agrupado de pedidos completos + `FormaPago` + devoluciones `$0`).
  6. **Sprint 4:** `reportes` (Tablero MIS Lorena) + E2E + piloto en local.
  7. **Fase 2:** `facturacion` ARCA (desde `Cobro`), `delivery` (desde `PedidoServicio`), Portal/Notificaciones (`Cliente 0..1 -> Usuario`), `insumos` y voz/WhatsApp.
