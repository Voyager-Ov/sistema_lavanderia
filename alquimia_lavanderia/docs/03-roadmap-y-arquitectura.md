# ALQUIMIA LAVANDERÍA — ROADMAP TÉCNICO, ARQUITECTURA Y PLAN DE MIGRACIÓN

- **Organización:** Alquimia Lavandería (Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural, San Salvador de Jujuy)
- **Documentos Base:** [01-estudio-inicial.md](./01-estudio-inicial.md) *(v0.8)* · [02-plan-de-solucion.md](./02-plan-de-solucion.md) *(v1.4)* · [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md) *(v1.0)* · [OBJ-01-objetivo-arquitectura-deseada.md](./cerebro/nodos/OBJ-01-objetivo-arquitectura-deseada.md) · [DOM-01-modp-alquimia.md](./cerebro/nodos/DOM-01-modp-alquimia.md)
- **Lineamientos de Ingeniería Aplicados:** Arquitectura Monolito Modular en Express, principios **SOLID / KISS / YAGNI / DRY**, configuración **12-Factor App** y testing con **Jest + Supertest + SQLite `:memory:`** *(referencia de diseño: material DDS UTN-FRC 3K5 `Apunte-11` a `Apunte-18`, `patrones.md`, `solid.md`, `12-factor-app.md`, y arquitectura `tpi-parcial2-grupo30`)*
- **Fecha:** 2026-12-09
- **Versión:** 1.3 *(Separación limpia respecto de `02-plan-de-solucion.md` v1.4, actualización al MODP `v8495` y explicitación de fronteras unidireccionales entre módulos)*

> **Nota de Documentación:** Este documento concentra exclusivamente la estrategia de migración desde `sistema_lavanderia`, la arquitectura técnica del sistema (`back/` y `front/`), la propiedad de datos entre módulos y el roadmap incremental por Sprints, manteniendo a [02-plan-de-solucion.md](./02-plan-de-solucion.md) (`v1.4`) enfocado en el Plan de Solución del proyecto bajo **Scrum Adaptado**.

---

## 1. Propósito de este Documento

Establecer tres definiciones operativas de ingeniería antes de escribir las funcionalidades de negocio en código:

1. **Qué rescatar, adaptar y descartar** de los repositorios previos (`sistema_lavanderia/front`, `sistema_lavanderia/back2` y `sistema_lavanderia/sisteam antiguo`).
2. **Cómo se estructuran los principios de diseño e ingeniería** en el **Monolito Modular en Express** (`back/`) y en el **Frontend en Next.js 16** (`front/`, incluyendo la nueva Landing pública de Alquimia Lavandería).
3. **El Roadmap incremental** (Etapa 0 → Sprints de Fase 1 → Fase 2) para construir la solución sin volver a caer en sobreingeniería SaaS.

---

## 2. Auditoría de Proyectos Previos (`sistema_lavanderia`)

Del análisis técnico del repositorio previo `../sistema_lavanderia/` se desprenden decisiones concretas para evitar arrastrar deuda o complejidad multi-tenant:

### 2.1 `sisteam antiguo/next` (Next 15 + Prisma + Firebase + MercadoPago)
- **Decisión:** **Descartar por completo.**
- **Motivo:** Es un prototipo anterior superado por `front/` + `back2/`, fuertemente acoplado a Firebase Auth, Prisma multi-tenant (`tenantId` por fila) y flujos que no reflejan la operatoria actual de Alquimia Lavandería.

