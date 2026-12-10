# ALQUIMIA LAVANDERÍA — PLAN DE SOLUCIÓN

- **Organización:** Alquimia Lavandería (Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural, San Salvador de Jujuy)
- **Tipo de Proyecto:** Solución de Software de Negocio a Medida para una Organización Específica *(Sustitución de proceso manual · Single-Tenant — TPS / MIS)*
- **Destinatario / Uso:** Documentación oficial de planificación, ingeniería y validación operativa (Octavio Velo & Alquimia Lavandería)
- **Documento Base:** [01-estudio-inicial.md](./01-estudio-inicial.md) *(Estudio Inicial v0.8)*
- **Referencias Vinculadas:** [03-roadmap-y-arquitectura.md](./03-roadmap-y-arquitectura.md) *(v1.3 — Referencia técnica en repositorio)* · [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md) *(v1.0 — Especificación y Trazabilidad extendida)* · [MODP Oficial + Máquina de Estados (v8082 + 4 cierres)](https://lucid.app/lucidchart/7a022e2f-7168-4073-a27f-147052ab8850/edit)
- **Enfoque:** Solución de Negocio a Medida · Scrum Adaptado
- **Fecha:** 2026-12-09
- **Versión:** 1.4 *(Simplificación de Alcances Funcionales al estilo Seminario Integrador / teoría, incorporación del **Product Backlog Inicial del MVP Piloto** separado por Épicas con **Story Points**, descripciones y criterios de aceptación, e incorporación de lineamientos de auditoría técnica sobre `sistema_lavanderia`)*

---

## Ficha de la Solución

| Campo | Detalle |
| --- | --- |
| **Nombre del Software** | Alquimia Lavanderia |
| **Organización / Emplazamiento** | Alquimia Lavandería — Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural, San Salvador de Jujuy |
| **Naturaleza del SI** | Solución de Negocio a Medida (Single-Tenant): Sistema de Procesamiento de Transacciones (TPS) en mostrador/taller + Sistema de Información Administrativa (MIS/SIG) para dirección |
| **Documento Base** | Estudio Inicial `v0.8` |
| **Enfoque de Trabajo** | Solución de Negocio a Medida · Scrum Adaptado |
| **Foco Crítico ("Lo más pesado")** | 1) Motor contable dual en `TurnoCaja` (sobre digital), `FormaPago`, `TipoMovimientoCaja`, `SuscripcionCliente` de 30 días con snapshot y `Cobro` (`0..1`) individual o agrupado de pedidos completos sin descuadres. 2) Mostrador de fricción cero (≤ 3 pasos) con impresión térmica dual y transición de estados por escaneo QR rápido. |
| **Entrega por Fases** | **Fase 1 (MVP Piloto: 5 Épicas / 18 US / 78 SP + Corte 2 completo)** · **Fase 2 (Facturación Fiscal ARCA, Delivery, Insumos y Automatización por Voz)** |
| **Responsable** | Octavio Velo (`octavio.velo2022@gmail.com`) |
| **Versión** | `1.4` (2026-12-09) |

---

## 1. Propósito del documento

Definir de manera integral qué se construirá en **Alquimia Lavandería**, cuál es el **Objetivo del Sistema de Información / Solución**, dónde se concentra la complejidad real del negocio, qué funcionalidades corresponden a **Fase 1**, cuáles evolucionan a **Fase 2** y qué queda **fuera de alcance** (descartando el sobredimensionamiento SaaS del intento previo `sistema_lavanderia`).

Asimismo, consolida en un único documento rector los **Alcances de la Solución y Requerimientos Funcionales** redactados de forma clara para negocio y validación docente, los **Requerimientos No Funcionales (`RNF`) y Restricciones Normativas**, las **Reglas de Negocio (`RN-01`..`RN-09`)**, la **Metodología Scrum Adaptado y Equipo de Trabajo**, el **Product Backlog Inicial del MVP Piloto** (organizado por Épicas, Historias de Usuario, Story Points y criterios de aceptación como base evolutiva para el seguimiento iterativo), y la **Arquitectura Técnica, Guardrails de Auditoría, Estrategia de Migración y Roadmap Incremental** del sistema.

---

## 2. Nombre y Enfoque de la Solución

El sistema conserva el nombre del local —**Alquimia Lavanderia**— porque no es un producto genérico comercializable multi-empresa, sino una **Solución de Software de Negocio a Medida para una Organización Específica** (sustitución integral de procesos manuales en Pedro del Portal 1238, arquitectura **single-tenant**).

Del análisis crítico del intento previo (`sistema_lavanderia`: `sisteam antiguo`, `back2` y `front`) se adoptan tres decisiones rectoras:

1. **Cortar el lastre SaaS:** Se elimina toda la infraestructura multi-tenant (`SuperAdmin`, `SolicitudNegocio`, esquemas `tenant_{id}`, planes de suscripción SaaS para otras lavanderías, branding configurable y burocracia de registro público). *(Las suscripciones mensuales de los clientes finales de Alquimia sí se diseñan en Fase 1).*
2. **Invertir el peso del sistema hacia el dolor real:** El mayor esfuerzo de ingeniería se concentra en la **exactitud contable de caja/cuentas** y en una **operación de mostrador tan rápida como el papel**, diseñada para que una empleada sin experiencia tecnológica pueda usarla sin miedo ni errores.
3. **Separar en dos fases reales:** Poner en producción operativa el local lo antes posible con **Fase 1** (comenzando por el **MVP Piloto** para reemplazar el talonario carbónico y los sobres físicos, seguido por el **Corte 2** de suscripciones y automatizaciones), e incorporar integraciones fiscales/externas en **Fase 2**.

---

## 3. Objetivo del Sistema de Información / Solución

**Objetivo del Sistema de Información:** Procesar y brindar información sobre la gestión integral de pedidos de lavado, secado y planchado (incluidas entregas habituales en valija), su seguimiento operativo mediante escaneo rápido, la cobranza individual o agrupada de pedidos impagos, la administración de suscripciones mensuales de clientes con cupo por servicio, los movimientos de caja por turno y los egresos del local; generando comprobantes térmicos (y fiscales en Fase 2), alertas de retiro e información gerencial consolidada, con el fin de dar soporte ágil a las tareas diarias del personal de Alquimia Lavandería, ordenar el flujo operativo, eliminar descuadres de caja y reducir la carga mental y la incertidumbre en la toma de decisiones de la administración.

---

## 4. Alcances de la Solución / Requerimientos Funcionales

### 4.1 Fase 1 — Alcance Funcional (Solución Integral para el Local)

Objetivo de la fase: reemplazar el talonario carbónico, las cuentas manuales y los sobres de papel, resolviendo desde el primer despliegue la toma ágil de pedidos con código QR, el control de caja por turno sin descuadres, el seguimiento de estados y plazos de retiro, las suscripciones mensuales y la cobranza agrupada de clientes habilitados.

- **Administrar acceso, personal y clientes:**
  - Iniciar y cerrar sesión validando el rol del usuario (`Administradora` o `Empleada`).
  - Administrar el personal del local, sus usuarios, roles de acceso y contraseñas.
  - Registrar, modificar, consultar y dar de baja lógica a clientes (particulares, entregas con valija diaria y comercios).
  - Habilitar o revocar la autorización de pago mensual diferido para clientes autorizados.

- **Administrar catálogo de servicios, adicionales y planes:**
  - Administrar categorías y servicios del local (lavado por canasto, lavado o secado solo, acolchados, frazadas, alfombras, cortinas, planchado, zapatillas, almohadas, ítems a cotizar y servicio de restaurantes).
  - Actualizar tarifas vigentes preservando automáticamente los precios históricos en pedidos ya emitidos.
  - Parametrizar tratamientos adicionales (*Desmanchado*, *Quitar olor / Desodorizado*, *Urgencia*) con cantidad ajustable y el servicio de *Estadía tardía*.
  - Administrar planes de suscripción mensual de 30 días corridos con los servicios y cupos incluidos.

- **Gestionar pedidos, escaneo QR e impresión térmica:**
  - Registrar pedidos en mostrador (incluyendo valijas diarias cargadas ítem por ítem y aplicación automática de cupos vigentes de suscripción).
  - Emitir e imprimir comprobante térmico dual (ticket para el cliente y etiqueta con código QR para la bolsa) y permitir su reimpresión.
  - Consultar pedidos por código QR, número de pedido, cliente, estado operativo o estado de pago.
  - Actualizar el estado operativo por escaneo QR o toque directo (`Recibido / En local` → `Listo para retirar` → `Entregado`), generando enlace de aviso directo por WhatsApp y validando el cobro completo o habilitación mensual al entregar.
  - Registrar anulaciones o garantía de calidad sin costo (`$0`) con devolución en efectivo o restitución de cupo.
  - Controlar diariamente plazos de retiro de prendas listas (aplicando recargo por estadía tardía a los 10 días y habilitando el cierre para donación a los 30 días).

- **Gestionar suscripciones, cobros y caja por turno:**
  - Abrir y cerrar turnos de caja con arqueo guiado ("Sobre Digital") diferenciando efectivo físico de medios digitales.
  - Registrar cobros completos de pedidos (al recibir o al retirar) discriminando efectivo (con cálculo automático de vuelto) de medios digitales (Transferencia, QR y Posnet Mercado Pago).
  - Registrar la contratación o renovación de suscripciones mensuales de 30 días pagadas en el acto y consultar sus cupos disponibles.
  - Registrar cobros agrupados mensuales de pedidos impagos para clientes habilitados.
  - Registrar egresos operativos, retiros e ingresos manuales de efectivo en caja trazados a la empleada responsable del turno.

- **Brindar información de gestión y seguimiento administrativo:**
  - Consultar un tablero en tiempo real (en PC y celular) con el estado de la caja actual, ingresos efectivos versus digitales, gastos del día, pedidos en el local o listos y alertas activas.
  - Consultar el historial de ingresos y egresos por responsable y los cierres de turno anteriores ("Sobres Digitales").
  - Emitir reportes por período de ventas por servicio y categoría, arqueos de caja, clientes con deuda pendiente y pedidos con estadía vencida.

### 4.2 Fase 2 — Alcance Futuro

Una vez estabilizada la operación diaria de Fase 1 en el local sin papel, se incorporarán progresivamente las siguientes capacidades:

- **Facturación electrónica ARCA (ex-AFIP):** configurar credenciales fiscales de Alquimia Lavandería, emitir bajo demanda comprobantes electrónicos (Factura C / B / A con CAE y QR oficial de ARCA) al cobrar pedidos o liquidaciones mensuales, y gestionar notas de crédito o contingencia sin frenar el mostrador.
- **Gestión de delivery y repartidor tercerizado:** registrar solicitudes de retiro y entrega a domicilio, ofrecer una vista móvil con ruta sugerida para combinar viajes, y controlar vueltos en efectivo y liquidación de comisiones.
- **Asistencia por voz y audios de WhatsApp:** permitir a las empleadas consultar estados de pedidos y registrar gastos o novedades mediante mensajes o audios cortos por WhatsApp y comandos de voz en el local.
- **Insumos, sueldos y combos promocionales:** registrar compras de insumos y pagos a proveedores con impacto en egresos, liquidar sueldos y horarios del personal y configurar combos promocionales en el catálogo.

### 4.3 Fuera de Alcance (Excluido del Sistema)

Para proteger la simplicidad y la mantenibilidad de **Alquimia Lavanderia**, quedan explícitamente **fuera de alcance**:

