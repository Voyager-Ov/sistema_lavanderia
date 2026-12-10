---
id: DOC05-seguimiento-del-proyecto
titulo: Seguimiento del Proyecto - Alquimia Lavandería
tipo: documento-maestro
version: 0.2
fecha_actualizacion: 2026-12-10
estado: Planificación Inicial de Sprints Completa (Listo para Ejecución)
metodologia: Scrum Adaptado (Sprints de 2 semanas)
conectado_con:
  - 01-estudio-inicial
  - 02-plan-de-solucion
  - 03-roadmap-y-arquitectura
  - 04-especificacion-requerimientos-trazabilidad
tags: [seguimiento, scrum-adaptado, sprints, backlog, full-stack, mvp, planificacion]
---

# ALQUIMIA LAVANDERÍA — SEGUIMIENTO DEL PROYECTO

| Campo | Detalle |
| :--- | :--- |
| **Organización** | Alquimia Lavandería (Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural, San Salvador de Jujuy) |
| **Nombre del Software** | **Alquimia Lavanderia** *(Solución de Software de Negocio a Medida · Single-Tenant)* |
| **Documentos Base** | [01-estudio-inicial.md](./01-estudio-inicial.md) *(v0.8)* · [02-plan-de-solucion.md](./02-plan-de-solucion.md) *(v1.4)* · [03-roadmap-y-arquitectura.md](./03-roadmap-y-arquitectura.md) *(v1.3)* · [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md) *(v1.0)* |
| **Objetivo del Documento** | Planificar los Sprints de desarrollo (*Product Backlog → Sprint Backlogs*), definir acuerdos operativos, capacidad horaria, criterios de terminado *Full-Stack* (Backend + Frontend en simultáneo por cada US) y habilitar las zonas de registro para el avance real, métricas y retrospectivas de cada iteración. |
| **Metodología** | Scrum Adaptado — **Sprints de 2 semanas** (entrega temprana de MVP Piloto) |
| **Equipo y Contraparte** | **Octavio Velo** (`octavio.velo2022@gmail.com`) — *Product Engineering & Desarrollo Full-Stack* · **Lorena** *(Dueña / Validación de Negocio)* · **Empleadas de Mostrador** *(Validación Operativa)* |
| **Versión / Fecha** | `0.2` · `2026-12-10` |

---

## Índice General