### 2.2 `sistema_lavanderia/back2` (Express 5 + Sequelize + PostgreSQL/Neon)
- **Qué SÍ rescatar y adaptar:**
  - **Organización modular *feature-first*** bajo `src/modules/<subdominio>/` (`routes`, `controllers`, `services`, `validators`).
  - **Configuración *Fail-Fast*** (`env.config.js`) para abortar el arranque si faltan secretos críticos (`DATABASE_URL`, `JWT_SECRET`).
  - **Pipeline de middlewares de seguridad y control:** `helmet`, `cors`, `express-rate-limit`, `express-validator`, `auth.middleware.js` (JWT + `Sesion` con resolución server-side de `Empleado`), `role.middleware.js` y `error.middleware.js` centralizado con `AppError` y `response.util.js`.
  - **Principio de Trazabilidad Contable Dual** aprendido en `finanzas`: separar estrictamente movimientos de efectivo físico en caja respecto de cobros digitales (Transferencia, QR, Posnet Mercado Pago).
  - **Base de testing con Jest + Supertest** corriendo contra **SQLite `:memory:`** para pruebas rápidas y aisladas.
  - **Referencia técnica de ARCA/AFIP** (`back2/src/modules/facturacion/documentacion/ARCA_FACTURACION_ELECTRONICA_GUIA_COMPLETA.md`, `wsaa.service.js`, `afipSoap.service.js`), reservada exclusivamente para **Fase 2**.
- **Qué DESCARTAR:**
  - Infraestructura multi-tenant: `connectionManager.js` (`AsyncLocalStorage`, `tenantContext`, `modelsProxy`, creación dinámica de esquemas `tenant_{id}`), `Negocio`, `SolicitudNegocio`, `MensajeSistema`, `AlertaSeguridad` y todo el módulo `superadmin`.
  - Autenticación pensada para SaaS: Google OAuth (`google-auth-library`), verificación por código de 6 dígitos vía Nodemailer/SMTP y validaciones de registro público de comercios.
  - Acoplamiento de `CuentaCorriente` / `MovimientoCuenta`: en Alquimia Lavandería se reemplaza por **Suscripciones de 30 días con detalle multi-servicio (`1..*`) y snapshot** y **consulta dinámica de `PedidoServicio` pendientes con `Cobro (0..1)` agrupado sobre pedidos completos sin `DetalleCobro`** (`RN-06`, `RN-07`).
  - Control horario biométrico/fichaje de `rrhh` y portal público `/tracking`.

### 2.3 `sistema_lavanderia/front` (Next.js 16 + React 19 + Tailwind v4 + Radix/shadcn + GSAP)
- **Qué SÍ rescatar y migrar (cuando avancemos con `front/`):**
  - **Sistema de diseño `src/shared/ui/`** (~45 componentes visuales puros con muy bajo acoplamiento a Next.js): `forms/*`, `data-display/*` (`DataTable`, `KpiCard`, `Badge`, `StatusDropdown`), `overlays/*` (`ResponsiveSheet`, `Dialog`, `AlertDialog`, `GlobalSearch`), `feedback/*` (`Alert`, `BrandLoader`, `Skeleton`, `Spinner`, `Sonner`), `charts/*`, `dashboard/*` y `layout/*` (`AppLayout`, `AppSidebar`, `MobileBottomNav`, `LiquidBackground`).
  - **Tokens y base visual (`globals.css`):** Tailwind CSS v4, soporte modo claro/oscuro (`next-themes`) y utilidades base (`cn`, Zustand `useAuthStore` / `useUIStore`, `api-client.ts` simplificado sin `superadmin_token`).
  - **Patrones UX de mostrador ("Fricción Cero"):** diseño de `PosClientSearch`, `ServiceGrid`, `OrderCart`, `ResumenCierreTurnoView` (sobre de caja), `CobrarPedidoSheet` y `ticket-print-template` (adaptados a impresora térmica con talón cliente + etiqueta QR interna).