- Arquitectura multi-empresa (SaaS multi-tenant para otras lavanderías, superadministración, onboarding público o personalización de marca por tenant) *(las suscripciones mensuales de clientes finales de Alquimia Lavandería sí están incluidas en Fase 1)*.
- Portal web público de auto-seguimiento para clientes externos (en Fase 1 el aviso al cliente es directo por WhatsApp).
- Reloj fichador biométrico o control horario automático de entrada y salida (RRHH).
- Verificaciones complejas de acceso público (Google reCAPTCHA, confirmación obligatoria por código de 6 dígitos por SMTP o Google OAuth obligatorio).
- Pasarela de pagos online embebida dentro de la aplicación con webhooks (los cobros digitales se realizan presencialmente o por canales externos mediante Posnet de Mercado Pago, QR o transferencia, y se registran en el sistema).

*Nota de Trazabilidad: La desagregación extendida de ingeniería en códigos de requerimiento (`RFG` / `RFD`), Casos de Uso (`CU-01..CU-33`) y su trazabilidad bidireccional hacia las clases del modelo de dominio (`MODP`) se conserva en el documento local de ingeniería [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md), evitando recargar este Plan de Solución.*

---

## 5. Requerimientos No Funcionales (`RNF`) y Restricciones Normativas

Tabla objetiva y verificable alineada con [04-especificacion-requerimientos-trazabilidad.md](./04-especificacion-requerimientos-trazabilidad.md) bajo estándares **ISO/IEC 25010 / 25012** y clasificación de **Sommerville** (*Producto / Organización / Externos*):