1. [Propósito del Documento](#1-propósito-del-documento)
2. [Working Agreement, Estrategia Full-Stack y Eventos Scrum](#2-working-agreement-estrategia-full-stack-y-eventos-scrum)
3. [Capacidad Horaria y Criterio de Planificación (Evaluación Scrum Master)](#3-capacidad-horaria-y-criterio-de-planificación-evaluación-scrum-master)
4. [Mapa Canónico Completo de Historias de Usuario (`US-00` a `US-32`)](#4-mapa-canónico-completo-de-historias-de-usuario-us-00-a-us-32)
5. [Sprint 0: Fundación Técnica y Base Documental](#5-sprint-0-fundación-técnica-y-base-documental)
6. [Planificación de Sprints (`Sprint 1` a `Sprint 7`)](#6-planificación-de-sprints-sprint-1-a-sprint-7)
   - [Sprint 1 — Fundación Full-Stack, Identidad, Tarifario Real, Clientes y Apertura de Caja](#sprint-1--fundación-full-stack-identidad-tarifario-real-clientes-y-apertura-de-caja)
   - [Sprint 2 — Mostrador "Fricción Cero", Impresión Térmica Dual QR, Escaneo y Cobros Duales](#sprint-2--mostrador-fricción-cero-impresión-térmica-dual-qr-escaneo-y-cobros-duales)
   - [Sprint 3 — Cierre MVP Piloto: Entrega Validada, Garantía `$0`, Sobre Digital y Tablero Lorena](#sprint-3--cierre-mvp-piloto-entrega-validada-garantía-0-sobre-digital-y-tablero-lorena)
   - [Sprint 4 — Corte 2A: Suscripciones de 30 Días y Cobro Mensual Agrupado](#sprint-4--corte-2a-suscripciones-de-30-días-y-cobro-mensual-agrupado)
   - [Sprint 5 — Corte 2B (Cierre Fase 1): Estadías 10/30 Días, ABMC Completo y Reportes MIS](#sprint-5--corte-2b-cierre-fase-1-estadías-1030-días-abmc-completo-y-reportes-mis)
   - [Sprint 6 — Fase 2A: Facturación Electrónica ARCA e Insumos](#sprint-6--fase-2a-facturación-electrónica-arca-e-insumos)
   - [Sprint 7 — Fase 2B: Delivery Móvil, Sueldos/Combos y Asistencia por Voz/WhatsApp](#sprint-7--fase-2b-delivery-móvil-sueldoscombos-y-asistencia-por-vozwhatsapp)
7. [Historial de Revisiones](#7-historial-de-revisiones)

---

## 1. Propósito del Documento

Este documento constituye la bitácora operativa de **Alquimia Lavandería** bajo **Scrum Adaptado**, conectando el **Product Backlog** definido en [02-plan-de-solucion.md](./02-plan-de-solucion.md) (Sección 8), la arquitectura de [03-roadmap-y-arquitectura.md](./03-roadmap-y-arquitectura.md) y la trazabilidad de [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md) con su planificación incremental Sprint a Sprint.

En esta primera parte consolida:
- Los acuerdos de trabajo (*Working Agreement*), la regla de **entrega vertical Full-Stack simultánea** (*Backend + Frontend* en cada US) y el *Definition of Done* (`DoD`).
- El dimensionamiento realista de **Sprints de 2 semanas** con dedicación matutina de **8 horas diarias**.
- El mapa completo de **33 Historias de Usuario (`US-00` a `US-32`, `163 SP`)** repartidas en **7 Sprints** (priorizando la entrega temprana del **MVP Piloto** en los **Sprints 1, 2 y 3**).
- Las secciones de ejecución real y retrospectiva preparadas en blanco para documentar cómo avanza cada Sprint durante su desarrollo.

---

## 2. Working Agreement, Estrategia Full-Stack y Eventos Scrum

Se adopta **Scrum Adaptado** con iteraciones de **2 semanas de duración** (10 días hábiles de Lunes a Viernes, jornada de mañana).

### 2.1 Regla de Entrega Vertical Simultánea (`Back + Front` por US)
- **Cero desarrollo aislado por capas interminables:** ninguna Historia de Usuario se da por terminada si solo existe en API o solo en UI. Cada US se desarrolla de extremo a extremo:
  1. **Base de datos / Dominio:** entidades y métodos del MODP en Sequelize (`constraints: true`, cero atributos derivados persistidos).
  2. **Backend (`alquimia_lavanderia/back/`):** ruta, validador *Fail-Fast*, controlador limpio, servicio cohesivo (`< 200` líneas), resolución server-side de `Empleado` vía `Sesion`, manejo estricto `AppError` (sin fallbacks `||` silenciosos) y tests **Jest + Supertest** sobre SQLite `:memory:`.
  3. **Frontend (`alquimia_lavanderia/front/`):** vista/flujo conectado al endpoint real con `ApiError` unificado, `ResponsiveSheet` compartido, cero *mocks* y verificación en desktop (`1366×768`) y móvil (`360×640`).
- **Entrega temprana de MVP:** las funcionalidades que eliminan el talonario carbónico y el sobre físico de caja se priorizan en los primeros Sprints para validar en el local de Pedro del Portal 1238 lo antes posible.

### 2.2 Eventos y Dinámica Operativa

| Evento Scrum | Frecuencia / Duración | Dinámica Operativa | Herramientas |
| :--- | :--- | :--- | :--- |
| **Sprint Planning** | Inicio de cada Sprint (Lunes mañana, 1 h) | Confirmación de objetivos, orden de ejecución según dependencias del MODP y desglose *Back + Front* de cada US. | Docs / GitHub `main` |
| **Check-in Diario (Self-Daily)** | Diario al iniciar la mañana (10 min) | Revisión rápida: *1. Qué US vertical se cerró ayer, 2. Qué se completa hoy, 3. Qué bloqueo técnico o de negocio existe*. | Docs / Checklist |
| **Sprint Review (Demo en Local)** | Cierre de Sprint (Viernes semana 2, 45 min) | Demostración funcional en vivo con **Lorena** y/o **empleadas** (mostrador, impresora térmica, caja y tablero móvil). | App local / Preview |
| **Sprint Retrospective** | Cierre de Sprint (Viernes posterior a Review, 30 min) | Registro de logros, tiempos reales, fricciones en mostrador y ajustes para el Sprint siguiente. | `05-seguimiento-del-proyecto.md` |

### 2.3 Definition of Done (`DoD`) por Historia de Usuario
Una US pasa a **Done** únicamente cuando cumple:
- [ ] Reglas de negocio (`RN-01`..`RN-09`) y requerimientos no funcionales aplicables (`RNF-01`..`RNF-10`) respetados.
- [ ] Backend validado con `express-validator`, sin fallbacks `||` silenciosos, y suite `npm test` en verde.
- [ ] Frontend conectado al backend real (cero *mocks*), usable en mostrador y sin scroll horizontal en móvil (`360×640`).
- [ ] Commit limpio e incremental en `main` sin archivos temporales ni credenciales expuestas.

---

## 3. Capacidad Horaria y Criterio de Planificación (Evaluación Scrum Master)

- **Product Engineering & Desarrollo Full-Stack:** Octavio Velo *(Backend, Frontend, Base de Datos, Pruebas y Despliegue)*.
- **Contraparte de Negocio / Validación Administrativa:** Lorena *(dueña de Alquimia Lavandería)*.
- **Usuarias Piloto:** 2 empleadas de turnos rotativos.

### 3.1 Cálculo de Capacidad por Sprint (2 Semanas · 8 hs/día por la mañana)

$$\text{Capacidad Bruta} = 2 \text{ semanas} \times 5 \text{ días/semana} \times 8 \text{ horas/día} = \mathbf{80 \text{ horas brutas / Sprint}}$$

Descontando ceremonias, validaciones en el local con Lorena, pruebas integrales Back + Front, despliegues y margen para imprevistos (~20–25%):

- **Capacidad Neta de Desarrollo:** **60 a 65 horas efectivas por Sprint**.
- **Velocidad Sostenible Estimada:** **~24 a 31 Story Points por Sprint** *(considerando `~2.0–2.2 h` netas por SP en slices verticales completos Back + Front para 1 desarrollador)*.

### 3.2 Decisiones Clave de Secuenciación (Resultado de Auditoría Scrum)
1. **Explicitación del enabler `US-00` (`5 SP`):** Inicializar `alquimia_lavanderia/front/`, migrar `shared/ui/` desde `legacy/front/` (limpiando referencias `WASHER`, `@react-oauth/google`, `@hello-pangea/dnd`, `superadmin_token` y fallbacks `||` en `api-client.ts`) y construir la Landing Pública de Alquimia requiere `~11 h` reales. Separarlo en `US-00` evita trabajo oculto dentro de `US-01` o `US-02`.
2. **MVP Piloto en 3 Sprints tempranos (`83 SP` = `US-00`..`US-18`) en lugar de sobrecargar 2:** Meter `83 SP` (`~168–180 h`) en 2 Sprints generaría un déficit de `~20–25 h` por Sprint y provocaría *carry-over* masivo. Dividirlo en **Sprints 1, 2 y 3** (`24 / 28 / 31 SP` — `53 / 56 / 60 h`) mantiene el ritmo sostenible y entrega valor usable desde el **Sprint 1**.
3. **Ajuste de dependencias reales en `US-10`, `US-11`, `US-12` y `US-13`:**
   - `US-12` (Apertura de Caja, `3 SP`) pasa al **Sprint 1** porque solo depende de `US-01` y `US-02`.
   - `US-13` (Cobro Dual, `5 SP`) pasa al **Sprint 2** para poder cobrar pedidos desde la segunda iteración y desbloquear `US-10` (entrega validada que abre el sheet de cobro si falta pagar) y `US-11` (anulación con devolución en caja) al inicio del **Sprint 3**.
   - `US-18` (Historial de "Sobres Digitales", `3 SP`, Prioridad Media) actúa como **válvula de buffer** en el cierre del Sprint 3 en caso de imprevistos durante la salida a piloto.

---

## 4. Mapa Canónico Completo de Historias de Usuario (`US-00` a `US-32`)

*(Consolidación del Product Backlog MVP de [02-plan-de-solucion.md](./02-plan-de-solucion.md) + desglose completo de Corte 2 y Fase 2 desde [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md)).*

| ID | Épica / Corte | Título de la Historia de Usuario | SP | Alcance Vertical (`Back + Front`) | Sprint |
| :--- | :--- | :--- | :---: | :--- | :---: |
| **`US-00`** | *Enabler Base (MVP)* | Base `front/` Next.js 16, Migración limpia `shared/ui` y Landing Pública Alquimia | 5 | Full-Stack (`front/` + Landing `/` + `api-client` estricto) | **Sprint 1** |
| **`US-01`** | Épica 1 *(MVP)* | Esquema de 20 Clases y Semilla Real del Cartel de Precios | 5 | Back (20 modelos MODP + `seed.js` + Jest) + tipos Front | **Sprint 1** |
| **`US-02`** | Épica 1 *(MVP)* | Inicio y Cierre de Sesión con Resolución Segura de Empleada en Servidor | 5 | Full-Stack (`auth` + `Sesion` BD + `/login` + guardias rol) | **Sprint 1** |
| **`US-03`** | Épica 1 *(MVP)* | Consulta y Ajuste Rápido de Tarifas del Catálogo por Lorena | 3 | Full-Stack (`servicios` + tarifario vivo + Landing precios) | **Sprint 1** |
| **`US-04`** | Épica 1 *(MVP)* | Búsqueda y Registro Rápido de Cliente Inline y Edición Básica | 3 | Full-Stack (`clientes` + `ResponsiveSheet` búsqueda/alta) | **Sprint 1** |
| **`US-05`** | Épica 2 *(MVP)* | Carga Guiada de Pedido en Mostrador (≤ 3 Pasos) con Cálculo Automático | 8 | Full-Stack (`pedidos` ACID + valijas + adicionales + `/mostrador`) | **Sprint 2** |
| **`US-06`** | Épica 2 *(MVP)* | Generación de QR Único e Impresión Térmica Dual (`58 mm` / `80 mm`) | 5 | Full-Stack (`codigoQR`/`numeroPedido` + plantilla `@media print`) | **Sprint 2** |
| **`US-07`** | Épica 2 *(MVP)* | Reimpresión de Ticket Dual y Continuidad ante Falla de Impresora | 2 | Full-Stack (reimpresión histórica + contingencia `RNF-07`) | **Sprint 2** |
| **`US-08`** | Épica 3 *(MVP)* | Búsqueda Rápida de Pedidos por Escaneo QR, Número o Cliente | 3 | Full-Stack (consulta indexada `<= 1 s` + escáner `/mostrador`) | **Sprint 2** |
| **`US-09`** | Épica 3 *(MVP)* | Escaneo QR a "Listo para retirar" con Enlace Directo a WhatsApp | 5 | Full-Stack (`CambioEstadoPedido` + `wa.me` 1 toque) | **Sprint 2** |
| **`US-10`** | Épica 3 *(MVP)* | Entrega de Pedido al Retirar Validando Pago Completo o Cobrando en el Acto | 5 | Full-Stack (`Entregado` + integración continua con `US-13`) | **Sprint 3** |
| **`US-11`** | Épica 3 *(MVP)* | Anulación de Pedido o Garantía de Calidad (`$0` y Devolución) | 5 | Full-Stack (`noLavado`/anulación ACID + `EGRESO_DEVOLUCION`) | **Sprint 3** |
| **`US-12`** | Épica 4 *(MVP)* | Apertura de Turno de Caja Declarando Efectivo Inicial | 3 | Full-Stack (`TurnoCaja` abrir + bloqueo 409 + UI mostrador) | **Sprint 1** |
| **`US-13`** | Épica 4 *(MVP)* | Cobro de Pedido con Separación Efectivo vs. Digital y Vuelto Automático | 5 | Full-Stack (`cobros` duales ACID + vuelto + `ResponsiveSheet`) | **Sprint 2** |
| **`US-14`** | Épica 4 *(MVP)* | Registro de Gastos Operativos, Retiros e Ingresos Manuales de Efectivo | 3 | Full-Stack (`MovimientoCaja` trazado + UI rápida en turno) | **Sprint 3** |
| **`US-15`** | Épica 4 *(MVP)* | Arqueo y Cierre de Turno ("Sobre Digital") con Ticket Resumen | 5 | Full-Stack (cierre ACID + diferencia arqueo + ticket resumen) | **Sprint 3** |
| **`US-16`** | Épica 5 *(MVP)* | Tablero en Tiempo Real para Lorena (Celular y PC) | 5 | Full-Stack (`reportes` tablero `ADMIN` + UI *mobile-first*) | **Sprint 3** |
| **`US-17`** | Épica 5 *(MVP)* | Seguimiento Detallado de Ingresos y Gastos por Período y Responsable | 5 | Full-Stack (`reportes` movimientos filtrables + `DataTable`) | **Sprint 3** |
| **`US-18`** | Épica 5 *(MVP)* | Consulta Histórica de Cierres de Turno ("Sobres Digitales" Anteriores) | 3 | Full-Stack (historial turnos + detalle en `ResponsiveSheet`) | **Sprint 3** *(Buffer)* |
| **`US-19`** | Épica 6 *(Corte 2)* | ABMC de Planes de Suscripción Mensual (30 Días) | 3 | Full-Stack (`PlanSuscripcion` + `DetallePlanSuscripcion` + UI) | **Sprint 4** |
| **`US-20`** | Épica 6 *(Corte 2)* | Contratación/Renovación de Suscripción de Cliente Pagada en el Acto | 5 | Full-Stack (`SuscripcionCliente` snapshot + `Cobro [1]` + UI) | **Sprint 4** |
| **`US-21`** | Épica 6 *(Corte 2)* | Consumo y Restitución Automática de Cupos en Pedidos y Garantía | 5 | Full-Stack (descuento/restitución cupo en `DetalleSuscripcion`) | **Sprint 4** |
| **`US-22`** | Épica 6 *(Corte 2)* | Habilitación Pago Mensual, Entrega Diferida y Cobro Agrupado `1..N` Pedidos | 8 | Full-Stack (`habilitadoPagoMensual` + `Cobro` multi-pedido ACID) | **Sprint 4** |
| **`US-23`** | Épica 7 *(Corte 2)* | ABMC Completo de Empleadas, Usuarios, Roles y Cambio de Contraseña | 5 | Full-Stack (`Empleado`/`Usuario`/`Rol` CRUD + baja + password) | **Sprint 5** |
| **`US-24`** | Épica 7 *(Corte 2)* | ABMC Completo de Categorías, Servicios y Clientes (Baja Lógica y Cuenta Corriente) | 5 | Full-Stack (ABM completo catálogo + baja cliente + deuda) | **Sprint 5** |
| **`US-25`** | Épica 7 *(Corte 2)* | Control Automático Diario de Estadías (10/30 Días) y Cierre por Donación | 5 | Full-Stack (job diario idempotente `validarEstadia()` + UI mora) | **Sprint 5** |
| **`US-26`** | Épica 7 *(Corte 2)* | Reporte MIS de Ventas por Servicio/Categoría, Deudas Mensuales y Alertas | 5 | Full-Stack (ventas período + deudas + alertas +10/+30d/vto) | **Sprint 5** |
| **`US-27`** | Épica 8 *(Fase 2)* | Configuración Fiscal ARCA, Bóveda AES-256-GCM y Cliente WSAA/WSFEv1 | 5 | Full-Stack (`facturacion` bóveda + WSAA/WSFEv1 + config UI) | **Sprint 6** |
| **`US-28`** | Épica 8 *(Fase 2)* | Emisión Bajo Demanda de Factura ARCA (CAE/QR) y Nota de Crédito | 8 | Full-Stack (CAE RG 5616/2024 + contingencia + ticket QR ARCA) | **Sprint 6** |
| **`US-29`** | Épica 8 *(Fase 2)* | Gestión de Delivery, Vista Móvil Repartidor y Vueltos/Comisiones | 8 | Full-Stack (`delivery` + ruta móvil + vuelto/comisión caja) | **Sprint 7** |
| **`US-30`** | Épica 8 *(Fase 2)* | Administración de Compras de Insumos, Proveedores e Impacto en Egresos | 5 | Full-Stack (`insumos` proveedores/compras + `/admin/insumos`) | **Sprint 6** |
| **`US-31`** | Épica 8 *(Fase 2)* | Liquidación de Sueldos, Horarios del Personal y Combos Promocionales | 5 | Full-Stack (sueldos/horarios + combos catálogo + UI admin) | **Sprint 7** |
| **`US-32`** | Épica 8 *(Fase 2)* | Asistencia por Comandos de Voz en Mostrador y Audios/Mensajes WhatsApp | 8 | Full-Stack (adaptador voz/WhatsApp + confirmación gastos) | **Sprint 7** |

**Resumen Global:**
- **MVP Piloto (`US-00`..`US-18`, 19 US):** **83 SP** → **Sprints 1, 2 y 3** *(6 semanas)*.
- **Corte 2 — Fase 1 Completa (`US-19`..`US-26`, 8 US):** **41 SP** → **Sprints 4 y 5** *(4 semanas · Total Fase 1 = 10 semanas)*.
- **Fase 2 — Evolución (`US-27`..`US-32`, 6 US):** **39 SP** → **Sprints 6 y 7** *(4 semanas)*.
- **Total del Proyecto:** **33 Historias de Usuario · `163 SP` · 7 Sprints**.

---

## 5. Sprint 0: Fundación Técnica y Base Documental

*(Completado previo al arranque de Sprint 1)*

- [x] Relevamiento organizacional y Estudio Inicial consolidado (`01-estudio-inicial.md` v0.8).
- [x] Plan de Solución, Product Backlog Inicial MVP (5 Épicas, 18 US, 78 SP) y Guardrails (`02-plan-de-solucion.md` v1.4).
- [x] Roadmap Técnico y Arquitectura Monolito Modular (`03-roadmap-y-arquitectura.md` v1.3) + Trazabilidad (`04` v1.0).
- [x] MODP Oficial Fase 1 (20 clases) y Máquina de Estados (`DOM-01`).
- [x] Limpieza del repositorio en `main` (`archive/legacy-saas`) y fundación **Etapa 0** en `alquimia_lavanderia/back/` (`17/17` tests Jest + Supertest en verde, Fail-Fast estricto).

---

## 6. Planificación de Sprints (`Sprint 1` a `Sprint 7`)

*(En esta etapa se documenta exclusivamente la planificación de cada Sprint. Las zonas de ejecución real, métricas obtenidas y retrospectiva quedan preparadas para completarse al finalizar cada ciclo).*

---

### Sprint 1 — Fundación Full-Stack, Identidad, Tarifario Real, Clientes y Apertura de Caja
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **24 SP** · **53 h netas estimadas** (`27 h Back + 26 h Front`, buffer `7–12 h`)
- **Objetivo del Sprint:** Materializar las 20 entidades del MODP con datos reales del cartel de Alquimia, levantar la base limpia de `front/` con Landing pública y habilitar la operación autenticada en servidor para consultar/ajustar tarifas, buscar/crear clientes y abrir el turno de caja.
- **Meta de Incremento Desplegable en Local:** Web pública en `/` (Alquimia Lavandería), inicio/cierre de sesión seguro en `/login` con `Empleado` resuelto en servidor, consulta/ajuste de precios en vivo desde PC o celular de Lorena, búsqueda/alta rápida de clientes en `ResponsiveSheet` y apertura de `TurnoCaja`.

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| *Enabler* | **`US-00`** | Base `front/` Next.js 16, Migración `shared/ui` y Landing Pública Alquimia | Init `front/` + Tailwind v4 + `api-client.ts` estricto (sin `\|\|` ni `superadmin_token`) + migración limpia `shared/ui` (sin WASHER/OAuth/dnd) + Landing `/` (Jujuy, horarios, WhatsApp, CTA `/login`). | 5 | `11 h` (`1B + 10F`) | Etapa 0 `back/` | **2** |
| Épica 1 | **`US-01`** | Esquema de 20 Clases y Semilla Real del Cartel de Precios | 20 modelos Sequelize (`constraints: true`, 4 cierres de consistencia MODP, sin derivados persistidos) + `seed.js` idempotente (roles, estados, formas pago, tipos mov., cartel real, usuarios piloto) + Jest + tipos base en `front/`. | 5 | `12 h` (`11B + 1F`) | Etapa 0 `back/` | **1** |
| Épica 1 | **`US-02`** | Inicio y Cierre de Sesión con Resolución Segura de Empleada | `auth` (`POST /login`, `/logout`, `/me`, vigencia `Sesion` en BD, resolución `Empleado` y `Rol` en `auth.middleware.js`, bcrypt, Jest 401/403/IDOR) + `/login`, `useAuthStore`, guardias de ruta y `AppLayout` Alquimia. | 5 | `10 h` (`5B + 5F`) | `US-01`, `US-00` | **3** |
| Épica 1 | **`US-03`** | Consulta y Ajuste Rápido de Tarifas del Catálogo por Lorena | `servicios` (`GET/PATCH /api/servicios`, categorías, precio/activo, RBAC `ADMIN` para edición, Jest) + vista de tarifario para empleada/admin y tabla de precios de Landing conectada a API real. | 3 | `7 h` (`3.5B + 3.5F`) | `US-01`, `US-02` | **4** |
| Épica 1 | **`US-04`** | Búsqueda y Registro Rápido de Cliente Inline y Edición Básica | `clientes` (`GET/POST/PATCH /api/clientes`, búsqueda parcial `<= 1 s`, unique 409, Jest) + buscador instantáneo y `ResponsiveSheet` compartido para alta/edición rápida. | 3 | `7 h` (`3.5B + 3.5F`) | `US-01`, `US-02` | **5** |
| Épica 4 | **`US-12`** | Apertura de Turno de Caja Declarando Efectivo Inicial | `caja` (`POST /api/cajas/abrir`, `GET /api/cajas/actual`, `empleadoApertura` desde `Sesion`, bloqueo 409 doble turno, Jest) + tarjeta/sheet de apertura de caja en `/mostrador`. | 3 | `6 h` (`3B + 3F`) | `US-01`, `US-02` | **6** |

- **Criterio de Demo (Sprint Review 1):** En PC del mostrador y celular de Lorena: navegar la Landing `/`, ingresar con usuario de Lorena y de una empleada, verificar rechazo `403` si una empleada intenta editar un precio, actualizar el precio de un acolchado como Lorena viéndolo reflejado en tiempo real, buscar y crear un cliente en `< 10 s`, y abrir el turno de caja con efectivo inicial.
- **Riesgos y Mitigación:**
  - *Riesgo:* Fricción al migrar `legacy/front/src/shared/ui/` (imports rotos, `@react-oauth/google` en `layout.tsx`, tokens Tailwind v4). *Mitigación:* Limpiar dependencias y `shared/ui` al inicio en `US-00` validando `next build` limpio temprano.
  - *Riesgo:* Diferencias entre SQLite `:memory:` y PostgreSQL Neon en asociaciones de las 20 clases (`constraints: true`). *Mitigación:* Validar `sequelize.sync()` en ambos dialectos al cerrar `US-01` antes de avanzar a `US-02`.

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 1)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

### Sprint 2 — Mostrador "Fricción Cero", Impresión Térmica Dual QR, Escaneo y Cobros Duales
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **28 SP** · **56 h netas estimadas** (`25.5 h Back + 30.5 h Front`, buffer `4–9 h`)
- **Objetivo del Sprint:** Reemplazar operativamente el talonario con papel carbónico en mostrador: cargar pedidos (incluidas valijas y adicionales ajustables) en `≤ 3` pasos, imprimir ticket dual + etiqueta QR en `58/80 mm`, escanear para pasar a `Listo para retirar` con aviso WhatsApp, y registrar cobros en efectivo (con vuelto) o medios digitales sin descuadres.
- **Meta de Incremento Desplegable en Local:** Operación diaria de recepción, taller, aviso WhatsApp y cobranza de pedidos funcionando en el mostrador de Pedro del Portal 1238 sobre impresora térmica real.

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| Épica 2 | **`US-05`** | Carga Guiada de Pedido en Mostrador (≤ 3 Pasos) con Cálculo Automático | `pedidos` (`POST /api/pedidos` ACID, congelamiento `precioUnitario` en `DetallePedido`, valijas ítem por ítem, adicionales con cantidad editable, *A cotizar*, estado inicial `Recibido / En local`, Jest) + flujo `/mostrador` en `≤ 3` pasos (`PosClientSearch`, `ServiceGrid`, `OrderCart`). | 8 | `16 h` (`7B + 9F`) | `US-02`, `US-03`, `US-04` | **1** |
| Épica 2 | **`US-06`** | Generación de QR Único e Impresión Térmica Dual (`58 mm` / `80 mm`) | `pedidos` (`numeroPedido` correlativo, `codigoQR` único indexado, Jest) + `ticket-print-template` `@media print` (`58/80 mm` ticket cliente + etiqueta QR bolsa) con disparo automático al confirmar. | 5 | `11 h` (`4B + 7F`) | `US-05` | **2** |
| Épica 2 | **`US-07`** | Reimpresión de Ticket Dual y Continuidad ante Falla de Impresora | `pedidos` (`GET /api/pedidos/:id/ticket`, Jest) + botón **Reimprimir Ticket / Etiqueta QR** usando precios históricos congelados y degradación segura sin perder el pedido si falla/cancela impresión. | 2 | `4 h` (`1.5B + 2.5F`) | `US-06` | **3** |
| Épica 3 | **`US-08`** | Búsqueda Rápida de Pedidos por Escaneo QR, Número o Cliente | `pedidos` (`GET /api/pedidos`, `GET /api/pedidos/qr/:codigoQR` indexado `<= 1 s p95`, filtros por estado/pago/fecha, Jest) + buscador/escáner QR en `/mostrador` sin Kanban *drag-and-drop*. | 3 | `6 h` (`3B + 3F`) | `US-05`, `US-06` | **4** |
| Épica 3 | **`US-09`** | Escaneo QR a "Listo para retirar" con Enlace Directo a WhatsApp | `pedidos` (`PATCH /api/pedidos/:id/listo`, `CambioEstadoPedido` con `Empleado` de sesión, Jest) + acción 1-toque al escanear QR + enlace `https://wa.me/...` prearmado (y reenvío recordatorio) sin bloquear si falta teléfono. | 5 | `9 h` (`4.5B + 4.5F`) | `US-08` | **5** |
| Épica 4 | **`US-13`** | Cobro de Pedido con Separación Efectivo vs. Digital y Vuelto Automático | `cobros` (`POST /api/cobros` ACID exigiendo `TurnoCaja` abierto y regla `Cobro 0..1` completo; Efectivo genera `MovimientoCaja` `INGRESO_COBRO` y vuelto; Digital no toca efectivo esperado, Jest) + `ResponsiveSheet` de cobro usable al recibir o desde listado. | 5 | `10 h` (`5.5B + 4.5F`) | `US-12`, `US-05` | **6** |

- **Criterio de Demo (Sprint Review 2):** Probar en la PC y la impresora térmica física del local: cargar un pedido con canasto + adicional de desmanchado x2 + prenda *A cotizar* en `≤ 3` pasos, imprimir ticket cliente + etiqueta QR en rollo `58/80 mm`, simular cancelación de impresión verificando persistencia, cobrar en efectivo con vuelto automático y otro por QR/Posnet, escanear la etiqueta impresa para pasarlo a `Listo para retirar` y abrir el mensaje de WhatsApp listo para enviar.
- **Riesgos y Mitigación:**
  - *Riesgo:* Desalineación o corte del QR en la impresora térmica real del local (`58 mm` vs `80 mm`). *Mitigación:* Plantilla CSS parametrizable por ancho (`58mm`/`80mm`) y prueba física intermedia a mitad del Sprint en Pedro del Portal 1238.
  - *Riesgo:* Fricción de la empleada mayor con el buscador/escáner. *Mitigación:* Foco automático en input de escaneo y botones grandes de alto contraste desde `US-05`/`US-08`.

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 2)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

### Sprint 3 — Cierre MVP Piloto: Entrega Validada, Garantía `$0`, Sobre Digital y Tablero Lorena
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **31 SP** · **60 h netas estimadas** (`29.5 h Back + 30.5 h Front`, buffer `0–5 h`; *con `US-18` [3 SP / 6 h] designada como válvula de buffer si surgen ajustes de campo*)
- **Objetivo del Sprint:** Cerrar el ciclo operativo completo de pedidos (entrega validando pago o cobrando en el acto, anulación/garantía `$0` con devolución en caja), completar la caja dual por turno ("Sobre Digital" con gastos y arqueo) y habilitar el tablero y seguimiento en tiempo real para Lorena desde celular y PC.
- **Meta de Incremento Desplegable en Local:** **MVP Piloto Operativo Completo** en producción diaria en Alquimia Lavandería (cero talonarios carbónicos, cero sobres físicos de papel).

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| Épica 3 | **`US-10`** | Entrega de Pedido al Retirar Validando Pago Completo o Cobrando en el Acto | `pedidos` (`PATCH /api/pedidos/:id/entregar`, guarda `saldoPendiente == 0`, bloqueo de estados finales, Jest) + flujo continuo en `/mostrador` que abre `ResponsiveSheet` de `US-13` si está impago antes de entregar. | 5 | `9 h` (`4.5B + 4.5F`) | `US-09`, `US-13` | **1** |
| Épica 3 | **`US-11`** | Anulación de Pedido o Garantía de Calidad (`$0` y Devolución) | `pedidos` (`PATCH /api/pedidos/:id/anular` / `noLavado` ACID: bonifica a `$0` ítems + adicionales; si tiene `Cobro` exige `TurnoCaja` abierto y crea `MovimientoCaja` `EGRESO_DEVOLUCION`, Jest) + modal de confirmación con motivo obligatorio. | 5 | `10 h` (`5.5B + 4.5F`) | `US-08`, `US-12`, `US-13` | **2** |
| Épica 4 | **`US-14`** | Registro de Gastos Operativos, Retiros e Ingresos Manuales de Efectivo | `caja` (`POST /api/cajas/movimientos` ACID con `TurnoCaja` abierto, tipos `EGRESO_GASTO`, `EGRESO_RETIRO`, `INGRESO_MANUAL`, `Empleado` de sesión, Jest) + `ResponsiveSheet` rápido de movimiento en `/mostrador`. | 3 | `6 h` (`3B + 3F`) | `US-12` | **3** |
| Épica 4 | **`US-15`** | Arqueo y Cierre de Turno ("Sobre Digital") con Ticket Resumen | `caja` (`POST /api/cajas/cerrar` ACID: `calcularEfectivoEsperado()`, `calcularTotalesDigitales()`, `calcularDiferenciaArqueo()`, `empleadoCierre`, bloqueo de turno cerrado, Jest) + vista `ResumenCierreTurnoView` y ticket térmico de cierre. | 5 | `10 h` (`5B + 5F`) | `US-12`, `US-13`, `US-14` | **4** |
| Épica 5 | **`US-16`** | Tablero en Tiempo Real para Lorena (Celular y PC) | `reportes` (`GET /api/reportes/tablero` RBAC `ADMIN`, turno abierto, efectivo vs. digital por canal, gastos del día, conteo pedidos en local/listos, Jest) + `/admin` *mobile-first* (`360×640` sin scroll horizontal). | 5 | `10 h` (`4.5B + 5.5F`) | `US-05`, `US-13`, `US-14`, `US-15` | **5** |
| Épica 5 | **`US-17`** | Seguimiento Detallado de Ingresos y Gastos por Período y Responsable | `reportes` (`GET /api/reportes/movimientos` filtros por fecha, `TipoMovimientoCaja`, `FormaPago`, `Empleado` y subtotales consolidados, RBAC `ADMIN`, Jest) + vista de movimientos con `DataTable` y cards móviles. | 5 | `9 h` (`4.5B + 4.5F`) | `US-13`, `US-14`, `US-16` | **6** |
| Épica 5 | **`US-18`** | Consulta Histórica de Cierres de Turno ("Sobres Digitales" Anteriores) | `caja`/`reportes` (`GET /api/cajas/historial` turnos cerrados + detalle de cobros/movimientos, RBAC `ADMIN`, Jest) + listado histórico destacando diferencias de arqueo y `ResponsiveSheet` de detalle. *(Buffer deslizable si hay ajustes urgentes de piloto).* | 3 | `6 h` (`2.5B + 3.5F`) | `US-15`, `US-16` | **7** |

- **Criterio de Demo (Sprint Review 3 — Hito MVP Piloto):** Simular una jornada completa real con Lorena y las dos empleadas: abrir turno → cargar pedidos → anular una prenda por garantía `$0` verificando devolución en efectivo → registrar un gasto de jabón → intentar entregar un pedido impago verificando el cobro obligatorio previo → cerrar el turno con conteo físico obteniendo el "Sobre Digital" cuadrado → y verificar en el celular de Lorena el tablero en tiempo real + movimientos trazados por empleada.
- **Riesgos y Mitigación:**
  - *Riesgo:* Margen horario ajustado (`60 h` sobre `60–65 h` netas) ante imprevistos durante la puesta en marcha piloto. *Mitigación:* `US-18` (Prioridad Media, 3 SP / 6 h) queda como buffer explícito desplazable a Sprint 4 sin impedir el arranque en vivo de mostrador y caja.
  - *Riesgo:* Confusión operativa entre efectivo físico y Posnet/QR al cerrar turno. *Mitigación:* Mostrar por separado "Efectivo Esperado en Cajón" vs. "Totales Digitales (Referencia)" replicando la lógica del sobre físico.

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 3)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

### Sprint 4 — Corte 2A: Suscripciones de 30 Días y Cobro Mensual Agrupado
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **21 SP** · **42 h netas estimadas** (`22 h Back + 20 h Front`, reservando `~18–23 h` para estabilización y feedback real de la primera quincena del MVP Piloto)
- **Objetivo del Sprint:** Incorporar la operatoria comercial avanzada del local: planes de suscripción de 30 días con snapshot de cupos, descuento/restitución automática en pedidos, habilitación de pago mensual y liquidación agrupada de `1..N` pedidos completos.
- **Meta de Incremento Desplegable en Local:** Comercios, hoteles/hosteles y clientes fijos operando con suscripciones prepagas o cuenta mensual agrupada sin planillas paralelas.

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| Épica 6 | **`US-19`** | ABMC de Planes de Suscripción Mensual (30 Días) | `suscripciones` (`PlanSuscripcion` ◆→ `DetallePlanSuscripcion`, RBAC `ADMIN`, actualización de precio, baja lógica, Jest) + `/admin/suscripciones` pestaña Planes con `DataTable` y `ResponsiveSheet`. | 3 | `7 h` (`3B + 4F`) | `US-01`, `US-03` | **1** |
| Épica 6 | **`US-20`** | Contratación/Renovación de Suscripción de Cliente Pagada en el Acto | `suscripciones` + `cobros` (snapshot `SuscripcionCliente` + `DetalleSuscripcion` + `Cobro [1]` ACID en turno abierto, `estaVigente()`, `calcularCantidadDisponible()`, Jest) + `ResponsiveSheet` de suscripción y cupos. | 5 | `10 h` (`5B + 5F`) | `US-19`, `US-04`, `US-13` | **2** |
| Épica 6 | **`US-21`** | Consumo y Restitución Automática de Cupos en Pedidos y Garantía | `pedidos` + `suscripciones` (consumo automático al crear pedido, cobro solo de excedentes/adicionales, restitución en `DetalleSuscripcion` al anular/`noLavado`, Jest) + indicador de cupos en `OrderCart` y ticket térmico. | 5 | `10 h` (`6B + 4F`) | `US-20`, `US-05`, `US-11` | **3** |
| Épica 6 | **`US-22`** | Habilitación Pago Mensual, Entrega Diferida y Cobro Agrupado `1..N` Pedidos | `clientes` + `pedidos` + `cobros` (`habilitarPagoMensual` `ADMIN`, entrega con `cobro == null`, consulta deuda dinámica, `POST /api/cobros/agrupado` sobre pedidos completos ACID, Jest) + toggle cliente, badge y liquidación mensual. | 8 | `15 h` (`8B + 7F`) | `US-04`, `US-10`, `US-13` | **4** |

- **Criterio de Demo (Sprint Review 4):** Crear un plan mensual, suscribir a un cliente cobrando en el acto, cargar un pedido cubierto por cupo + 1 adicional pago, anular una prenda verificando restitución de cupo, habilitar pago mensual a un hotel, entregar 2 pedidos sin cobro inmediato y saldarlos juntos con un único cobro agrupado.
- **Riesgos y Mitigación:**
  - *Riesgo:* Error lógico en cobertura parcial (pedido con ítems cubiertos por cupo + adicionales pagos). *Mitigación:* Pruebas Jest unitarias y de integración validando `calcularTotalBruto()`, `calcularTotalACobrar()` y `DetalleSuscripcion.calcularCantidadDisponible()`.

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 4)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

### Sprint 5 — Corte 2B (Cierre Fase 1): Estadías 10/30 Días, ABMC Completo y Reportes MIS
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **20 SP** · **41 h netas estimadas** (`20 h Back + 21 h Front`, reservando `~19–24 h` para evaluar/migrar datos históricos útiles de la PC del local, regresión E2E completa y cierre integral de Fase 1)
- **Objetivo del Sprint:** Completar el 100% del alcance de Fase 1: administración integral de personal/catálogo/clientes, control automático diario de estadías (10 y 30 días) y reportes gerenciales por servicio, categoría y deudas.
- **Meta de Incremento Desplegable en Local:** **Fase 1 Completa en Producción**, autónoma para operar indefinidamente sin carga manual de datos ni seguimiento manual en estantería.

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| Épica 7 | **`US-23`** | ABMC Completo de Empleadas, Usuarios, Roles y Cambio de Contraseña | `auth` (CRUD `Empleado`+`Usuario`+`Rol`, baja lógica cerrando sesiones vigentes, `PATCH /api/auth/password`, Jest) + `/admin/empleados` y cambio de contraseña en perfil. | 5 | `10 h` (`5B + 5F`) | `US-02` | **1** |
| Épica 7 | **`US-24`** | ABMC Completo de Categorías, Servicios y Clientes (Baja Lógica y Cuenta Corriente) | `servicios` + `clientes` (alta/edición/baja lógica categorías y servicios sin mutar históricos + baja lógica cliente + resumen cuenta corriente, Jest) + `/admin/servicios` y `/clientes`. | 5 | `10 h` (`4B + 6F`) | `US-03`, `US-04`, `US-22` | **2** |
| Épica 7 | **`US-25`** | Control Automático Diario de Estadías (10/30 Días) y Cierre por Donación | `pedidos` (job diario idempotente `validarEstadia()` + recargo único `Estadía tardía` `>= 10d` + elegibilidad donación `>= 30d`, Jest) + badges mora `+10d`/`+30d` y cierre por donación en UI. | 5 | `10 h` (`6B + 4F`) | `US-09`, `US-11` | **3** |
| Épica 7 | **`US-26`** | Reporte MIS de Ventas por Servicio/Categoría, Deudas Mensuales y Alertas | `reportes` (ventas discriminadas por período/servicio/categoría/adicional/estadía + deudas mensuales + alertas `+10/+30d` y vencimientos de suscripción, Jest) + `/admin/reportes` (Recharts) y alertas en Tablero Lorena. | 5 | `11 h` (`5B + 6F`) | `US-16`, `US-22`, `US-25` | **4** |

- **Criterio de Demo (Sprint Review 5 — Cierre Fase 1):** Lorena da de alta un nuevo servicio y una empleada, simula avance temporal `>= 10` y `>= 30` días verificando aplicación automática sin duplicación de `Estadía tardía` y alertas visibles en su tablero móvil, y consulta el reporte mensual de ventas por categoría y saldos mensuales adeudados.
- **Riesgos y Mitigación:**
  - *Riesgo:* Ejecución duplicada del job diario de estadías ante reinicios o despliegues. *Mitigación:* Idempotencia verificada en `validarEstadia()` comprobando existencia previa del `DetallePedido` de `Estadía tardía` antes de insertar (`RNF-09`).

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 5)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

### Sprint 6 — Fase 2A: Facturación Electrónica ARCA e Insumos
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **18 SP** · **36 h netas estimadas** (`20 h Back + 16 h Front`, reservando `~24–29 h` de margen técnico para pruebas reales en Homologación ARCA WSAA/WSFEv1 y validación RG 5616/2024)
- **Objetivo del Sprint:** Integrar emisión fiscal electrónica bajo demanda sobre `Cobro` (rescatando y modernizando `wsaa.service.js` y `afipSoap.service.js` desde `legacy/back2`) con bóveda cifrada AES-256-GCM y registrar compras de insumos y proveedores.
- **Meta de Incremento Desplegable en Local:** Emisión de Factura C/B/A con CAE y QR oficial de ARCA desde cobros existentes (sin frenar mostrador ante contingencia) y control de compras de insumos.

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| Épica 8 | **`US-27`** | Configuración Fiscal ARCA, Bóveda AES-256-GCM y Cliente WSAA/WSFEv1 | `facturacion` (bóveda `.crt`/`.key` cifrada AES-256-GCM, WSAA PKCS#7 + caché TA 12 h, WSFEv1, mocks SOAP Jest) + `/admin/facturacion` configuración fiscal. | 5 | `11 h` (`7B + 4F`) | `US-02`, `US-13` | **1** |
| Épica 8 | **`US-28`** | Emisión Bajo Demanda de Factura ARCA (CAE/QR) y Nota de Crédito | `facturacion` (`Cobro` → CAE, RG 5616/2024 `CondicionIVAReceptorId`, Factura C sin IVA, Nota Crédito, estado `PENDIENTE_ARCA` resiliente, Jest) + botón emisión, ticket CAE+QR y bandeja de reintento. | 8 | `15 h` (`8B + 7F`) | `US-27`, `US-22` | **2** |
| Épica 8 | **`US-30`** | Administración de Compras de Insumos, Proveedores e Impacto en Egresos | `insumos` (proveedores, compras de jabón/desmanchador/bolsas, enlace opcional a `MovimientoCaja`, Jest) + `/admin/insumos`. | 5 | `10 h` (`5B + 5F`) | `US-14` | **3** |

- **Criterio de Demo (Sprint Review 6):** Emitir Factura C en homologación ARCA desde un cobro real visualizando CAE + QR oficial en el comprobante, simular falla de red ARCA verificando que el cobro en mostrador no se bloquea, y registrar una compra de insumos vinculada a proveedor.
- **Riesgos y Mitigación:**
  - *Riesgo:* Caídas o cambios normativos en Web Services de ARCA Homologación/Producción. *Mitigación:* Adaptador aislado en `facturacion` ligado únicamente a `Cobro` (`RNF-07`, `RNF-10`) con estado pendiente de reintento.

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 6)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

### Sprint 7 — Fase 2B: Delivery Móvil, Sueldos/Combos y Asistencia por Voz/WhatsApp
- **Duración y Capacidad:** 2 semanas (80 h brutas · 60–65 h netas disponibles)
- **Compromiso:** **21 SP** · **41 h netas estimadas** (`22 h Back + 19 h Front`, reservando `~19–24 h` para pruebas móviles de campo y ajuste de adaptadores de voz/WhatsApp)
- **Objetivo del Sprint:** Ordenar la logística del repartidor tercerizado con ruta sugerida y control de vueltos/comisiones, incorporar liquidación de sueldos/horarios y combos promocionales, y habilitar asistencia rápida por voz/audios de WhatsApp.
- **Meta de Incremento Desplegable en Local:** Operación extendida completa de Alquimia Lavandería (mostrador, caja, suscripciones, facturación ARCA, delivery en moto, insumos/sueldos y asistencia por voz).

| Épica | US | Título | Alcance Vertical (`Back + Front`) | SP | Est. Horas (`B+F`) | Dependencias | Orden |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| Épica 8 | **`US-29`** | Gestión de Delivery, Vista Móvil Repartidor y Vueltos/Comisiones | `delivery` (`ROLES_FASE_2.DELIVERY`, solicitudes retiro/entrega sobre `PedidoServicio`, vuelto en efectivo y comisión en `MovimientoCaja`, Jest) + vista móvil `/delivery` con ruta combinada. | 8 | `16 h` (`8B + 8F`) | `US-05`, `US-10`, `US-14`, `US-23` | **1** |
| Épica 8 | **`US-31`** | Liquidación de Sueldos, Horarios del Personal y Combos Promocionales | `insumos`/RRHH + `servicios` (horarios y liquidaciones de sueldo por `Empleado`; combos promocionales en catálogo, Jest) + pestaña sueldos/horarios en `/admin/empleados` y combos en `/admin/servicios`. | 5 | `10 h` (`5B + 5F`) | `US-23`, `US-24` | **2** |
| Épica 8 | **`US-32`** | Asistencia por Comandos de Voz en Mostrador y Audios/Mensajes WhatsApp | Adaptador WhatsApp/Voz (consulta de estado de pedido y pre-carga de gastos con confirmación obligatoria del operador, degradación segura, Jest) + activador de voz y bandeja de confirmación. | 8 | `15 h` (`9B + 6F`) | `US-08`, `US-14` | **3** |

- **Criterio de Demo (Sprint Review 7):** Simular un viaje combinado de 2 retiros y 1 entrega desde la vista móvil de repartidor registrando vuelto y comisión, cargar un combo promocional y liquidar un sueldo, y dictar un gasto menor por voz confirmando su registro en el turno abierto.
- **Riesgos y Mitigación:**
  - *Riesgo:* Errores de transcripción en audios/voz impactando importes de caja sin supervisión. *Mitigación:* Regla estricta de confirmación explícita en pantalla antes de persistir cualquier `MovimientoCaja`.

#### Ejecución Real, Métricas y Retrospectiva *(Completar durante / al cierre del Sprint 7)*
- **Periodo real:** *(Pendiente)*
- **Horas reales / Velocidad alcanzada:** *(Pendiente)*
- **Desvíos o carry-over:** *(Pendiente)*
- **Retrospectiva (Qué funcionó / Qué mejorar / Compromisos):** *(Pendiente)*

---

## 7. Historial de Revisiones

| Fecha | Versión | Descripción | Responsable |
| :---: | :---: | :--- | :--- |
| 2026-12-10 | 0.1 | Creación de estructura inicial de Seguimiento del Proyecto (Working Agreement Full-Stack, capacidad 2 semanas × 8h/día mañana y esqueleto de Sprints). | Octavio Velo |
| 2026-12-10 | 0.2 | Planificación completa de Sprints (`Sprint 1` a `Sprint 7`, `US-00` a `US-32`, `163 SP`) evaluada con enfoque Scrum Master: MVP Piloto en 3 Sprints tempranos (`US-00`..`US-18`), desglose de Corte 2 y Fase 2, dependencias MODP resueltas y zonas de ejecución/retrospectiva listas para completar en cada iteración. | Octavio Velo |