- **Qué REEMPLAZAR / REDISEÑAR:**
  - **Identidad de marca:** eliminar todo texto e imagotipo de **WASHER** y construir la identidad propia de **Alquimia Lavandería**.
  - **Nueva Landing (`/`):** reemplazar la splash screen SaaS genérica por una **landing pública real para Alquimia Lavandería** (San Salvador de Jujuy — Pedro del Portal 1238, servicios y lista de precios vigentes, horarios L–V 08–21 y Sáb 08–20, contacto directo a WhatsApp `+54 9 388 352-7777` y botón de acceso al sistema en `/login`).
  - **Simplificación de pantallas operativas:** reducir el flujo de pedidos a los **3 estados operativos reales** (`Recibido / En local`, `Listo para retirar`, `Entregado` + `Anulado / Devuelto`), sumar lector/escaneo rápido, suscripciones de 30 días, cobro agrupado mensual de pedidos completos y login simple con `Usuario` (`email`/`password` + `Sesion` resolviendo `Empleado` y `Rol`).
- **Qué DESCARTAR:**
  - Rutas `(superadmin)/*`, `/register`, `/solicitud-pendiente`, `/verify-email`, `/tracking/[negocioId]/[codigo]`, `GoogleAuthButton` y cualquier referencia a `negocioId` o multi-tenancy.

*(En paralelo, durante el arranque técnico se evaluará el "sistema antiguo" instalado en la PC del local únicamente para verificar si existen datos históricos de clientes o tarifas útiles para migrar).*

---

## 3. Diseño del Monolito Modular en Express (`back/`)

La arquitectura de `back/` combina las decisiones acordadas en [02-plan-de-solucion.md](./02-plan-de-solucion.md) con prácticas probadas de diseño en capas (`Apunte-11` a `Apunte-18`, `patrones.md`, `solid.md`, `12-factor-app.md`):

### 3.1 Patrón Arquitectónico: Monolito Modular en Capas
- **Por qué Monolito Modular (y no Microservicios ni Monolito Acoplado):**
  - Los microservicios aportan aislamiento físico a costa de complejidad distribuida, múltiples bases de datos y orquestación innecesaria para un único local comercial.
  - Un **Monolito Modular** conserva un único proceso Node/Express y una única base de datos relacional con consistencia **ACID** (`sequelize.transaction()`), pero divide el código en **módulos de dominio independientes** (`src/modules/<subdominio>/`) con fronteras claras y baja interdependencia.
- **Separación de capas por petición HTTP (flujo unidireccional):**

```text
Cliente (Next.js / Impresora / Test)
   │
   ▼
[ app.js: Middlewares Globales ] ──▶ Helmet · CORS · JSON Parser · Logger · RateLimit
   │
   ▼
[ <modulo>.routes.js ]           ──▶ express.Router(): define URI, verbo HTTP y cadena de guardias
   │
   ▼
[ auth & role middlewares ]      ──▶ verificarToken (JWT + Sesion vigente) · resuelve Empleado
   │                                 en servidor · autorizarRoles(['ADMIN', 'EMPLEADA'])
   ▼
[ validators/*.validator.js ]    ──▶ express-validator + validarCampos (400 Bad Request Fail-Fast)
   │
   ▼
[ controllers/*.controller.js ]  ──▶ Solo extrae req (params/query/body) y responde res JSON/status
   │
   ▼
[ services/*.service.js ]        ──▶ Cerebro de reglas de negocio puras + transacciones + AppError
   │
   ▼
[ models/ (Sequelize ORM) ]      ──▶ Singleton sequelize + 20 entidades MODP (Postgres / SQLite)
   │
   ▼
[ error.middleware.js ]          ──▶ Catch centralizado (err, req, res, next) al final del pipeline
```

> **Criterio de alcance acordado (KISS / YAGNI):** Se adopta `Rutas → Validadores → Controladores → Servicios → Modelos` sin capas intermedias artificiales de DTOs o Repositorios mientras Sequelize resuelva las consultas limpiamente dentro de cada servicio. Si un módulo crece en complejidad de consulta (ej. reportes avanzados o ARCA en Fase 2), puede extraer un `repository` local sin romper las interfaces de los servicios.