| ID | Nombre | Clasificación (ISO 25010 / Sommerville) | Descripción Objetiva y Verificable | Justificación (Impacto en Diseño / Arquitectura) |
| :--- | :--- | :--- | :--- | :--- |
| **RNF-01** | **Web App Responsive (PC + Móvil)** | Portabilidad *(Adaptabilidad)* · Producto | Interfaz web usable sin desplazamiento horizontal desde resolución de mostrador (`1366×768` / `1920×1080`) hasta móvil (`360×640`) en Chrome/Edge/Android actualizados. | Exige arquitectura web Next.js + Tailwind responsive con diseño *mobile-first* para el tablero de Lorena y operación desde PC en mostrador. |
| **RNF-02** | **Operación Mostrador "Fricción Cero"** | Usabilidad *(Operabilidad / Protección errores)* · Producto | Cargar un pedido estándar (seleccionar/crear cliente, añadir servicios/adicionales e imprimir ticket) debe completarse en **≤ 3 pasos de pantalla**, sin cálculos manuales del operador y con bloqueo automático de entrega impaga salvo habilitación mensual. | Condiciona el diseño UI/UX de mostrador (botones grandes, alto contraste, cálculo reactivo en pantalla, confirmación explícita antes de anular/cerrar caja). |
| **RNF-03** | **Eficiencia de Respuesta y Escaneo** | Eficiencia de Desempeño *(Comportamiento temporal)* · Producto | El **95% (`p95`)** de las lecturas/transiciones por escaneo de `codigoQR` y altas de `PedidoServicio`/`Cobro` en red local debe completarse en **≤ 1 segundo**, soportando al menos 5 operadores concurrentes sin bloqueo. | Requiere consultas indexadas por `codigoQR`, `numeroPedido` y estado actual, cálculo de totales directo sobre entidades cargadas y transacciones BD cortas. |
| **RNF-04** | **Impresión Térmica Estandarizada** | Compatibilidad *(Interoperabilidad Hardware)* · Producto | Los comprobantes de pedido, talones/etiquetas con `codigoQR` y resúmenes de turno deben maquetarse para ancho térmico estándar (`58 mm` / `80 mm`) manteniendo legible el código QR sin recorte. | Requiere plantillas CSS de impresión `@media print` / generador de ticket dedicado desacoplado de las vistas de administración. |
| **RNF-05** | **Integridad Contable Dual (Efectivo vs. Digital)** | Fiabilidad *(Madurez)* + ISO 25012 Calidad de Datos · Producto | El 100% de los `MovimientoCaja` registrados en `TurnoCaja` deben corresponder a efectivo físico (`FormaPago.impactaCajaFisica() == true` o movimientos manuales); pagos por QR/Transferencia/Posnet, consumos de suscripción y entregas con pago mensual no deben alterar el saldo físico esperado hasta su cobro en efectivo. | Exige encapsular el arqueo y cálculo en métodos de dominio (`TurnoCaja`, `Cobro`, `PedidoServicio`) dentro de transacciones ACID Sequelize (`commit`/`rollback`). |
| **RNF-06** | **Seguridad de Acceso, Sesiones y Credenciales** | Seguridad *(Autenticidad / Confidencialidad / Responsabilidad)* · Producto | Toda operación de mostrador/administración requiere `Sesion` vigente; las contraseñas se almacenan irreversiblemente con `bcrypt` (factor ≥ 10), la autorización aplica control estricto por `Rol` (`ADMIN`, `EMPLEADA`), y el `Empleado` responsable se deriva estrictamente desde la `Sesion` autenticada en servidor (prohibido aceptar o confiar en `empleadoId` enviado en `req.body` para prevenir suplantación/IDOR). | Obliga a validar vigencia de `Sesion` en BD y resolver el `Empleado` activo por `usuarioId` dentro de `auth.middleware` + `role.middleware` (inyectando `empleadoId` y `rol` verificados en `req`) antes de ejecutar controladores/servicios. |
| **RNF-07** | **Tolerancia a Fallos y Degradación Segura** | Fiabilidad *(Tolerancia a fallos / Recuperación)* · Organización | La recepción, cobranza y cierre de caja en mostrador debe continuar operando al **100%** aun cuando fallen servicios externos no bloqueantes (WhatsApp, conexión al WS de ARCA en Fase 2 o errores temporales de impresora). | Requiere desacoplar integraciones externas mediante adaptadores con manejo de contingencia sin bloquear el flujo principal transaccional. |
| **RNF-08** | **Arquitectura Monolito Modular y Testabilidad** | Mantenibilidad *(Modularidad / Capacidad de ser probado)* · Organización | El backend debe estructurarse en módulos por subdominio de negocio sin dependencias circulares (`auth`, `clientes`, `servicios`, `suscripciones`, `pedidos`, `cobros`, `caja`, `reportes`) con suite automatizada ejecutable offline en memoria (SQLite `:memory:`) cubriendo reglas críticas. | Fundamenta la separación en capas (`Routes → Validators → Controllers → Services → Models`) y configuración dual PostgreSQL (Neon) + SQLite en tests. |
| **RNF-09** | **Control Automático Diario de Estadías (10/30 días)** | Fiabilidad / Compatibilidad temporal · Organización | La evaluación de estadías vencidas debe ejecutarse de forma idempotente al menos 1 vez cada 24 h sin duplicar el renglón `Estadía tardía` sobre un mismo pedido. | Requiere una tarea programada diaria desacoplada que invoque `PedidoServicio.validarEstadia()` verificando existencia previa del servicio de penalidad. |
| **RNF-10** | **Normativa Fiscal ARCA y Resguardo Criptográfico *(Fase 2)*** | Externos *(Legal/Regulatorio)* + Seguridad · Externos | Emisión electrónica conforme a **WSAA** (PKCS#7, caché TA 12 h), **WSFEv1** y **RG 5616/2024** (`CondicionIVAReceptorId`, Factura C sin array IVA, QR oficial ARCA), con claves `.key` cifradas en reposo mediante **AES-256-GCM**. | Impone aislar un futuro módulo `facturacion` ligado únicamente a `Cobro` (sin acoplar pedidos en Fase 1) y prever bóveda cifrada de credenciales fiscales. |

### 5.1 Restricciones Normativas, Regulatorias y Marco Legal

| Marco Normativo / Política | Alcance en Alquimia Lavandería | Aplicación Concreta en el Sistema |
| :--- | :--- | :--- |
| **Ley N° 25.326 — Protección de Datos Personales (Argentina)** | Tratamiento responsable de datos identificatorios de clientes (`nombre`, `apellido`, `telefono`, `email`, `direccion`, `dniOCuit`) y de personal (`Empleado` / `Usuario`). | Contraseñas almacenadas únicamente con hash irreversible (`bcrypt`, factor ≥ 10); bajas lógicas (`fechaBaja` / `activo = false`) sin borrado físico que rompa integridad contable histórica; acceso autenticado mediante `Sesion` y `Rol`; y derivación server-side de `empleadoId` desde `Sesion` para prevenir suplantación o acceso indebido (IDOR). |
| **Ley N° 24.240 — Defensa del Consumidor (Argentina)** | Transparencia de precios en mostrador y comprobantes, más cumplimiento efectivo de la garantía de calidad del servicio. | Desglose claro en pantalla y en el ticket térmico de servicios base, cantidades, adicionales parametrizados y eventuales recargos; aplicación trazable de garantía de calidad (`$0` / devolución en efectivo o restitución de cupo según `RN-03`) cuando una prenda no pudo ser lavada o desmanchada. |
| **Política Interna de Depósito, Estadía y Retiro del Local** | Regla comercial exhibida en el local sobre plazos de permanencia de prendas listas para retirar. | Al cumplirse **10 días corridos** en estado `Listo para retirar`, `validarEstadia()` incorpora el renglón `Estadía tardía` (equivalente a un lavado); al cumplirse **30 días corridos**, habilita el cierre por **donación** (`Anulado / Devuelto`), respaldado por la leyenda declarada en cartel del mostrador y en el comprobante impreso. |
| **Normativa Fiscal ARCA (ex-AFIP) — RG 5616/2024, WSAA y WSFEv1 *(Fase 2)*** | Emisión opcional y bajo demanda de comprobantes fiscales electrónicos válidos en Argentina. | Integración en Fase 2 con Web Services **WSAA** (firma PKCS#7 y caché de Ticket de Acceso de 12 h) y **WSFEv1**, declarando `CondicionIVAReceptorId` (**RG 5616/2024**), omitiendo el array de IVA en Factura C (`CbteTipo 11`), imprimiendo **CAE** y **QR oficial de ARCA**, y resguardando certificados/llaves privadas `.key` cifradas en reposo mediante **AES-256-GCM**. |

---

## 6. Reglas de Negocio (`RN-01`..`RN-09`)

| ID | Regla de Negocio | Aplicación en el Sistema |
| :--- | :--- | :--- |
| **RN-01** | **Estados Mínimos por Acción, Trazabilidad Operativa y Ortogonalidad Financiera** | Un `PedidoServicio` transita según su Máquina de Estados UML por `Recibido / En local` → `Listo para retirar` → `Entregado` (o excepción `Anulado / Devuelto`), dejando trazabilidad en `CambioEstadoPedido` → `EstadoPedido` vinculada al `Empleado` responsable derivado desde la `Sesion` activa de `Usuario` (validando `Rol` en servidor). El `Cobro (0..1)` es ortogonal al ciclo operativo, exigiendo al entregar que `calcularSaldoPendiente() == 0` o `cliente.habilitadoPagoMensual == true`. |
| **RN-02** | **Plazo de Retiro de 10 y 30 Días (`Estadía tardía`)** | Desde que el pedido pasa a `Listo para retirar`, `validarEstadia()` controla el plazo: a los **10 días** agrega un `DetallePedido` del servicio específico **Estadía tardía** (categoría dedicada) sumando el equivalente a 1 lavado en `calcularTotalACobrar()`, y a los **30 días** habilita marcarlo elegible para donación / cierre (`Anulado / Devuelto`). |
| **RN-03** | **Garantía de Calidad (Sin Cobro / Devolución)** | Si una prenda no pudo ser lavada o desmanchada, no se cobra nada (`$0` mediante `registrarImposibilidadLavado()` o `registrarAnulacion()` incluyendo adicionales asociados); si ya estaba pago se registra un egreso de devolución en `MovimientoCaja` trazado al `Empleado` de la `Sesion`, y si consumió cupo de `DetalleSuscripcion` se restituye el cupo. |
| **RN-04** | **Separación Estricta Efectivo vs. Medios Digitales y Responsabilidad de Turno** | `TurnoCaja` registra `empleadoApertura` (`1` `Empleado`) y `empleadoCierre` (`0..1` `Empleado`) autenticados mediante `Usuario`/`Sesion`/`Rol`, y valida exclusivamente el efectivo físico (`efectivoInicial` + `MovimientoCaja` de ingresos/egresos/devoluciones en efectivo vinculados `0..1` a `Cobro` cuando `FormaPago.impactaCajaFisica()` es `true` y trazados al `Empleado` operador); Transferencias, QR y Posnet se totalizan en paralelo desde `Cobro` (`calcularTotalesDigitales()`). |
| **RN-05** | **Valijas Diarias por Contenido y Servicios Reales** | La entrega de una valija diaria no define un tipo de cliente ni una tarifa fija por equivalencia: se carga como `PedidoServicio` estándar según las prendas que contenga y los servicios elegidos ese día, aplicándose el esquema de cobro del cliente. |
| **RN-06** | **Suscripciones de 30 Días con Snapshot Multi-Servicio y Vencimiento** | Toda `SuscripcionCliente` se habilita al cobrarse en el acto (`Cobro [1]`), congela `duracionDias` (30 días corridos), `montoTotal` y sus `DetalleSuscripcion` (`1..*` con `servicio` y `cantidadIncluida`). El cupo disponible (`calcularCantidadDisponible()`) se calcula dinámicamente en `DetalleSuscripcion` (`cantidadIncluida − cantidadUsada`), los lavados sobrantes **vencen** al terminar el ciclo y cualquier servicio/adicional fuera del plan se cobra en el pedido. |
| **RN-07** | **Cobro `0..1` por Pedido y Cobro Agrupado Mensual (Sin Pagos Parciales)** | Los clientes habilitados (`habilitadoPagoMensual = true`) pueden retirar pedidos con saldo pendiente (`cobro == null`). Su deuda se consulta y calcula dinámicamente sobre `PedidoServicio` no anulados sin `Cobro`, y un único `Cobro` (trazado al `Empleado` responsable) puede saldar `1..N` pedidos completos (`PedidoServicio -> Cobro [0..1]`), sin requerir `CuentaMensual` ni `DetalleCobro` en Fase 1. |
| **RN-08** | **Adicionales en Catálogo `CategoriaServicio -> Servicio` con Cantidad Ajustable** | Los adicionales (*Desmanchado*, *Quitar olor*, *Urgencia*) se modelan como `Servicio` dentro de una categoría específica de adicionales y se incorporan como `DetallePedido`, permitiendo **modificar la `cantidad`** para escalar el cobro por prenda o intensidad necesaria (además de precio editable en ítems a cotizar). |
| **RN-09** | **Facturación Fiscal y Extensiones de Fase 2** | Facturación electrónica ARCA (`Cobro`), logística Delivery (`PedidoServicio`) y Portal/Notificaciones (`Cliente 0..1 -> Usuario`) quedan proyectadas sobre el núcleo de Fase 1 sin bloquear ni complicar la operación diaria del mostrador. |

---

## 7. Metodología Adoptada y Equipo de Trabajo

### 7.1 Metodología de Trabajo (Scrum Adaptado)

El desarrollo se organiza bajo **Scrum Adaptado** a una solución a medida ejecutada por un único desarrollador en vínculo directo con el comercio:

- **Iteraciones cortas semanales (Sprints):** cada Sprint (o mini-iteración del MVP) entrega un incremento funcional concreto y verificable de extremo a extremo (backend + interfaz), priorizando poner en producción operativa el mostrador y la caja en el menor tiempo posible.
- **Product Backlog en Épicas e Historias de Usuario y Story Map:** las capacidades definidas en la **Sección 4** se descomponen en el **Product Backlog Inicial** documentado en la **Sección 8** (organizado por **Épicas e Historias de Usuario** con estimación en **Story Points**), ordenado visualmente mediante un **Story Map** que sigue el flujo real del negocio (Recepción → Taller/Escaneo → Cobro/Caja → Control MIS).
- **Criterio de Terminado (Definition of Done — DoD):** un incremento se considera terminado solo cuando cumple las reglas de negocio (`RN-01`..`RN-09`), validaciones *Fail-Fast*, pruebas automatizadas en verde (`Jest + Supertest` sobre SQLite `:memory:`), los **Criterios de Aceptación (UAT)** de cada Historia de Usuario y la verificación funcional en pantalla.
- **Validación directa en mostrador:** al cierre de cada incremento se valida en persona en el local (Pedro del Portal 1238) junto a **Lorena** y las **empleadas**, comprobando legibilidad de tickets, fluidez en ≤ 3 pasos y curva de adopción para personal habituado al papel.
- **Gestión operativa en Seguimiento del Proyecto:** el detalle operativo ágil —*Working Agreement*, duración y eventos de Sprint, capacidad horaria, evolución iterativa del **Product Backlog** desde la línea base de la **Sección 8**, **Story Map**, Sprint Backlogs, resultados y retrospectivas— se gestionará en el documento **Seguimiento del Proyecto**.

### 7.2 Equipo de Trabajo y Contraparte Operativa

| Integrante / Actor | Rol en el Proyecto | Responsabilidades Principales |
| :--- | :--- | :--- |
| **Octavio Velo** (`octavio.velo2022@gmail.com`) | **Product Engineering & Desarrollo FullStack** *(Único desarrollador)* | Relevamiento, especificación funcional y modelo de dominio, arquitectura Backend (`Express` / `Sequelize` / `PostgreSQL`), desarrollo Frontend (`Next.js`), infraestructura de despliegue, integración térmica/QR y aseguramiento de calidad (`Jest + Supertest` y pruebas E2E). |
| **Lorena** *(Dueña / Administradora de Alquimia Lavandería)* | **Contraparte de Negocio / Validación Administrativa** | Definición de prioridades del negocio, validación de tarifas, suscripciones, habilitaciones mensuales, control de arqueos en sobre digital y aprobación de reportes MIS en móvil y PC. |
| **Empleadas de Mostrador y Taller** *(2 operadoras en turnos rotativos)* | **Usuarias Finales / Validación Operativa** | Validación práctica en mostrador de la carga en ≤ 3 pasos, escaneo QR, impresión térmica, registro de gastos y cierre de turno sin fricción tecnológica. |

---

## 8. Product Backlog Inicial (MVP Piloto por Épicas y Story Points)

### 8.1 Carácter Inicial, Evolutivo y Escala de Estimación (Fibonacci)

**Nota de carácter inicial y evolutivo:** Este **Product Backlog es inicial** y define el recorte del **MVP Piloto** necesario para validar en operación real junto a **Lorena** y las **empleadas** el núcleo del negocio: toma de pedidos con QR e impresión térmica, escaneo y cambio de estado con aviso por WhatsApp, caja por turno ("Sobre Digital") y seguimiento en tiempo real de ingresos y gastos. No agota el sistema completo: a medida que avance el desarrollo y la validación en el local, se irán agregando nuevas Historias de Usuario dentro de cada Épica y habilitando las Épicas planificadas para el **Corte 2 (Fase 1 completa)** y la **Fase 2**, registrando cada ajuste en el documento **Seguimiento del Proyecto**.

Para dimensionar la complejidad técnica y el esfuerzo relativo de cada Historia de Usuario (backend + frontend + pruebas), se adopta la **escala de Story Points de Fibonacci (`1, 2, 3, 5, 8`)**:

| Story Points | Complejidad / Esfuerzo Relativo | Referencia Típica en Alquimia Lavandería |
| :---: | :--- | :--- |
| **1 SP** | Trivial / ajuste menor | Ajuste visual puntual, texto legal o regla simple sin lógica transaccional ni nuevas rutas. |
| **2 SP** | Bajo / flujo auxiliar acotado | Reimpresión de comprobante existente con contingencia ante falla de impresora (`US-07`). |
| **3 SP** | Estándar / CRUD o consulta indexada | Alta/edición/consulta de catálogo o clientes, apertura de caja, registro de movimiento o historial (`US-03`, `US-04`, `US-08`, `US-12`, `US-14`, `US-18`). |
| **5 SP** | Medio-Alto / flujo transaccional o integrador | Autenticación con `Sesion` + resolución server-side (`US-02`), esquema + semilla completa (`US-01`), impresión térmica dual (`US-06`), transiciones con WhatsApp/cobro/anulación ACID (`US-09`, `US-10`, `US-11`, `US-13`, `US-15`), o tablero/reporte analítico (`US-16`, `US-17`). |
| **8 SP** | Alto / núcleo operativo multipaso | Flujo *core* de mostrador en ≤ 3 pasos con cálculo en servidor, catálogo + *A cotizar* + adicionales con cantidad editable (`US-05`). *(Historias > 8 SP se dividen antes de planificar).* |

### 8.2 Resumen del Product Backlog por Épicas (MVP Piloto y Backlog Abierto)

| Épica | Alcance en el MVP Piloto (`US`) | Subtotal MVP | Futuras US Previstas en esta Épica *(Backlog Evolutivo)* |
| :--- | :--- | :---: | :--- |
| **Épica 1 — Soporte Mínimo Indispensable: Esquema, Acceso, Tarifario y Cliente Rápido** | `US-01`, `US-02`, `US-03`, `US-04` (`4 US`) | **16 SP** | ABMC completo de empleadas/roles, cambio de contraseña en perfil, baja lógica de clientes y ABM de planes de suscripción. |
| **Épica 2 — Toma de Pedidos "Fricción Cero" e Impresión Térmica Dual con QR** | `US-05`, `US-06`, `US-07` (`3 US`) | **15 SP** | Descuento automático de cupos de `SuscripcionCliente` vigente al cargar pedido. |
| **Épica 3 — Escaneo QR, Cambio de Estado, Aviso WhatsApp y Anulación/Garantía `$0`** | `US-08`, `US-09`, `US-10`, `US-11` (`4 US`) | **18 SP** | Job diario automático `validarEstadia()` (10/30 días), entrega con saldo pendiente para clientes habilitados mensuales y restitución automática de cupos de suscripción. |
| **Épica 4 — Caja por Turno, Cobros Duales y "Sobre Digital"** | `US-12`, `US-13`, `US-14`, `US-15` (`4 US`) | **16 SP** | Cobro en el acto de suscripciones de 30 días y cobro agrupado mensual de `1..N` pedidos pendientes. |
| **Épica 5 — Tablero y Seguimiento de Ingresos y Gastos para Lorena** | `US-16`, `US-17`, `US-18` (`3 US`) | **13 SP** | Alertas automáticas +10/+30 días y vencimiento de suscripciones, reportes avanzados por servicio/categoría y detalle de deudas mensuales. |
| **TOTAL MVP PILOTO** | **`18 Historias de Usuario` (`US-01` a `US-18`)** | **78 SP** | Base evolutiva validada en mostrador antes de habilitar Corte 2 y Fase 2. |

**Épicas Futuras Planificadas (Backlog Abierto — Corte 2 y Fase 2):**

- **Épica 6 (Corte 2 — Fase 1) — Suscripciones de 30 Días y Cobro Mensual Agrupado:** contratación/renovación de planes con snapshot pagados en el acto, descuento y restitución de cupos en pedidos y liquidación mensual de `1..N` pedidos completos para clientes habilitados.
- **Épica 7 (Corte 2 — Fase 1) — Control Automático de Estadías, Administración Completa y Reportes MIS Avanzados:** tarea diaria idempotente `validarEstadia()` (recargo a 10 días / elegible donación a 30 días), ABMC completo de personal/clientes/catálogo y reportes gerenciales por servicio, categoría y deudas.
- **Épica 8 (Fase 2 — Evolución) — Facturación ARCA, Delivery y Asistencia por Voz/Insumos:** emisión fiscal electrónica bajo demanda (WSAA/WSFEv1 + RG 5616/2024), vista móvil para repartidor con ruta sugerida y comisiones, registro/consulta por audios de WhatsApp/voz y gestión de insumos, sueldos y combos.

### 8.3 Detalle de Historias de Usuario del MVP Piloto (`US-01` a `US-18`)

#### Épica 1 — Soporte Mínimo Indispensable: Esquema, Acceso, Tarifario y Cliente Rápido (`16 SP`)

- **US-01 — Esquema de 20 Clases y Semilla Real del Cartel de Precios** · `5 SP` · Prioridad: Alta · Iteración: 1
  - **Descripción:** Como administradora y desarrollador del sistema, quiero contar con las 20 entidades del modelo de dominio implementadas en base de datos relacional y precargadas con catálogos base y el tarifario real exhibido en el local, para iniciar la operación desde el primer día con datos fidedignos sin carga manual.
  - **Criterios de Aceptación (UAT):**
    - Se sincronizan las 20 clases del MODP en PostgreSQL (Neon) y SQLite `:memory:` con integridad referencial explícita (`constraints: true`) y sin atributos derivados persistidos.
    - La semilla (`seed.js`) carga roles (`ADMIN`, `EMPLEADA`), los 4 estados de pedido (`Recibido / En local`, `Listo para retirar`, `Entregado`, `Anulado / Devuelto`), las 4 formas de pago (`Efectivo` con impacto en caja física; `Transferencia`, `QR` y `Posnet Mercado Pago` sin impacto físico) y los 5 tipos de movimiento de caja.
    - Queda precargado el tarifario real vigente de Alquimia Lavandería: Lavado (`Canasto lleno` `$9.000`, `Lavado solo` `$5.000`, `Secado solo`, `Almohadas` `$5.000`, `Zapatillas` `$9.000`, `Camperas de pluma` y `Bolsas de dormir` *A cotizar*), Acolchados/Frazadas/Livianas (`1 Plaza y 1/2` `$16.000` / `$15.000` / `$14.000`, `2 Plazas y 1/2` `$18.000` / `$17.000` / `$16.000`, `King` y `Super King` `$20.000` / `$18.000` / `$16.000`, `Pluma` `$22.000`), Alfombras (`CH` `$10.000`, `M` `$15.000`, `Grande/Estándar` `$20.000`), Cortinas 2x2 (`$14.000`), Planchado (`Camisas` `$1.200`, `Pantalones` `$1.000`, `Remeras` `$800`, `Buzos` `$1.000`, `Sábanas 1P/2P/King` `$2.500` / `$3.500` / `$3.800`), categoría dedicada de Adicionales (*Desmanchado*, *Quitar olor*, *Urgencia*) y categoría de Penalidades (*Estadía tardía*).
    - Ejecutar la semilla dos veces consecutivas resulta idempotente y todas las pruebas de esquema/semilla pasan en Jest.

- **US-02 — Inicio y Cierre de Sesión con Resolución Segura de Empleada en Servidor** · `5 SP` · Prioridad: Alta · Iteración: 1
  - **Descripción:** Como empleada o administradora (Lorena), quiero iniciar y cerrar sesión con mi usuario y contraseña de forma ágil desde `/login`, para acceder a las vistas habilitadas para mi rol y asegurar que toda operación quede trazada automáticamente a mi identidad desde el servidor.
  - **Criterios de Aceptación (UAT):**
    - Con credenciales válidas, el backend verifica el hash `bcrypt`, crea una `Sesion` vigente asociada al `Usuario` y emite un JWT; ante usuario inexistente, inactivo o clave errónea responde `401`/`403` con mensaje claro.
    - En toda ruta autenticada, el middleware valida vigencia de `Sesion` en BD y resuelve `Empleado` y `Rol` (`ADMIN` o `EMPLEADA`) estrictamente en servidor, descartando cualquier `empleadoId` enviado en el payload cliente.
    - La interfaz habilita `/mostrador` para `EMPLEADA` y acceso integral (`/admin` + `/mostrador`) para `ADMIN`, bloqueando con `403` cualquier llamada administrativa desde una sesión de empleada.
    - Al cerrar sesión se registra `fechaHoraFin` en `Sesion`, impidiendo seguir operando con ese token.

- **US-03 — Consulta y Ajuste Rápido de Tarifas del Catálogo por Lorena** · `3 SP` · Prioridad: Alta · Iteración: 1
  - **Descripción:** Como administradora (Lorena), quiero consultar el catálogo por categoría y actualizar precios o disponibilidad de servicios y adicionales desde PC o celular, para reflejar actualizaciones tarifarias de inmediato sin alterar los valores históricos de pedidos ya emitidos.
  - **Criterios de Aceptación (UAT):**
    - Lorena (`ADMIN`) consulta el catálogo completo filtrado por categoría y modifica precio o estado activo de cualquier servicio o adicional; una `EMPLEADA` solo puede consultar (`403` ante edición).
    - El nuevo precio se aplica a pedidos nuevos creados desde ese momento, mientras los pedidos ya registrados mantienen congelado su `precioUnitario` original en `DetallePedido`.
    - Se rechazan importes negativos o nombres vacíos (`400 Bad Request`).

- **US-04 — Búsqueda y Registro Rápido de Cliente Inline y Edición Básica** · `3 SP` · Prioridad: Alta · Iteración: 1
  - **Descripción:** Como empleada de mostrador o administradora, quiero buscar clientes al instante por nombre, teléfono o DNI/CUIT y registrar o corregir un cliente nuevo en el momento sin abandonar la carga del pedido, para atender sin demoras en mostrador ni duplicar registros.
  - **Criterios de Aceptación (UAT):**
    - La búsqueda incremental responde en `≤ 1 s` por coincidencia parcial de nombre, apellido, teléfono o DNI/CUIT.
    - Si el cliente no existe, se abre el `ResponsiveSheet` compartido para alta rápida *inline* con los campos mínimos (nombre, apellido, teléfono para WhatsApp y tipo Particular/Comercio) y lo deja preseleccionado al guardar.
    - Permite actualizar teléfono o datos de contacto básicos rechazando duplicados únicos (`409 Conflict`).

#### Épica 2 — Toma de Pedidos "Fricción Cero" e Impresión Térmica Dual con QR (`15 SP`)

- **US-05 — Carga Guiada de Pedido en Mostrador (≤ 3 Pasos) con Cálculo Automático** · `8 SP` · Prioridad: Alta · Iteración: 2
  - **Descripción:** Como empleada de mostrador, quiero cargar un pedido estándar (o los ítems de una valija diaria) en un máximo de 3 pasos seleccionando cliente, tocando botones grandes de servicios y adicionales con cantidad ajustable, para evitar cálculos manuales y eliminar errores del talonario carbónico.
  - **Criterios de Aceptación (UAT):**
    - El flujo en `/mostrador` se completa en **≤ 3 pasos**: (1) seleccionar o crear cliente, (2) agregar servicios del catálogo, ítems *A cotizar* (con precio unitario editable en el renglón) o adicionales (*Desmanchado*, *Quitar olor*, *Urgencia*) con cantidad modificable, y (3) confirmar fecha estimada de retiro, observaciones y emisión (permitiendo cobrar en el acto o dejar pendiente).
    - Las valijas diarias se cargan ítem por ítem según prendas y servicios del día (`RN-05`), sin tarifa fija automática.
    - El total se muestra en tiempo real en UI y se recalcula y congela definitivamente en servidor dentro de una transacción ACID creando el estado inicial `Recibido / En local` con el `Empleado` de la sesión.
    - Se bloquea confirmar sin cliente o sin al menos un detalle (`400 Bad Request`).

- **US-06 — Generación de QR Único e Impresión Térmica Dual (`58 mm` / `80 mm`)** · `5 SP` · Prioridad: Alta · Iteración: 2
  - **Descripción:** Como empleada de mostrador, quiero que cada pedido genere automáticamente un número correlativo y un código QR único e imprima el comprobante térmico dual (ticket para el cliente y talón interno con QR para la bolsa), para reemplazar el duplicado carbónico y evitar confusiones de prendas.
  - **Criterios de Aceptación (UAT):**
    - Al guardar el pedido, el servidor genera un `numeroPedido` legible correlativo y un `codigoQR` único indexado.
    - La plantilla de impresión térmica (`@media print`) se adapta limpiamente a rollos de `58 mm` y `80 mm` en dos bloques: comprobante cliente (datos del local, cliente, desglose transparente de servicios/adicionales, total, estado de pago y leyenda de 10/30 días) y etiqueta interna para bolsa con número, cliente y QR legible sin recorte.
    - Al confirmar el pedido se dispara automáticamente la vista/diálogo de impresión en ≤ 1 toque.

- **US-07 — Reimpresión de Ticket Dual y Continuidad ante Falla de Impresora** · `2 SP` · Prioridad: Media · Iteración: 2
  - **Descripción:** Como empleada de mostrador, quiero reimprimir el ticket o la etiqueta QR de cualquier pedido y asegurar que el pedido quede guardado aunque la impresora falle o esté sin papel, para no detener nunca la atención en mostrador.
  - **Criterios de Aceptación (UAT):**
    - Si la impresora no responde o el usuario cancela el diálogo de impresión, el pedido y su `codigoQR` quedan intactos en base de datos (`RNF-07`).
    - Desde el detalle o listado de pedidos, la acción **Reimprimir Ticket / Etiqueta QR** regenera la plantilla térmica exacta con los precios históricos congelados.

#### Épica 3 — Escaneo QR, Cambio de Estado, Aviso WhatsApp y Anulación/Garantía `$0` (`18 SP`)

- **US-08 — Búsqueda Rápida de Pedidos por Escaneo QR, Número o Cliente** · `3 SP` · Prioridad: Alta · Iteración: 2
  - **Descripción:** Como empleada o administradora, quiero encontrar cualquier pedido al instante escaneando su código QR (con lector físico o cámara) o filtrando por número, cliente, estado o pago, para responder consultas y gestionar bolsas en menos de 1 segundo.
  - **Criterios de Aceptación (UAT):**
    - El buscador/escáner en `/mostrador` resuelve el pedido por `codigoQR` en **≤ 1 segundo** (`p95`, `RNF-03`).
    - Permite filtrar por estado operativo (`Recibido / En local`, `Listo para retirar`, `Entregado`, `Anulado / Devuelto`), estado de pago (`Pagado` / `Pendiente`), fecha y texto libre de cliente o `numeroPedido`.
    - Ante un código QR desconocido muestra un mensaje claro sin interrumpir el flujo de pantalla.

- **US-09 — Escaneo QR a "Listo para retirar" con Enlace Directo a WhatsApp** · `5 SP` · Prioridad: Alta · Iteración: 2
  - **Descripción:** Como empleada de taller/mostrador, quiero escanear la etiqueta QR (o pulsar un botón directo) al embolsar un pedido para pasarlo a `Listo para retirar` y abrir el mensaje prearmado de WhatsApp para el cliente, para avisar en un toque sin redactar mensajes ni mover tarjetas Kanban.
  - **Criterios de Aceptación (UAT):**
    - Escanear o accionar **Marcar Listo para Retirar** sobre un pedido en `Recibido / En local` crea el registro en `CambioEstadoPedido` con fecha/hora y `Empleado` derivado de la sesión.
    - Ofrece un enlace directo `https://wa.me/...` con el teléfono del cliente y texto prearmado (número de pedido y estado de pago); si no tiene teléfono o falla WhatsApp, la transición no se bloquea (`RNF-07`).
    - Permite reenviar recordatorio por WhatsApp con un toque mientras siga en `Listo para retirar`, sin usar tableros Kanban con *drag-and-drop*.

- **US-10 — Entrega de Pedido al Retirar Validando Pago Completo o Cobrando en el Acto** · `5 SP` · Prioridad: Alta · Iteración: 2
  - **Descripción:** Como empleada de mostrador, quiero escanear el QR cuando el cliente retira sus prendas para marcar el pedido como `Entregado`, exigiendo primero el cobro si el pedido está impago, para evitar entregas sin cobrar por descuido.
  - **Criterios de Aceptación (UAT):**
    - Si el pedido ya está saldado (`saldoPendiente == 0`), confirmar entrega transiciona a `Entregado` registrando al `Empleado` de la sesión.
    - Si está impago (`saldoPendiente > 0`), el servidor rechaza la entrega directa y la interfaz abre automáticamente el `ResponsiveSheet` de cobro (`US-13`) para cobrar completo y completar la entrega en un único paso continuo.
    - Un pedido `Entregado` o `Anulado / Devuelto` bloquea transiciones adicionales.

- **US-11 — Anulación de Pedido o Garantía de Calidad (`$0` y Devolución)** · `5 SP` · Prioridad: Media · Iteración: 2
  - **Descripción:** Como empleada o administradora, quiero anular un pedido o registrar la imposibilidad de lavado/desmanchado dejando el saldo en `$0` (y registrando la devolución en caja si ya estaba pago), para aplicar la garantía de calidad del local con trazabilidad contable exacta.
  - **Criterios de Aceptación (UAT):**
    - Desde `Recibido / En local` o `Listo para retirar`, se puede registrar imposibilidad de lavado (`noLavado` + `motivoNoLavado`) o anulación (`Anulado / Devuelto`), bonificando a `$0` los ítems afectados y sus adicionales vinculados (`RN-03`).
    - Si el pedido ya tenía `Cobro`, la misma transacción ACID exige `TurnoCaja` abierto para devolución en efectivo y genera el `MovimientoCaja` de egreso (`EGRESO_DEVOLUCION`) trazado al `Empleado` de la sesión.
    - Requiere confirmación explícita y motivo obligatorio antes de ejecutarse.

#### Épica 4 — Caja por Turno, Cobros Duales y "Sobre Digital" (`16 SP`)

- **US-12 — Apertura de Turno de Caja Declarando Efectivo Inicial** · `3 SP` · Prioridad: Alta · Iteración: 3
  - **Descripción:** Como empleada de turno, quiero abrir el turno de caja ingresando el efectivo inicial contado en el cajón, para iniciar la jornada con respaldo claro del saldo base bajo mi usuario.
  - **Criterios de Aceptación (UAT):**
    - Registra `fecha`, `fechaHoraInicio`, `efectivoInicial` (`>= 0`) y `empleadoApertura` resuelto desde la `Sesion`.
    - El servidor impide abrir un segundo turno mientras exista un `TurnoCaja` abierto (`409 Conflict`), informando turno vigente y responsable.
    - Rechaza montos iniciales negativos (`400 Bad Request`).

- **US-13 — Cobro de Pedido con Separación Efectivo vs. Digital y Vuelto Automático** · `5 SP` · Prioridad: Alta · Iteración: 3
  - **Descripción:** Como empleada de mostrador, quiero cobrar un pedido completo eligiendo entre Efectivo, Transferencia, QR o Posnet Mercado Pago y obteniendo el vuelto automático si es efectivo, para no equivocarme en el vuelto ni mezclar plata física con pagos digitales.
  - **Criterios de Aceptación (UAT):**
    - Requiere `TurnoCaja` abierto (`409` si está cerrada) y aplica regla `Cobro 0..1` sobre pedido completo sin pagos parciales (`409` si ya fue cobrado).
    - Con `FormaPago` **Efectivo** (`impactaCajaFisica() == true`), permite ingresar monto entregado, calcula el vuelto exacto y registra el `MovimientoCaja` de ingreso en efectivo por el importe neto cobrado.
    - Con **Transferencia**, **QR** o **Posnet Mercado Pago** (`impactaCajaFisica() == false`), registra el `Cobro` en los totales digitales del turno sin crear `MovimientoCaja` ni alterar el efectivo físico esperado (`RN-04`, `RNF-05`).
    - Todo el registro (`Cobro`, movimiento si aplica y entrega opcional) corre en una única transacción ACID.

- **US-14 — Registro de Gastos Operativos, Retiros e Ingresos Manuales de Efectivo** · `3 SP` · Prioridad: Alta · Iteración: 3
  - **Descripción:** Como empleada o administradora, quiero registrar gastos pagados con efectivo de caja, retiros de la administradora o ingresos manuales de cambio indicando motivo y monto, para que cada movimiento del cajón quede justificado y trazado.
  - **Criterios de Aceptación (UAT):**
    - Con `TurnoCaja` abierto, permite registrar `MovimientoCaja` tipificado (`EGRESO_GASTO`, `EGRESO_RETIRO`, `INGRESO_MANUAL`) con monto `> 0` y descripción obligatoria.
    - Asigna `Empleado` responsable y fecha/hora automáticamente desde la sesión en servidor.
    - Impacta inmediatamente en el cálculo del efectivo esperado del turno sin alterar los totales digitales.

- **US-15 — Arqueo y Cierre de Turno ("Sobre Digital") con Ticket Resumen** · `5 SP` · Prioridad: Alta · Iteración: 3
  - **Descripción:** Como empleada al terminar mi turno, quiero contar el efectivo físico del cajón, cerrar el turno y obtener el resumen de "Sobre Digital" (imprimible y consultable) con efectivo esperado, diferencias y medios digitales, para reemplazar definitivamente el sobre de papel y eliminar descuadres ocultos.
  - **Criterios de Aceptación (UAT):**
    - Previo al cierre exhibe los cálculos del servidor: `efectivoInicial`, cobros en efectivo, ingresos manuales, egresos/devoluciones en efectivo, **efectivo esperado** y totales digitales desglosados (**Transferencia**, **QR**, **Posnet Mercado Pago**).
    - Al ingresar `efectivoCierre` contado (`>= 0`), expone automáticamente la **diferencia de arqueo** (cuadrado `$0`, sobrante o faltante) y solicita confirmación explícita.
    - Registra `fechaHoraCierre` y `empleadoCierre` desde la `Sesion`, bloquea nuevos movimientos sobre ese turno cerrado y genera un resumen térmico imprimible equivalente al sobre físico.

#### Épica 5 — Tablero y Seguimiento de Ingresos y Gastos para Lorena (`13 SP`)

- **US-16 — Tablero en Tiempo Real para Lorena (Celular y PC)** · `5 SP` · Prioridad: Alta · Iteración: 3
  - **Descripción:** Como administradora (Lorena), quiero visualizar desde mi celular o PC un tablero actualizado en tiempo real con la caja del turno, ingresos efectivos versus digitales, gastos del día y pedidos en proceso o listos, para controlar el local a distancia sin cargar todo en mi cabeza.
  - **Criterios de Aceptación (UAT):**
    - Diseño *mobile-first* sin desplazamiento horizontal desde `360×640` hasta desktop (`RNF-01`), protegido exclusivamente para rol `ADMIN` (`403` para `EMPLEADA`).
    - Muestra datos reales consultados al backend (cero *mocks*): estado del `TurnoCaja` abierto, efectivo esperado actual, recaudación del día por canal (Efectivo vs. Transferencia / QR / Posnet), gastos del día y conteo de pedidos `Recibido / En local` y `Listo para retirar`.

- **US-17 — Seguimiento Detallado de Ingresos y Gastos por Período y Responsable** · `5 SP` · Prioridad: Alta · Iteración: 3
  - **Descripción:** Como administradora (Lorena), quiero consultar el historial de ingresos y gastos filtrable por rango de fechas, tipo de movimiento, forma de pago y empleada responsable, para auditar cada movimiento y conocer el balance real del período.
  - **Criterios de Aceptación (UAT):**
    - Permite filtrar por fecha desde/hasta, `TipoMovimientoCaja`, `FormaPago` y `Empleado` responsable.
    - Presenta subtotales consolidados del período (Ingresos en Efectivo, Ingresos Digitales desglosados, Egresos totales y Neto) y el detalle cronológico de cada movimiento con su responsable.

- **US-18 — Consulta Histórica de Cierres de Turno ("Sobres Digitales" Anteriores)** · `3 SP` · Prioridad: Media · Iteración: 3
  - **Descripción:** Como administradora (Lorena), quiero revisar el archivo histórico de turnos cerrados con sus empleadas de apertura y cierre, efectivo esperado vs. contado, diferencia de arqueo y totales digitales, para verificar rendiciones pasadas en segundos.
  - **Criterios de Aceptación (UAT):**
    - Lista todos los `TurnoCaja` cerrados filtrables por rango de fechas destacando visualmente cualquier diferencia de arqueo (sobrante o faltante).
    - Al seleccionar un turno, abre en el `ResponsiveSheet` compartido el detalle de todos los cobros y movimientos de caja vinculados a ese turno.

### 8.4 Secuencia de Construcción del MVP (Mini-Iteraciones 1, 2 y 3)

| Mini-Iteración | Historias Incluidas | Épicas Cubiertas | Story Points | Valor Verificable Entregado en Local |
| :--- | :--- | :--- | :---: | :--- |
| **Iteración 1** | `US-01` a `US-04` (`4 US`) | Épica 1 completa | **16 SP** | Base de datos de 20 clases + cartel real de precios, login seguro con `Empleado` en servidor, edición de tarifas por Lorena y búsqueda/alta rápida de clientes. |
| **Iteración 2** | `US-05` a `US-11` (`7 US`) | Épica 2 + Épica 3 completas | **33 SP** | Mostrador operativo en ≤ 3 pasos, impresión térmica dual con QR, escaneo para "Listo para retirar" + aviso WhatsApp, entrega validada y anulación/garantía `$0`. |
| **Iteración 3** | `US-12` a `US-18` (`7 US`) | Épica 4 + Épica 5 completas | **29 SP** | Apertura/cierre de turno ("Sobre Digital"), cobros duales con vuelto, egresos/ingresos trazados, tablero móvil en tiempo real para Lorena, historial de movimientos y sobres anteriores. |
| **Total MVP Piloto** | **`US-01` a `US-18` (`18 US`)** | **5 Épicas MVP** | **78 SP** | **Piloto operativo completo en Pedro del Portal 1238 sin papel carbónico ni sobres físicos.** |

---

## 9. Arquitectura Técnica, Estrategia de Migración y Roadmap Incremental

*(Referencia técnica detallada disponible en el repositorio en [03-roadmap-y-arquitectura.md](./03-roadmap-y-arquitectura.md)).*

### 9.1 Estrategia de Reutilización y Migración (`sistema_lavanderia` → `alquimia_lavanderia`)

Del análisis técnico del repositorio previo `sistema_lavanderia/` se aplican decisiones concretas para evitar arrastrar deuda o sobreingeniería multi-tenant:

#### A. `sisteam antiguo/next` (Next 15 + Prisma + Firebase + MercadoPago)
- **Decisión:** **Descartar por completo.** Prototipo obsoleto fuertemente acoplado a Firebase Auth, Prisma multi-tenant (`tenantId` por fila) y flujos ajenos a la operatoria real de Alquimia Lavandería.

#### B. `sistema_lavanderia/back2` (Express 5 + Sequelize + PostgreSQL/Neon)
- **Qué SÍ rescatar y adaptar:**
  - **Organización modular *feature-first*** bajo `src/modules/<subdominio>/` (`routes`, `controllers`, `services`, `validators`).
  - **Configuración *Fail-Fast*** (`env.config.js`) para abortar el arranque si faltan secretos críticos (`DATABASE_URL`, `JWT_SECRET`).
  - **Pipeline de middlewares de seguridad y control:** `helmet`, `cors`, `express-rate-limit`, `express-validator`, `auth.middleware.js` (JWT + `Sesion` con resolución server-side de `Empleado`), `role.middleware.js` y `error.middleware.js` centralizado con `AppError` y `response.util.js`.
  - **Principio de Trazabilidad Contable Dual:** separar estrictamente movimientos de efectivo físico en caja respecto de cobros digitales (Transferencia, QR, Posnet Mercado Pago).
  - **Base de testing con Jest + Supertest** corriendo contra **SQLite `:memory:`** para pruebas rápidas y aisladas.
  - **Referencia técnica de ARCA/AFIP** (`back2/src/modules/facturacion/documentacion/ARCA_FACTURACION_ELECTRONICA_GUIA_COMPLETA.md`, `wsaa.service.js`, `afipSoap.service.js`), reservada exclusivamente para **Fase 2**.
- **Qué DESCARTAR:**
  - Infraestructura multi-tenant: `connectionManager.js` (`AsyncLocalStorage`, `tenantContext`, `modelsProxy`, creación dinámica de esquemas `tenant_{id}`), `Negocio`, `SolicitudNegocio`, `MensajeSistema`, `AlertaSeguridad` y todo el módulo `superadmin`.
  - Autenticación pensada para SaaS: Google OAuth (`google-auth-library`), verificación por código de 6 dígitos vía Nodemailer/SMTP y validaciones de registro público de comercios.
  - Acoplamiento de `CuentaCorriente` / `MovimientoCuenta`: reemplazado por **Suscripciones de 30 días con detalle multi-servicio (`1..*`) y snapshot** y **consulta dinámica de `PedidoServicio` pendientes con `Cobro (0..1)` agrupado sobre pedidos completos sin `DetalleCobro`** (`RN-06`, `RN-07`).
  - Control horario biométrico/fichaje de `rrhh` y portal público `/tracking`.

#### C. `sistema_lavanderia/front` (Next.js 16 + React 19 + Tailwind v4 + Radix/shadcn + GSAP)
- **Qué SÍ rescatar y migrar:**
  - **Sistema de diseño `src/shared/ui/`** (~45 componentes visuales puros con muy bajo acoplamiento a Next.js): `forms/*`, `data-display/*` (`DataTable`, `KpiCard`, `Badge`, `StatusDropdown`), `overlays/*` (`ResponsiveSheet`, `Dialog`, `AlertDialog`, `GlobalSearch`), `feedback/*` (`Alert`, `BrandLoader`, `Skeleton`, `Spinner`, `Sonner`), `charts/*`, `dashboard/*` y `layout/*` (`AppLayout`, `AppSidebar`, `MobileBottomNav`, `LiquidBackground`).
  - **Tokens y base visual (`globals.css`):** Tailwind CSS v4, soporte modo claro/oscuro (`next-themes`) y utilidades base (`cn`, Zustand `useAuthStore` / `useUIStore`, `api-client.ts` simplificado sin `superadmin_token`).
  - **Patrones UX de mostrador ("Fricción Cero"):** diseño de `PosClientSearch`, `ServiceGrid`, `OrderCart`, `ResumenCierreTurnoView` (sobre de caja), `CobrarPedidoSheet` y `ticket-print-template` (adaptados a impresora térmica con talón cliente + etiqueta QR interna).
- **Qué REEMPLAZAR / REDISEÑAR:**
  - **Identidad de marca:** eliminar todo texto e imagotipo de **WASHER** y construir la identidad propia de **Alquimia Lavandería**.
  - **Nueva Landing (`/`):** reemplazar la splash screen SaaS genérica por una **landing pública real para Alquimia Lavandería** (San Salvador de Jujuy — Pedro del Portal 1238, servicios y lista de precios vigentes, horarios L–V 08–21 y Sáb 08–20, contacto directo a WhatsApp `+54 9 388 352-7777` y botón de acceso al sistema en `/login`).
  - **Simplificación de pantallas operativas:** reducir el flujo de pedidos a los **3 estados operativos reales** (`Recibido / En local`, `Listo para retirar`, `Entregado` + `Anulado / Devuelto`), sumar lector/escaneo rápido, suscripciones de 30 días, cobro agrupado mensual de pedidos completos y login unificado con `Usuario` (`email`/`password` + `Sesion` resolviendo `Empleado` y `Rol`).
- **Qué DESCARTAR:**
  - Rutas `(superadmin)/*`, `/register`, `/solicitud-pendiente`, `/verify-email`, `/tracking/[negocioId]/[codigo]`, `GoogleAuthButton` y cualquier referencia a `negocioId` o multi-tenancy.

#### D. Guardrails de Arquitectura (Lecciones Auditadas de v1 y v2)
Para evitar repetir deuda técnica detectada en auditoría sobre `sistema_lavanderia`, rigen cinco lineamientos obligatorios en `alquimia_lavanderia`:
- **Integridad referencial estricta (`constraints: true`):** toda asociación padre-hijo entre las 20 entidades Sequelize declara claves foráneas explícitas (`constraints: true`) y políticas `onDelete` acordes (`RESTRICT` para datos contables/pedidos; `CASCADE` solo en composiciones controladas).
- **Servicios cohesivos (`< 200` líneas) por caso de uso:** prohibido construir *God Services* monolíticos o consultar la base de datos desde rutas o controladores; cada servicio encapsula casos de uso acotados y recibe `empleadoId` resuelto en servidor.
- **Cero duplicación `/admin` vs `/mostrador` en Next.js:** mantener ~10–12 rutas claras por rol sin duplicar vistas ni componentes de negocio entre administración y mostrador, usando un único `ResponsiveSheet` compartido para formularios/detalles y un único `ApiError` unificado en la capa `fetch`.
- **Cero *mocks* y cero Kanban *drag-and-drop* en mostrador:** toda vista conectada consume datos reales de API, y las transiciones de estado en mostrador operan mediante escaneo QR o botón directo (sin tableros *drag-and-drop*).
- **Base Stage 0 validada en `back/`:** los middlewares iniciales ya validados en `app.health.test.js` (`cors.middleware.js`, `auth.middleware.js`, `role.middleware.js`, `validation.middleware.js`, `error.middleware.js`) sirven como plataforma limpia sobre la cual se incorpora la validación de `Sesion` vigente en BD y la resolución server-side de `Empleado` (`US-02`).

*(En paralelo, durante el arranque técnico se evaluará el "sistema antiguo" instalado en la PC del local únicamente para verificar si existen datos históricos de clientes o tarifas útiles para migrar).*

### 9.2 Modelo de Dominio Consolidado (**20 Clases** — Fase 1)

El Modelo de Objetos del Dominio del Problema ([MODP Oficial `v8082`](https://lucid.app/lucidchart/7a022e2f-7168-4073-a27f-147052ab8850/edit)) consolida **20 clases** agrupadas en **5 bloques**:

1. **Identidad, Sesión, Personal y Clientes (5 clases):**
   - `Rol`, `Usuario` (`email`, `passwordHash`, `activo`), `Sesion` (`fechaHoraInicio`, `fechaHoraFin`, `usuario`), **`Empleado`** (`nombre`, `apellido`, `direccion`, `dni`, `telefono`, `activo`, `rol`, `usuario`) y `Cliente` (`habilitadoPagoMensual`, `tipoCliente`, vínculo `usuario [0..1]` proyectado para Fase 2).
   - *Desacoplamiento clave:* `Usuario` y `Sesion` gestionan las credenciales de acceso e inicio/cierre de sesión, mientras **`Empleado`** representa al participante operativo responsable en pedidos, transiciones de estado, cobros, aperturas/cierres de turno y movimientos de caja. En todo endpoint autenticado, `empleadoId` se deriva **exclusivamente en servidor desde la `Sesion`** (nunca desde el cuerpo de la petición cliente).
2. **Catálogo, Adicionales y Estadía Tardía (2 clases):**
   - `CategoriaServicio`, `Servicio` *(precios históricos preservados mediante congelamiento de `precioUnitario` en `DetallePedido`, sin tabla `HistorialPrecioServicio`; incluye categoría dedicada para adicionales —*Desmanchado*, *Quitar olor*, *Urgencia*— con cantidad editable en `DetallePedido` y categoría/servicio específico **Estadía tardía**)*.
3. **Suscripciones de 30 Días con Snapshot (4 clases):**
   - `PlanSuscripcion` ◆── `1..*` `DetallePlanSuscripcion`, y `SuscripcionCliente` ◆── `1..*` `DetalleSuscripcion` *(congelan `duracionDias`, `montoTotal`, `servicio` y `cantidadIncluida` al contratar mediante `Cobro [1]`)*.
4. **Pedidos y Máquina de Estados (4 clases):**
   - `PedidoServicio` ◆── `1..*` `DetallePedido` y `PedidoServicio` ◆── `1..*` `CambioEstadoPedido` → `EstadoPedido` *(ciclo de vida formal en 3 estados operativos + `Anulado / Devuelto`, registrando al responsable `Empleado` en cada cambio)*.
5. **Cobros y Caja Dual (5 clases):**
   - `Cobro` → `FormaPago` + `Cliente` + `responsable: Empleado`, `FormaPago`, `TurnoCaja` (`empleadoApertura` `1`, `empleadoCierre` `0..1`, `Cobro`), `MovimientoCaja` → `TipoMovimientoCaja` (con enlace `0..1` hacia `Cobro` y trazabilidad a `Empleado`) y `TipoMovimientoCaja`.

**Invariantes estructurales del MODP:**
- **Cero atributos derivados almacenados:** Ni `calcularCantidadDisponible()`, ni los totales/saldos (`calcularTotalBruto()`, `calcularTotalACobrar()`, `calcularSaldoPendiente()`, `calcularSaldoAdeudado()`), ni el arqueo (`calcularEfectivoEsperado()`, `calcularDiferenciaArqueo()`) se guardan como atributos estáticos: se calculan dinámicamente desde responsabilidades de dominio.
- **`Cobro 0..1` y estados desacoplados:** Los estados operativos de `PedidoServicio` son independientes del cobro; cada pedido referencia `0..1` `Cobro` completo (resolviendo suscripciones en `0`, pagos individuales en `1` y cobro agrupado mensual de pedidos completos sin `DetalleCobro` ni `CuentaMensual`).

**Los 4 cierres de consistencia previos a Sprint 0.5 / Iteración 1:**
1. **Reubicar consumo de cupos en `DetalleSuscripcion`:** mover `consumirCupo(cantidad)`, `conocerServicio()` y `esDeServicio(servicio)` desde `SuscripcionCliente` hacia `DetalleSuscripcion` *(que conoce a `Servicio` y controla `cantidadIncluida`/`cantidadUsada`)*, parametrizando `restituirCupo(cantidad)` y dejando en `SuscripcionCliente` métodos coordinadores por servicio (`crearDetalles()`, `buscarDetallePorServicio(servicio)`, `consumirCupo(servicio, cantidad)`, `restituirCupo(servicio, cantidad)`).
2. **Definir ubicación de `Rol`:** quitar `Cliente -> Rol (1)` en Fase 1 (los clientes de mostrador sin cuenta web se clasifican mediante `tipoCliente`: `PARTICULAR` / `COMERCIO`, reservando `Rol` para seguridad/operación).
3. **Completar navegabilidad y resolución segura desde `Sesion`:** incorporar `PedidoServicio -> Cliente (1)` (`conocerCliente()`), `Cliente.estaHabilitadoPagoMensual()` / `agregarPedido()`, y `MovimientoCaja -> Empleado (1)` para trazabilidad de egresos en turnos rotativos; resolviendo el `Empleado` activo siempre en servidor mediante `Sesion` (`Sesion.conocerUsuario()` + búsqueda en `Empleado` / `auth.middleware`, sin confiar nunca en `empleadoId` de `req.body`).
4. **Higiene de tipos y atributos:** homogeneizar `date` → `DateTime` en `PedidoServicio` y `MovimientoCaja`, restaurar `activo: Boolean` (o `fechaBaja`) en `Empleado` para respaldar `registrarBaja()`, agregar `: String` a `Empleado.telefono`, y quitar el espacio final en `"Sesion "`.

### 9.3 Arquitectura del Sistema (Monolito Modular Express + Frontend Next.js 16)

#### A. Backend (`back/`) — Monolito Modular en Capas
Se adopta un **Monolito Modular** (único proceso Node/Express y única base de datos relacional PostgreSQL en Neon con consistencia **ACID** vía `sequelize.transaction()`), evitando la complejidad distribuida de microservicios para un único local comercial y dividiendo el código en **8 subdominios de negocio** independientes.

Flujo unidireccional por petición HTTP:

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

- **Principios de Diseño:**
  - **SRP (Responsabilidad Única):** Controladores solo traducen HTTP (`req`/`res`), Servicios contienen lógica pura y transacciones recibiendo `empleadoId` ya validado en servidor, y Modelos definen esquema, integridad y responsabilidades derivadas.
  - **KISS / YAGNI / DRY:** Capas directas `Rutas → Validadores → Controladores → Servicios → Modelos` sin capas artificiales de DTOs o Repositorios mientras Sequelize resuelva limpiamente las consultas.
  - **OCP y Chain of Responsibility:** Medios de pago, adicionales y futuras integraciones (ARCA / Delivery) se extienden encapsulados sin reescribir condicionales masivos; el pipeline de middlewares encadena seguridad, validación y manejo de errores.
  - **DIP y Singleton:** `back/src/config/database.js` expone una instancia Singleton de `Sequelize` que alterna transparentemente **PostgreSQL (Neon)** en desarrollo/producción y **SQLite `:memory:`** en tests.
  - **12-Factor App y Fail-Fast:** `back/src/config/env.config.js` valida al arranque variables críticas (`DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`).
- **Endpoints RESTful (`/api/*`) de los 8 subdominios Fase 1:**
  - `/api/health` *(estado del servicio, entorno y módulos activos)*
  - `/api/auth` *(`RFG-07`: `Empleado`, `Usuario`, `Rol` y `Sesion`)*
  - `/api/clientes` *(`RFG-01`: Particulares/Comercios + `habilitadoPagoMensual`)*
  - `/api/servicios` *(`RFG-02`: `CategoriaServicio`, `Servicio`, Adicionales y `Estadía tardía`)*
  - `/api/suscripciones` *(`RFG-02`/`04`: `PlanSuscripcion`, `DetallePlanSuscripcion`, `SuscripcionCliente` 30 días y `DetalleSuscripcion`)*
  - `/api/pedidos` *(`RFG-03`: `PedidoServicio`, `DetallePedido`, `EstadoPedido`, `CambioEstadoPedido`)*
  - `/api/cobros` *(`RFG-04`: `Cobro` `0..1` individual/agrupado, `FormaPago`, vuelto y devoluciones)*
  - `/api/cajas` *(`RFG-05`: `TurnoCaja`, `MovimientoCaja`, `TipoMovimientoCaja` y Sobre Digital)*
  - `/api/reportes` *(`RFG-06`: Tablero tiempo real Lorena y reportes por período)*
- **Formato uniforme de respuestas JSON:**
  - Éxito: `{ status: "success", success: true, message, data }`
  - Error: `{ success: false, error: "ERROR_CODE", message, detalles? }`
  - Códigos HTTP estándar: `200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`, y `501` en stubs de módulos pendientes en Etapa 0.
- **Seguridad y Testing Automatizado:**
  - Hash irreversible de contraseñas con `bcryptjs` (costo ≥ 10), verificación JWT + vigencia de `Sesion` en BD y resolución server-side de `Empleado`. Express 5 propaga errores asíncronos al `errorHandler` y `server.js` monitorea `unhandledRejection` / `uncaughtExceptionMonitor`.
  - Suite automatizada con **Jest (`--experimental-vm-modules`) + Supertest + SQLite `:memory:`** validando casos felices (`200`/`201`), entradas inválidas (`400`/`404`), seguridad (`401`/`403` e intentos de suplantación) e invariantes contables/operativas de caja y suscripciones.

Estructura de archivos de `back/`:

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
    │   └── database.js                 # Singleton Sequelize (PostgreSQL Neon / SQLite :memory:)
    ├── constants/
    │   ├── roles.constant.js           # Roles del local (ADMIN, EMPLEADA, Fase 2: DELIVERY)
    │   └── domain.constant.js          # Estados de pedido (RN-01), formas de pago (RN-04), plazos (10/30d)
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
    │   ├── suscripciones/              # RFG-02/04: PlanSuscripcion (1..*) + SuscripcionCliente 30d
    │   ├── pedidos/                    # RFG-03: PedidoServicio, DetallePedido, EstadoPedido, CambioEstadoPedido
    │   ├── cobros/                     # RFG-04: Cobro (0..1) individual/agrupado, FormaPago, vuelto
    │   ├── caja/                       # RFG-05: TurnoCaja, MovimientoCaja, TipoMovimientoCaja
    │   └── reportes/                   # RFG-06: Tablero tiempo real Lorena y reportes por período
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

*(En Fase 2 se incorporarán los módulos `facturacion/`, `delivery/` e `insumos/` bajo `back/src/modules/` sin romper contratos existentes).*

#### B. Frontend (`front/`) — Next.js 16 (App Router) + React 19 + Tailwind CSS v4
- **Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Radix/shadcn, GSAP, Recharts, TanStack Table, Zustand, React Hook Form y Zod.
- **Organización proyectada (~10–12 rutas claras por rol, sin duplicación ni *mocks*):**
  - `src/shared/ui/`: migración limpia de los componentes visuales puros desde `sistema_lavanderia/front/src/shared/ui/` (eliminando toda referencia a WASHER/SaaS y reutilizando un único `ResponsiveSheet` compartido).
  - `src/domains/`: clientes HTTP con `ApiError` unificado (`api-client.ts`) y tipos desacoplados por cada subdominio de negocio.
  - `src/app/(landing)/page.tsx` (`/`): **Landing pública de Alquimia Lavandería** (dirección Pedro del Portal 1238, servicios y tarifas vigentes, horarios L–V 08–21 y Sáb 08–20, contacto directo WhatsApp `+54 9 388 352-7777` y acceso al sistema en `/login`).
  - `src/app/(auth)/login/page.tsx` (`/login`): acceso unificado mediante `Usuario` + `Sesion`, resolviendo en servidor el `Empleado` y su `Rol` (`EMPLEADA` o `ADMIN`).
  - `src/app/mostrador/` (`/mostrador`): operación de fricción cero en ≤ 3 pasos, escaneo rápido de QR para pasar a `Listo para retirar`, enlace directo a WhatsApp, impresión térmica dual y apertura/cierre de turno de caja.
  - `src/app/admin/` (`/admin`): tablero de control para Lorena (móvil + PC), gestión de tarifas, personal, clientes, suscripciones 30 días, cobros agrupados mensuales, caja/sobres, egresos y reportes.

### 9.4 Roadmap Incremental (Etapa 0 → MVP Piloto → Corte 2 → Fase 2)

| Etapa / Iteración | Foco Scrum / Ingeniería | Entregables Concretos | Criterio de Terminado (DoD) |
| :--- | :--- | :--- | :--- |
| **Etapa 0 — Fundación** *(Completada en Back)* | Arquitectura en capas, 12-Factor, Singleton ORM, Pipeline Express, MODP Oficial (`v8082` + 4 cierres) | Esqueleto `back/` validado con Jest+Supertest, MODP (**20 clases**) + Máquina de Estados en Lucidchart, documentación base consolidada | `back/` levanta `/api/health` y pasa suite Jest; MODP Fase 1 congelado; sigue base `front/` + Landing Alquimia |
| **Sprint 0.5 / Iteración 1 — Base, Identidad, Tarifas y Cliente Rápido** *(Épica 1 · 16 SP)* | DER normalizado (3FN), `constraints: true`, RBAC + JWT + `Sesion` vigente con derivación server-side de `Empleado`, validaciones *Fail-Fast* | `US-01`..`US-04`: modelos Sequelize de las **20 clases**, `seed.js` con tarifario real, login seguro (`auth`), ajuste de tarifas (`servicios`), búsqueda/alta rápida de clientes (`clientes`) + base `front/` (`/`, `/login`) | Base sincroniza limpio en Postgres y SQLite `:memory:` con cartel real; empleada y Lorena operan según `Rol` con `Sesion` trazada al `Empleado` |
| **MVP Iteración 2 — Mostrador QR, Estados, WhatsApp y Garantía** *(Épicas 2 y 3 · 33 SP)* | Patrón Maestro–Detalle (`1..*`), congelamiento de `precioUnitario`, Máquina de Estados (`RN-01`), impresión térmica y devoluciones ACID | `US-05`..`US-11`: carga guiada ≤ 3 pasos, ticket dual + QR (`58/80 mm`), contingencia de impresión, búsqueda QR `≤ 1 s`, cambio a `Listo para retirar` + WhatsApp, entrega validada y anulación/garantía `$0` en `/mostrador` | Cargar pedido + adicionales + imprimir ticket dual en ≤ 3 pasos; escaneo transita estados con `Empleado` responsable y bloquea entregas impagas |
| **MVP Iteración 3 — Caja Dual, Sobre Digital y Tablero Lorena** *(Épicas 4 y 5 · 29 SP)* | Transacciones ACID (`sequelize.transaction`), invariante efectivo vs. digital (`RN-04`, `RNF-05`), vistas MIS *mobile-first* sin *mocks* | `US-12`..`US-18`: apertura/cierre `TurnoCaja` ("Sobre Digital"), cobros duales con vuelto, egresos/ingresos trazados, tablero móvil/PC para Lorena, seguimiento por responsable e historial de sobres + piloto en local | Cero descuadres entre efectivo en sobre y pagos digitales; operación diaria del piloto en Pedro del Portal 1238 sin talonario carbónico |
| **Corte 2 — Fase 1 Completa** *(Épicas 6 y 7)* | Composición/snapshot de suscripciones 30 días (`DetalleSuscripcion`), cobro agrupado mensual (`Cobro 0..1`), job diario idempotente (`RN-02`) | Suscripciones de 30 días pagadas en el acto + descuento/restitución de cupos, cobro agrupado mensual de `1..N` pedidos completos, `validarEstadia()` automático (10/30d), ABMC completo y reportes MIS avanzados | Fase 1 integral validada en operación continua con suscripciones, cuentas mensuales y control automático de estadías |
| **Fase 2 — Evolución** *(Épica 8)* | Integración externa resiliente (WSAA/WSFEv1, cifrado AES-256-GCM), ruteo y asistencia por voz | `facturacion` ARCA (rescatado de `back2`), `delivery`, `insumos`/sueldos/combos y audios WhatsApp/Alexa | Factura C/B/A bajo demanda con CAE sin frenar el mostrador |

---

## 10. Glosario de la Solución

### 10.1 Roles del Sistema y Actores
- **Administradora (Lorena):** Propietaria del local y usuaria con `Rol` `ADMIN`; gestiona tarifas, personal, habilitaciones de pago mensual, arqueos, gastos y tablero MIS.
- **Empleada de Mostrador y Taller:** Personal de turnos rotativos con `Rol` `EMPLEADA`; recibe pedidos, aplica adicionales, escanea QR, registra cobros, gastos de caja y cierra turnos.
- **`Empleado`:** Entidad del dominio que representa a la persona operativa responsable detrás de cada pedido, transición de estado, cobro, apertura/cierre de caja y movimiento en el local, desacoplada de las credenciales de acceso.
- **`Usuario` y `Rol`:** Credencial de autenticación (`email`, `passwordHash`, `activo`) y perfil de autorización (`ADMIN`, `EMPLEADA`, y `DELIVERY` en Fase 2).
- **`Cliente`:** Persona o comercio (Particular, Habitual con Valija Diaria o Restaurante/Hotel/Hostel) clasificado mediante `tipoCliente` y autorizado opcionalmente mediante `habilitadoPagoMensual`.
- **Temporizador del Sistema (Reloj):** Actor automático diario encargado de evaluar plazos de retiro (`validarEstadia()` a los 10 y 30 días).
- **Repartidor Delivery *(Fase 2)*:** Actor encargado de retiros y entregas a domicilio, rendición de vueltos y liquidación de comisiones.

### 10.2 Entidades y Conceptos del Negocio
- **TPS (Transaction Processing System):** Sistema operativo encargado de capturar y procesar sin errores las transacciones diarias del local (pedidos, escaneos, cobros, gastos, arqueo de caja).
- **MIS / SIG (Sistema de Información Administrativa / para la Gestión):** Capa informativa que transforma los datos del TPS en tableros y reportes estructurados para la toma de decisiones de la administración.
- **Product Backlog Inicial / MVP Piloto:** Recorte priorizado inicial de **5 Épicas, 18 Historias de Usuario y 78 Story Points** que cubre el núcleo operativo para validar en mostrador antes de ampliar hacia el Corte 2 y la Fase 2.
- **Story Points (Fibonacci):** Medida relativa de complejidad técnica, incertidumbre y esfuerzo (`1, 2, 3, 5, 8`) utilizada para dimensionar Historias de Usuario y planificar iteraciones bajo Scrum Adaptado.
- **Canasto Lleno (y Lavado/Secado Solo):** Unidad estándar de servicio por volumen en Alquimia Lavandería.
- **Adicional por Tratamiento / Urgencia:** Servicio parametrizado dentro de una categoría específica de adicionales (*Desmanchado*, *Quitar olor*, *Urgencia*) incorporado como `DetallePedido` con cantidad ajustable.
- **Valija Diaria:** Entrega habitual cuyo contenido se registra y cotiza ítem por ítem según las prendas y servicios solicitados ese día, sin tarifa fija por equivalencia.
- **Suscripción con Cupo por Servicio (30 días):** Contrato mensual prepago de 30 días corridos cobrado en el acto (`Cobro [1]`) con snapshot de servicios y cupos en `DetalleSuscripcion`; los sobrantes vencen al cierre del ciclo y los extras se suman al pedido.
- **Cobro Agrupado de Pedidos Impagos (Pago Mensual):** Operación mediante la cual se consultan dinámicamente los `PedidoServicio` no anulados sin `Cobro` asignado (`cobro == null`) de un cliente habilitado y se saldan completos mediante un único registro de `Cobro`.
- **Estadía Tardía (10 / 30 días):** Servicio de penalidad equivalente a un lavado incorporado automáticamente a los 10 días de permanencia en `Listo para retirar`; a los 30 días el pedido queda elegible para donación (`Anulado / Devuelto`).
- **Ticket Dual (Cliente + Bolsa):** Impresión térmica en ancho `58 mm` / `80 mm` dividida en comprobante para el cliente y etiqueta interna con `codigoQR` para adherir a la bolsa.
- **Sobre de Caja Digital:** Equivalente en el sistema al sobre físico por turno (`TurnoCaja`); concilia el efectivo esperado contra el efectivo contado y resume los cobros digitales del turno.

### 10.3 Marco Normativo y Reglas Contables
- **Garantía de Calidad (`$0` / Devolución):** Política por la cual si una prenda no pudo lavarse o desmancharse no se cobra nada, restituyendo el cupo de suscripción o generando el egreso de devolución en caja si ya estaba cobrado (`RN-03`).
- **Contabilidad Dual de Caja (Efectivo vs. Medios Digitales):** Separación estricta entre `MovimientoCaja` en efectivo físico y los cobros recibidos por Transferencia, QR o Posnet Mercado Pago (`RN-04`).
- **Cobro `0..1` sin `DetalleCobro`:** Regla del MODP donde cada `PedidoServicio` tiene cero o un `Cobro` completo, resolviendo cobertura por suscripción (`0`), pago individual (`1`) o pago agrupado mensual (`1..N` pedidos por un `Cobro`) sin pagos fraccionados.
- **Ley N° 25.326:** Ley Nacional de Protección de Datos Personales aplicable al resguardo de información de clientes y empleados, bajas lógicas y control de acceso autenticado.
- **Ley N° 24.240:** Ley Nacional de Defensa del Consumidor aplicable a la transparencia tarifaria en mostrador/comprobante y garantía de servicio.
- **ARCA (ex-AFIP) / CAE / RG 5616/2024 *(Fase 2)*:** Agencia de Recaudación y Control Aduanero, Código de Autorización Electrónico de 14 dígitos y resolución general vigente para emisión fiscal electrónica.

### 10.4 Arquitectura Técnica e Integraciones
- **Monolito Modular:** Aplicación Backend única en Node.js/Express organizada en subdominios independientes (`src/modules/<subdominio>/`) sobre una única base relacional ACID.
- **Single-Tenant:** Solución dedicada exclusivamente a una organización (Alquimia Lavandería), sin esquemas ni aislamiento lógico para múltiples empresas.
- **MODP (Modelo de Objetos del Dominio del Problema):** Diagrama conceptual consolidado de **20 clases** para Fase 1 (`v8082` + 4 cierres de consistencia) junto con su Máquina de Estados UML de `PedidoServicio`.
- **Máquina de Estados UML:** Modelo formal de transiciones de `PedidoServicio` (`Recibido / En local` → `Listo para retirar` → `Entregado` o `Anulado / Devuelto`) auditado en `CambioEstadoPedido`.
- **`Sesion` (Resolución Server-Side de Identidad):** Entidad que registra la sesión activa de un `Usuario` y permite al servidor resolver de forma segura al `Empleado` operativo y su `Rol` en cada operación.
- **Fail-Fast:** Práctica de validación temprana en arranque (`env.config.js`) y en entradas HTTP (`express-validator`) para rechazar configuraciones o peticiones inválidas antes de ejecutar lógica de negocio.
- **WSAA / WSFEv1 y AES-256-GCM *(Fase 2)*:** Web Services de autenticación y facturación electrónica de ARCA junto con el algoritmo de cifrado autenticado para resguardar claves privadas fiscales `.key`.
- **SQLite `:memory:`:** Base de datos en memoria inyectada mediante el Singleton de Sequelize para ejecutar pruebas automatizadas Jest + Supertest de forma rápida y aislada.

---

## 11. Historial de Cambios

| Fecha | Versión | Descripción | Autor |
| :---: | :---: | --- | --- |
| 2026-12-06 | 1.0 | Redacción inicial del Plan de Solución para Alquimia Lavandería: análisis crítico respecto a `sistema_lavanderia`, definición del Objetivo del SI (enfoque ASI), corte en Fase 1 y Fase 2 (incluyendo ARCA), 3 estados con escaneo rápido, fuera de alcance, RNF y Reglas de Negocio. | Octavio Velo |
| 2026-12-06 | 1.1 | Refinamiento del modelo comercial y de dominio (enfoque ASI MODP): separación de identidad del cliente vs. pago, corrección de valijas diarias, suscripciones de 30 días pagadas en el acto con detalle multi-servicio (`1..*`) y cupo disponible calculado, y reemplazo de `CuentaMensual` intermedia por consulta dinámica de pedidos impagos con `Cobro` multi-pedido (`RN-05`, `RN-06`, `RN-07`). | Octavio Velo |
| 2026-12-08 | 1.2 | Alineación completa al **MODP oficial de Fase 1** (Lucidchart + Máquina de Estados de `PedidoServicio`): adopción de `PedidoServicio -> Cobro (0..1)` sin `DetalleCobro`, adicionales (*Desmanchado*, *Quitar olor*, *Urgencia*) y **Estadía tardía** como `Servicio` por categoría dentro de `DetallePedido` con cantidad editable, conservación de precios históricos mediante `DetallePedido.precioUnitario`, login por `Usuario`/`Rol` y catálogo completo de clases. | Octavio Velo |
| 2026-12-08 | 1.3 | Integración integral de `docs/03-roadmap-y-arquitectura.md` dentro del Plan de Solución (`Sección 8`: migración `sistema_lavanderia → alquimia_lavanderia`, MODP consolidado de **20 clases** incorporando `Empleado` y `Sesion` con los 4 cierres de consistencia, arquitectura Monolito Modular Express + Frontend Next.js 16 y Roadmap Incremental); adopción explícita y exclusiva de **Scrum Adaptado** (`Sección 7`), actualización de `RFG-07`, `RN-01`, `RN-04`, `RNF-01..10` (`04` v1.0) y **Restricciones Normativas (`5.1`)**, glosario en 4 subsecciones (`Sección 9`) y referencia a `Estudio Inicial v0.8`. | Octavio Velo |
| 2026-12-09 | 1.4 | Simplificación de la **Sección 4** (*Alcances de la Solución / Requerimientos Funcionales*) al estilo Plan de Proyecto de Seminario Integrador (sin códigos `RFG`/`RFD` ni nombres de métodos internos, con nota discreta hacia `04-especificacion-requerimientos-trazabilidad.md`); incorporación de la **Sección 8** (*Product Backlog Inicial del MVP Piloto*: carácter inicial/evolutivo, escala Fibonacci, **5 Épicas**, **18 US** `US-01..US-18`, **78 SP** en 3 mini-iteraciones y épicas futuras de Corte 2 / Fase 2); renumeración de Arquitectura Técnica, Migración y Roadmap a **Sección 9** incorporando **Guardrails de Arquitectura** auditados desde `sistema_lavanderia` (`constraints: true`, servicios `<200L`, cero duplicación `/admin` vs `/mostrador`, `ResponsiveSheet` y `ApiError` únicos, sin *mocks* ni Kanban *drag-and-drop*); y actualización de **Glosario (`Sección 10`)** e **Historial (`Sección 11`)**. | Octavio Velo |