### 3.2 Principios de Diseño: SOLID, KISS, YAGNI, DRY
- **SRP (Responsabilidad Única):**
  - Los *Controladores* nunca ejecutan queries Sequelize ni calculan importes; solo traducen HTTP (`req`/`res`).
  - Los *Servicios* nunca conocen `req` ni `res`; reciben datos puros (incluyendo `empleadoId` ya verificado en servidor) y lanzan `AppError(message, statusCode, code)`.
  - Los *Modelos* definen atributos, restricciones de integridad y métodos de dominio propios (ej. `calcularCantidadDisponible()` sobre `DetalleSuscripcion` en lugar de guardar atributos derivados).
- **OCP (Abierto/Cerrado) y Polimorfismo:** Al extender medios de pago, reglas de adicional o futuras integraciones de Fase 2 (ARCA, Delivery), se encapsula el comportamiento en estrategias o módulos nuevos sin reescribir condicionales gigantes en pedidos o caja.
- **DIP (Inversión de Dependencias) y Singleton:** `src/config/database.js` encapsula una única instancia Singleton de `Sequelize`, permitiendo inyectar **PostgreSQL (Neon)** en desarrollo/producción y **SQLite `:memory:`** en los tests automatizados sin modificar los servicios.
- **Chain of Responsibility:** Cada middleware (`helmet`, `cors`, `verificarToken`, `autorizarRoles`, `validarCampos`, `errorHandler`) resuelve una preocupación transversal y delega con `next()` o `next(err)`.

### 3.3 Diseño RESTful y Convenciones de API
- **Rutas con sustantivos en plural y `spinal-case`** bajo `/api/`:
  - `/api/health`
  - `/api/auth`
  - `/api/clientes`
  - `/api/servicios` *(incluye `CategoriaServicio`, `Servicio`, adicionales y servicio de `Estadía tardía`)*
  - `/api/suscripciones` *(incluye `PlanSuscripcion`, `DetallePlanSuscripcion`, `SuscripcionCliente` y `DetalleSuscripcion`)*
  - `/api/pedidos`
  - `/api/cobros`
  - `/api/cajas` *(incluye `TurnoCaja`, `MovimientoCaja` y `TipoMovimientoCaja`)*
  - `/api/reportes`
- **Semántica HTTP estricta:** `GET` (consulta idempotente), `POST` (creación/acción transaccional), `PUT`/`PATCH` (actualización total/parcial o transición de estado como `PATCH /api/pedidos/:id/estado`), `DELETE` (baja lógica).
- **Códigos de estado coherentes:** `200 OK`, `201 Created`, `400 Bad Request` (validación/regla de negocio), `401 Unauthorized` (sin token, sesión finalizada o expirada), `403 Forbidden` (rol insuficiente), `404 Not Found`, `409 Conflict` (duplicado o estado incompatible), `500 Internal Server Error` (errores no operacionales), `501 Not Implemented` (solo en stubs de módulos aún no construidos en esta etapa base).
- **Formato uniforme de respuestas:**
  - Éxito: `{ status: "success", success: true, message, data }`
  - Error: `{ success: false, error: "ERROR_CODE", message, detalles? }`

### 3.4 Seguridad, 12-Factor App y Manejo de Errores
- **Configuración en entorno (Factor III de 12-Factor):** Credenciales (`DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`) únicamente en `.env`, nunca versionadas ni hardcodeadas; archivo `.env.example` documentado.
- **Contraseñas, JWT, `Sesion` y derivación de `Empleado`:** Hash irreversible con `bcryptjs` (costo ≥ 10); autenticación respaldada por `Usuario` + registro de `Sesion` vigente en base de datos. El payload JWT mínimo (`{ id, nombre, rol }`) y el contexto de `Sesion` permiten resolver el `Empleado` operativo activo y su `Rol` **estrictamente en servidor** (`auth.middleware` → `empleadoId` verificado en `req`), quedando prohibido aceptar `empleadoId` desde `req.body` para evitar suplantación/IDOR.
- **Resiliencia de proceso:** Express 5 propaga automáticamente errores asíncronos rechazados hacia el middleware final `(err, req, res, next)`; adicionalmente `server.js` registra `unhandledRejection` y `uncaughtExceptionMonitor` para trazabilidad en producción.

### 3.5 Testing Automatizado
- **Framework:** Jest (`--experimental-vm-modules` para ESM nativo) + Supertest contra instancia `app` (desacoplada de `app.listen()` en `server.js`) y **SQLite `:memory:`**.
- **Pirámide mínima por módulo:**
  1. Casos felices (`200` / `201`) verificando status y payload JSON.
  2. Validaciones de entrada (`400`) y recursos inexistentes (`404`).
  3. Seguridad (`401` sin JWT / sesión vencida, `403` rol no autorizado, bloqueo de suplantación de `empleadoId`).
  4. Invariantes del dominio de Alquimia Lavandería (ej. no descuadrar efectivo con pagos QR/Posnet, cálculo dinámico de cupo en `DetalleSuscripcion`, no permitir cobros si la caja está cerrada, restitución de cupo al anular por garantía).

---

## 4. Mapa de Estructura Objetivo

### 4.1 Estructura del Backend (`back/` — Monolito Modular Express)
```text
back/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── app.js                          # Pipeline Express (seguridad, middlewares, rutas, 404, errorHandler)
    ├── server.js                       # Arranque HTTP + conexión DB Singleton + listeners de proceso
    ├── config/
    │   ├── env.config.js               # Validación Fail-Fast de variables de entorno
    │   └── database.js                 # Singleton Sequelize (PostgreSQL Neon en dev/prod, SQLite :memory: en test)
    ├── constants/
    │   ├── roles.constant.js           # Roles del local (ADMIN, EMPLEADA, Fase 2: DELIVERY)
    │   └── domain.constant.js          # Estados de pedido (RN-01), formas de pago (RN-04), plazos (10/30 días)
    ├── middlewares/
    │   ├── auth.middleware.js          # Verificación JWT + vigencia de Sesion + resolución de Empleado
    │   ├── role.middleware.js          # Guardia RBAC (autorizarRoles)
    │   ├── validation.middleware.js    # Integración express-validator (validarCampos)
    │   ├── cors.middleware.js          # Política CORS
    │   ├── requestLogger.middleware.js # Log de peticiones HTTP
    │   └── error.middleware.js         # Manejador centralizado (err, req, res, next)
    ├── models/
    │   └── index.js                    # Registro centralizado de las 20 entidades Sequelize y asociaciones
    ├── modules/                        # 8 subdominios Fase 1 (feature-first)
    │   ├── auth/                       # RFG-07: Empleado, Usuario, Rol y Sesion
    │   ├── clientes/                   # RFG-01: Particulares/Comercios + habilitadoPagoMensual
    │   ├── servicios/                  # RFG-02: CategoriaServicio, Servicio, Adicionales y Estadía tardía
    │   ├── suscripciones/              # RFG-02/04: PlanSuscripcion (1..*) + SuscripcionCliente 30 días (snapshot)
    │   ├── pedidos/                    # RFG-03: PedidoServicio, DetallePedido, EstadoPedido, CambioEstadoPedido (Empleado)
    │   ├── cobros/                     # RFG-04: Cobro (0..1) individual/agrupado, FormaPago, responsable Empleado, vuelto
    │   ├── caja/                       # RFG-05: TurnoCaja (empleadoApertura/Cierre), MovimientoCaja (Empleado), TipoMovimientoCaja
    │   └── reportes/                   # RFG-06: Tablero tiempo real Lorena + reportes por período
    ├── seed/
    │   └── seed.js                     # Semilla de roles, empleadas/admin, formas de pago, estados y tarifario
    ├── utils/
    │   ├── appError.js                 # Clase base de errores operacionales
    │   ├── response.util.js            # Respuestas JSON estandarizadas
    │   └── moduleStub.util.js          # Respuesta 501 limpia para rutas aún no implementadas en Etapa 0
    └── tests/
        ├── setup.js                    # Entorno de test (NODE_ENV=test, SQLite :memory:)
        └── app.health.test.js          # Smoke tests de arranque, /api/health, 404 y módulos montados
```

*(Nota de Fase 2: cuando la Fase 1 esté validada en el local, se sumarán los subdominios `facturacion/`, `delivery/` e `insumos/` bajo `src/modules/` sin alterar los contratos existentes).*

### 4.2 Arquitectura Objetivo del Frontend (`front/` — Próximo Paso tras Base Backend)
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Radix/shadcn + GSAP + Recharts + TanStack Table + Zustand + React Hook Form + Zod.
- **Estructura proyectada:**
  - `src/shared/ui/`: migración directa y limpia de los +40 componentes de `sistema_lavanderia/front/src/shared/ui/` (eliminando referencias WASHER/SaaS).
  - `src/domains/`: clientes HTTP (`api-client.ts`) y tipos desacoplados por subdominio (`auth`, `clientes`, `servicios`, `suscripciones`, `pedidos`, `cobros`, `caja`, `reportes`).
  - `src/app/(landing)/page.tsx`: **nueva Landing pública de Alquimia Lavandería** (Jujuy, servicios/precios, WhatsApp `+54 9 388 352-7777`, CTA a `/login`).
  - `src/app/(auth)/login/page.tsx`: acceso unificado por `Usuario` y `Sesion`, resolviendo el `Empleado` y `Rol` (`EMPLEADA` en mostrador y `ADMIN` para Lorena) en servidor.
  - `src/app/mostrador/` (o `/pos/`): carga en ≤ 3 pasos, escaneo rápido de QR/código para pasar a `Listo para retirar`, enlace directo de WhatsApp, impresión térmica dual y apertura/cierre de caja.
  - `src/app/admin/`: tablero para Lorena (móvil + PC), gestión de empleados/usuarios, clientes, suscripciones 30 días, cobros agrupados, caja/sobres, gastos y reportes.

---

## 5. Roadmap Incremental (Etapa 0 → Fase 1 → Fase 2)

| Etapa / Sprint | Foco Técnico e Ingeniería | Entregables Concretos | Criterio de Terminado (DoD) |
| :--- | :--- | :--- | :--- |
| **Etapa 0 — Fundación** *(Completada en Back)* | Arquitectura en capas, 12-Factor, Singleton ORM, Pipeline Express, MODP Oficial (`v8495`) | `03-roadmap-y-arquitectura.md`, esqueleto `back/` validado con Jest+Supertest, MODP (20 clases) + Máquina de Estados en Lucidchart | `back/` levanta `/api/health` y pasa suite Jest; MODP Fase 1 listo; sigue `front/` + Landing Alquimia |
| **Sprint 0.5 — Modelo de Datos y Semilla** | DER normalizado (3FN), patrón Maestro–Detalle (`1..*`), cero atributos derivados, 4 cierres de consistencia | Modelos Sequelize de las **20 clases** del MODP (incluyendo `Empleado` y `Sesion`) + relaciones + script `seed.js` con tarifario real (`01-estudio-inicial.md`) | Base sincroniza limpio en Postgres y SQLite `:memory:` con tarifario real, roles, formas de pago, tipos de movimiento y estados |
| **Sprint 1 — Identidad, Catálogo y Clientes** | RBAC + JWT + `Sesion` vigente con derivación server-side de `Empleado`, validaciones `express-validator`, baja lógica | Módulos `auth` (`Empleado`/`Usuario`/`Rol`/`Sesion`), `servicios` (`CategoriaServicio`/`Servicio`/Adicionales/`Estadía tardía`), `clientes` | Empleada y Lorena operan según su `Rol` con `Sesion` trazada al `Empleado`; catálogo completo con adicionales y pago mensual |
| **Sprint 2 — Suscripciones y Pedidos** | Patrón Composición (`Plan` ◆→ `Detalle`), snapshot de suscripción en `DetalleSuscripcion`, máquina de estados (`RN-01`) | Módulos `suscripciones` (`PlanSuscripcion`/`SuscripcionCliente` 30d) y `pedidos` (`PedidoServicio`/`CambioEstadoPedido`/`EstadoPedido` + QR + `validarEstadia`) | Cargar pedido + adicionales + imprimir ticket en ≤ 3 pasos; escanear transita estados con `Empleado` responsable y aplica estadía ≥ 10d |
| **Sprint 3 — Caja Dual y Cobros Agrupados** | Transacciones ACID (`sequelize.transaction`), invariante contable efectivo vs. digital (`RN-04`, `RN-07`), responsable `Empleado` | Módulos `caja` (`TurnoCaja` con `empleadoApertura`/`empleadoCierre`, `MovimientoCaja`, `TipoMovimientoCaja`) y `cobros` (`Cobro` `0..1` individual/agrupado, `FormaPago`, vuelto, devoluciones `$0`) | Cero descuadres entre efectivo en sobre y pagos digitales; cobro agrupado mensual de pedidos completos funcional |
| **Sprint 4 — Tablero MIS y Piloto en Local** | Sistemas MIS/SIG sobre datos TPS, pruebas E2E e iteración operativa en mostrador con Lorena y empleadas | Módulo `reportes` + tablero móvil para Lorena + migración eventual de datos históricos + piloto en Pedro del Portal 1238 | Operación diaria en mostrador sin papel carbónico ni sobres manuales |
| **Fase 2 — Evolución** | Integración externa resiliente (WSAA/WSFEv1, cifrado AES-256-GCM), ruteo y voz | `facturacion` ARCA (rescatado de `back2`), `delivery`, `insumos`/sueldos/combos y audios WhatsApp/Alexa | Factura C/B/A bajo demanda con CAE sin frenar el mostrador |

---

## 6. Próximos Pasos Inmediatos

1. **Base Backend (`back/`):** esqueleto del Monolito Modular Express validado con Jest + Supertest en verde; modelos Sequelize pendientes para Sprint 0.5 alineados al MODP oficial (`DOM-01` — **20 clases**).
2. **Paso siguiente:** cerrar la base de `front/` (Next.js 16 + Tailwind v4), migrar `shared/ui/` desde `sistema_lavanderia/front`, y construir la **nueva Landing de Alquimia Lavandería** junto a `/login`.
3. **Luego (Sprint 0.5):** implementar en Sequelize las **20 clases** del MODP oficial (`v8495`, incorporando `Empleado` y `Sesion` y los cierres de consistencia) y el script `seed.js` con el tarifario vigente, roles, estados de pedido, formas de pago y tipos de movimiento de caja.

---

## 7. Historial de Cambios

| Fecha | Versión | Descripción | Autor |
| :---: | :---: | --- | --- |
| 2026-12-06 | 1.0 | Definición inicial de auditoría sobre `sistema_lavanderia`, arquitectura Monolito Modular Express y roadmap por Sprints. | Octavio Velo |
| 2026-12-08 | 1.1 | Alineación al MODP oficial de Fase 1 (`v8082`), flujo de capas en `back/` y estructura proyectada de `front/`. | Octavio Velo |
| 2026-12-08 | 1.2 | Corrección del desfasaje de 18 a **20 clases** del MODP oficial (incorporando `Empleado`, `Sesion`, derivación server-side de `empleadoId` y los 4 cierres de consistencia previos a Sprint 0.5), alineación al enfoque ágil (**Scrum Adaptado**) y nota de integración consolidada dentro de `02-plan-de-solucion.md` (`v1.3`). | Octavio Velo |
| 2026-12-09 | 1.3 | Separación documental limpia respecto de `02-plan-de-solucion.md` (`v1.4`), preservando aquí el detalle de migración, arquitectura técnica, módulos y roadmap incremental por Sprints, y actualizando la referencia al MODP (`v8495`). | Octavio Velo |
