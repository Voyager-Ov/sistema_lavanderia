# ALQUIMIA LAVANDERÍA — ESPECIFICACIÓN DE REQUERIMIENTOS Y TRAZABILIDAD (RFG · RFD · RNF · CU · MODP)

- **Sistema de Información:** Alquimia Lavandería (San Salvador de Jujuy — TPS Operativo + MIS/SIG Administrativo)
- **Marco Metodológico:** UTN-FRC ASI (Ingeniería de Requerimientos, IEEE Std. 830-1998, Sommerville, Caso Análogo `LAVACOR`) + UTN-FRC DSI (Convenciones de Modelado `v1.5`, ISO/IEC 25000 / 25010, ERS `Bolsines v1.2`)
- **Documentos Relacionados:**
  - [01-estudio-inicial.md](./01-estudio-inicial.md) *(v0.8 — Elicitación, Problemas `P1–P7`, Oportunidades `O1–O4`, Políticas As-Is)*
  - [02-plan-de-solucion.md](./02-plan-de-solucion.md) *(v1.4 — Objetivo del SI, Alcances Simplificados, Product Backlog Inicial MVP y Reglas de Negocio `RN-01..09`)*
  - [03-roadmap-y-arquitectura.md](./03-roadmap-y-arquitectura.md) *(v1.3 — Arquitectura Monolito Modular y Sprints)*
  - [MODP Oficial + Máquina de Estados (`v8082`)](https://lucid.app/lucidchart/7a022e2f-7168-4073-a27f-147052ab8850/edit)
- **Versión:** `1.0` · **Fecha:** `2026-12-08` · **Responsable:** Octavio Velo

---

## 1. Propósito y Criterios de Calidad Aplicados

Este documento consolida la **Especificación de Requerimientos y Matrices de Trazabilidad** de **Alquimia Lavandería** siguiendo las pautas de las cátedras **ASI** y **DSI** (ver nodo [REF-01-fuentes-catedra-asi-dsi.md](./cerebro/nodos/REF-01-fuentes-catedra-asi-dsi.md)):

1. **Requerimientos Funcionales Globales (`RFG`):** formulados con verbos estándar de alcance (*`Administrar...`* para ABMC de entidades de soporte/definición; *`Gestionar...`* para transacciones del dominio; *`Brindar información / Generar reportes...`* para salidas MIS), sin mezclar detalles internos de diseño ni cronogramas (regla IEEE 830).
2. **Requerimientos Funcionales Detallados (`RFD`):** desagregados atómicamente en **verbo en infinitivo + objeto del dominio** (*`Registrar...`*, *`Modificar...`*, *`Consultar...`*, *`Registrar baja de...`*, *`Cancelar...`*, *`Emitir...`*) para mantener correspondencia directa **1 a 1 con los Casos de Uso**.
3. **Requerimientos No Funcionales (`RNF`):** especificados de forma **objetiva y verificable** (ISO/IEC 25000 — 7 características excluyendo *Adecuación Funcional*), clasificados adicionalmente según **Sommerville** (*Producto / Organización / Externos*) y acompañados de su **Justificación arquitectónica** (formato `ERS Bolsines DSI`).
4. **Trazabilidad Bidireccional Completa (IEEE 830 Sección 3):**
   - **Hacia atrás (*Backward*):** cada `RFG`, `RFD`, `RNF` y `RN` nace de un problema (`P1–P7`), oportunidad (`O1–O4`) o política del Estudio Inicial `v0.7`.
   - **Hacia adelante (*Forward*):** cada requerimiento se conecta explícitamente con su **Caso de Uso**, sus **clases y métodos del MODP (`v8082`)**, la **Máquina de Estados de `PedidoServicio`**, el **módulo backend** y los **criterios de verificación**.

---

## 2. Objetivo del Sistema de Información (Base de Trazabilidad)

> **Objetivo del SI:** Procesar y brindar información sobre la gestión integral de pedidos de lavado, secado y planchado (incluidas entregas habituales en valija), su seguimiento operativo mediante escaneo rápido, la cobranza individual o agrupada de pedidos impagos, la administración de suscripciones mensuales de clientes con cupo por servicio, los movimientos de caja por turno y los egresos del local; generando comprobantes térmicos (y fiscales en Fase 2), alertas de retiro e información gerencial consolidada, con el fin de dar soporte ágil a las tareas diarias del personal de Alquimia Lavandería, ordenar el flujo operativo, eliminar descuadres de caja y reducir la carga mental y la incertidumbre en la toma de decisiones de la administración.

---

## 3. Actores del Sistema

| Nombre del Actor | Categoría | Tipo | Descripción del Rol en el Sistema |
| :--- | :---: | :---: | :--- |
| **`Usuario`** | Persona | Abstracto | Rol padre (generalización ASI/DSI) de toda persona autenticada en el sistema (`Iniciar sesión`, `Cerrar sesión`, `Modificar contraseña`). Representa a quien opera tras una `Sesion` vinculada a un `Empleado`. |
| **`Empleada de Mostrador y Taller`** *(EM)* | Persona | Concreto | Hereda de `Usuario`. Responsable de administrar clientes, registrar pedidos, adicionales y retiros, actualizar pedidos a `Listo para retirar` / `Entregado`, registrar imposibilidad de lavado o cancelaciones, gestionar suscripciones, registrar cobros (`0..1`), abrir/cerrar `TurnoCaja` y registrar movimientos/egresos en caja. |
| **`Administradora (Lorena)`** *(ADM)* | Persona | Concreto | Hereda capacidades de `Usuario` y `EM`. Responsable además de administrar catálogo (`CategoriaServicio`, `Servicio`, `PlanSuscripcion`), precios, empleados, usuarios y roles, habilitar/revocar pago mensual diferido en clientes, emitir reportes gerenciales (MIS) y controlar arqueos/alertas globales. |
| **`Temporizador del Sistema (Reloj)`** *(TMP)* | Hardware / Tiempo | Concreto | Actor temporal automático encargado de ejecutar el control diario de plazos sobre pedidos en estado `Listo para retirar` (`validarEstadia()` a los **10** y **30 días**). |
| **`Impresora Térmica`** *(IMP — Secundario)* | Hardware | Concreto | Dispositivo local asistido para imprimir comprobantes de pedido, etiquetas/talones QR para bolsas y tickets de cierre de turno. *(Omitido en Vista Esencial conforme `DSI CONVENCIONES V1-5`).* |
| **`Servicio de WhatsApp`** *(WA — Secundario)* | Software Externo | Concreto | Canal externo utilizado al preparar enlace de aviso de pedido listo / recordatorio de retiro. *(En Fase 1 degrada de forma segura si no hay conectividad; automatización/audios en Fase 2).* |
| *`(Fase 2)` `Repartidor Delivery` / `ARCA WSAA-WSFEv1`* | Persona / Software | Concreto | Proyectados sobre `PedidoServicio` y `Cobro` para logística a domicilio y facturación electrónica AFIP/ARCA respectivamente. |

---

## 4. Requerimientos Funcionales Globales (`RFG`) y Detallados (`RFD`) — Fase 1

> **Nota metodológica (`ServLavado2025` pág. 11):** No se definen Casos de Uso de soporte (ABMC libre) para clases cuyos valores son **predeterminados por reglas del dominio** y se actualizan mediante transacciones: tal es el caso de **`EstadoPedido`** (`Recibido / En local`, `Listo para retirar`, `Entregado`, `Anulado / Devuelto`), así como los catálogos semilla iniciales de `Rol`, `FormaPago` y `TipoMovimientoCaja` (que pueden consultarse o mantenerse parametrizados por Administración sin abrir edición libre de estados).

### RFG-01: Administrar datos de Clientes y Habilitaciones *(ABMC)*
- **`RFD-01.1`**: **Registrar cliente** *(datos personales/comerciales: `nombre`, `apellido`, `telefono`, `email`, `direccion`, `dniOCuit`, `tipoCliente`, `fechaAlta` e indicador `habilitadoPagoMensual`)*.
- **`RFD-01.2`**: **Modificar datos de cliente** *(actualizar información de contacto/comercial del cliente)*.
- **`RFD-01.3`**: **Consultar clientes y cuenta corriente** *(búsqueda rápida por nombre, teléfono o DNI/CUIT visualizando `conocerSuscripcionVigente()`, `mostrarPedidosImpagos()` y `calcularSaldoAdeudado()`)*.
- **`RFD-01.4`**: **Registrar baja lógica de cliente** *(`registrarBaja()` fijando `fechaBaja` sin eliminar pedidos, cobros ni suscripciones históricas)*.
- **`RFD-01.5`**: **Gestionar habilitación de pago mensual diferido** *(ejecutar `habilitarPagoMensual()` o `revocarPagoMensual()` manteniendo desacoplada la identidad del cliente de sus suscripciones)*.

### RFG-02: Administrar Catálogo de Servicios, Categorías y Planes de Suscripción *(ABMC)*
- **`RFD-02.1`**: **Registrar categoría de servicio** *(incluyendo categorías de servicios base, categoría dedicada de tratamientos adicionales —Desmanchado, Quitar olor, Urgencia— y categoría dedicada de penalidad por Estadía tardía)*.
- **`RFD-02.2`**: **Modificar categoría de servicio**.
- **`RFD-02.3`**: **Consultar categorías de servicio**.
- **`RFD-02.4`**: **Registrar servicio** *(asociado a una `CategoriaServicio` con `nombre`, `descripcion`, `precio` y estado `activo`)*.
- **`RFD-02.5`**: **Modificar datos y actualizar precio de servicio** *(`actualizarPrecio()`, conservando automáticamente los precios pasados mediante el congelamiento de `precioUnitario` en `DetallePedido`)*.
- **`RFD-02.6`**: **Consultar servicios y tarifas vigentes** *(filtrando por categoría o estado activo)*.
- **`RFD-02.7`**: **Registrar baja lógica de servicio** *(`registrarBaja()` marcando `activo = false` para no afectar pedidos históricos)*.
- **`RFD-02.8`**: **Registrar plan de suscripción** *(creando `PlanSuscripcion` con `nombre`, `precioMensual`, `duracionDias` = 30 y sus `1..*` `DetallePlanSuscripcion` por `Servicio` + `cantidadIncluida`)*.
- **`RFD-02.9`**: **Modificar, consultar o registrar baja lógica de plan de suscripción** *(`actualizarPrecio()`, consulta de detalles, `registrarBaja()`)*.

### RFG-03: Gestionar Pedidos de Servicio y Seguimiento Operativo *(Transacción)*
- **`RFD-03.1`**: **Registrar pedido de servicio** *(capturando `Cliente`, `Empleado`, `fechaHoraInicio`, `posibleFechaHoraRetiro`, `observaciones`, `1..*` `DetallePedido` base o de valija diaria ítem por ítem, más adicionales de su categoría con **cantidad editable** para escalar intensidad; aplicando automáticamente cupo disponible de `SuscripcionCliente` vigente, descontando cupos cubiertos y calculando `calcularTotalBruto()`, `calcularTotalACobrar()` y estado inicial `Recibido / En local`)*.
- **`RFD-03.2`**: **Emitir comprobante de pedido y etiqueta QR** *(formato térmico dual para cliente y bolsa interna identificado por `codigoQR` y `numeroPedido`)*.
- **`RFD-03.3`**: **Consultar pedidos de servicio** *(por `codigoQR`, `numeroPedido`, cliente, período, estado operativo actual o saldo pendiente)*.
- **`RFD-03.4`**: **Registrar pedido listo para retirar** *(ejecutado vía escaneo QR o toque directo; evalúa detalles no lavados/viables, transiciona de `Recibido / En local` a `Listo para retirar` generando `CambioEstadoPedido` y prepara mensaje/enlace directo a WhatsApp)*.
- **`RFD-03.5`**: **Controlar plazo de retiro y estadía tardía** *(proceso diario `validarEstadia()` sobre pedidos en `Listo para retirar`: a los **10 días** incorpora un `DetallePedido` del servicio específico **Estadía tardía** sumando la sanción en `calcularTotalACobrar()`; a los **30 días** marca elegible para donación)*.
- **`RFD-03.6`**: **Registrar entrega de pedido** *(valida que `calcularSaldoPendiente() == 0` o `cliente.habilitadoPagoMensual == true` y transiciona de `Listo para retirar` a `Entregado` con responsable `Empleado`)*.
- **`RFD-03.7`**: **Registrar imposibilidad de lavado o anulación de pedido** *(aplica garantía de calidad `$0` mediante `registrarImposibilidadLavado()` en `DetallePedido` o `registrarAnulacion()` en `PedidoServicio` desde `Recibido / En local` por cancelación/imposibilidad o desde `Listo para retirar` por garantía de calidad / donación ≥ 30 días, restituyendo cupos en `DetalleSuscripcion` y habilitando devolución en `MovimientoCaja` si ya estaba pago)*.

### RFG-04: Gestionar Suscripciones Mensuales y Cobros de Servicios (`0..1`) *(Transacción)*
- **`RFD-04.1`**: **Registrar contratación o renovación de suscripción de cliente** *(crea `SuscripcionCliente` con `Cobro [1]` pagado en el acto, congelando `duracionDias` = 30, `montoTotal` y `1..*` `DetalleSuscripcion` por servicio incluido)*.
- **`RFD-04.2`**: **Consultar suscripciones de clientes y disponibilidad de cupos** *(verifica vigencia dinámica `estaVigente(fecha)` y saldo calculado `calcularCantidadDisponible()`)*.
- **`RFD-04.3`**: **Registrar cobro individual de pedido** *(asigna `Cobro [1]` completo a un `PedidoServicio` en mostrador —al dejar o al retirar—, seleccionando `FormaPago` y calculando vuelto con `calcularVuelto()` si impacta caja física)*.
- **`RFD-04.4`**: **Registrar cobro agrupado de pedidos impagos (pago mensual)** *(para clientes con `habilitadoPagoMensual = true`, lista sus `PedidoServicio` no anulados sin `Cobro` y asocia `1..N` pedidos completos a un único `Cobro` emitido por el responsable)*.
- **`RFD-04.5`**: **Consultar historial de cobros y saldos adeudados**.

### RFG-05: Gestionar Turno de Caja y Movimientos de Efectivo *(Transacción)*
- **`RFD-05.1`**: **Abrir turno de caja** *(registra `fecha`, `fechaHoraInicio`, `efectivoInicial` contado y `empleadoApertura`)*.
- **`RFD-05.2`**: **Registrar movimiento manual de caja** *(egresos operativos por insumos menores, retiros, reposición de cambio o devoluciones en efectivo por garantía/anulación mediante `MovimientoCaja` → `TipoMovimientoCaja` y enlace `0..1` a `Cobro`)*.
- **`RFD-05.3`**: **Consultar turno de caja vigente, cobros digitales y movimientos de efectivo**.
- **`RFD-05.4`**: **Realizar arqueo y cerrar turno de caja (Sobre Digital)** *(registra `efectivoCierre` contado, `fechaHoraCierre` y `empleadoCierre`, calculando automáticamente `calcularTotalEfectivoCobros()`, `calcularTotalesDigitales()`, `calcularEfectivoEsperado()` y `calcularDiferenciaArqueo()`)*.

### RFG-06: Brindar Información de Gestión y Control Administrativo *(Generación de Informes MIS)*
- **`RFD-06.1`**: **Consultar tablero operativo y financiero en tiempo real** *(vista rápida PC/celular: estado de turno de caja, recaudación efectivo vs. digital, pedidos del día, pedidos listos en estantería, alertas +10/+30 días y suscripciones próximas a vencer)*.
- **`RFD-06.2`**: **Emitir reporte de ventas por servicio y categoría** *(por período diario, semanal, mensual o anual, discriminando base, adicionales y estadías)*.
- **`RFD-06.3`**: **Emitir reporte de arqueos y movimientos de caja** *(resumen histórico de turnos cerrados, egresos y diferencias de arqueo)*.
- **`RFD-06.4`**: **Emitir informe de clientes con deuda pendiente, estadías vencidas y suscripciones**.

### RFG-07: Administrar Empleados, Usuarios, Roles y Sesiones *(Soporte y Seguridad)*
- **`RFD-07.1`**: **Registrar empleado y asignar usuario/rol** *(alta de `Empleado` con datos personales, `Rol` y vínculo `Usuario`)*.
- **`RFD-07.2`**: **Modificar datos, permisos o registrar baja lógica de empleado/usuario** *(`Empleado.registrarBaja()`, `Usuario.registrarBaja()`)*.
- **`RFD-07.3`**: **Consultar empleados y usuarios registrados**.
- **`RFD-07.4`**: **Iniciar sesión** *(valida credenciales `Usuario.autenticar()`, verifica `esActivo()` y abre `Sesion` vinculada al `Empleado` operativo)*.
- **`RFD-07.5`**: **Cerrar sesión** *(`Sesion.finalizar()`)*.
- **`RFD-07.6`**: **Modificar contraseña de usuario**.

---

## 5. Alcance Diferido (Fase 2) y Fuera de Modelado

- **Fase 2 (Extensiones Proyectadas sobre el mismo Núcleo):**
  - `RFG-08`: **Gestionar Facturación Electrónica ARCA (ex-AFIP)** *(configuración fiscal y emisión bajo demanda de comprobantes con CAE/QR desde `Cobro`)*.
  - `RFG-09`: **Gestionar Delivery y Repartidor Tercerizado** *(solicitudes retiro/entrega, ruta sugerida y rendición de vueltos/comisiones desde `PedidoServicio`)*.
  - `RFG-10`: **Brindar Asistencia por Audios de WhatsApp y Voz** *(consulta rápida y carga asistida de novedades/gastos)*.
  - `RFG-11`: **Administrar Insumos, Sueldos y Combos Promocionales** *(compras a proveedores, liquidación de personal y combos tarifarios)*.
- **Fuera de Alcance / Fuera de Modelado:** multi-tenancy SaaS (`Negocio`, `SuperAdmin`, `tenant_{id}`), portal público de auto-tracking web (en Fase 1 se notifica por WhatsApp directo), reloj biométrico RRHH, pasarela de pago online embebida con webhooks, CAPTCHA/OAuth obligatorio.

---

## 6. Modelo de Casos de Uso Candidatos (Vista Esencial vs. Listado Completo)

Aplicando las reglas de **`DSI CONVENCIONES DE MODELADO V1-5` (pág. 4)** y **`ServLavado2025` (págs. 9–11)**:
- En el **Diagrama de Vista Esencial** solo se muestran los casos de uso que materializan directamente la esencia feliz del negocio (de cada grupo ABMC únicamente el **`Registrar...`**, sin `Modificar`, `Dar de baja`, `Consultar` mantenedores, sin cancelaciones ni excepciones, sin `Iniciar sesión`, y sin actores secundarios de hardware/software).
- En la tabla siguiente se detalla el **Listado Completo de Funcionalidad Candidata** indicando qué CU integra la Vista Esencial.

| ID | Nombre del Caso de Uso | Categoría | ¿Vista Esencial? | Actores (`AP` / `AS`) | RFG / RFD Asociado |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `CU-01` | **Registrar Cliente** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-01.1` |
| `CU-02` | Modificar Datos de Cliente | Soporte | No | `AP`: Empleada / Adm | `RFD-01.2` |
| `CU-03` | Consultar Clientes y Saldos | Soporte | No | `AP`: Empleada / Adm | `RFD-01.3` |
| `CU-04` | Registrar Baja de Cliente | Soporte | No | `AP`: Administradora | `RFD-01.4` |
| `CU-05` | Gestionar Habilitación Pago Mensual | Soporte | No | `AP`: Administradora | `RFD-01.5` |
| `CU-06` | **Registrar Categoría de Servicio** | Soporte | **Sí** *(ABMC)* | `AP`: Administradora | `RFD-02.1` |
| `CU-07` | Modificar / Consultar Categoría de Servicio | Soporte | No | `AP`: Administradora | `RFD-02.2`, `02.3` |
| `CU-08` | **Registrar Servicio** | Soporte | **Sí** *(ABMC)* | `AP`: Administradora | `RFD-02.4` |
| `CU-09` | Actualizar Precio / Modificar Servicio | Soporte | No | `AP`: Administradora | `RFD-02.5` |
| `CU-10` | Consultar / Dar de Baja Servicio | Soporte | No | `AP`: Empleada / Adm | `RFD-02.6`, `02.7` |
| `CU-11` | **Registrar Plan de Suscripción** | Soporte | **Sí** *(ABMC)* | `AP`: Administradora | `RFD-02.8` |
| `CU-12` | Modificar / Dar de Baja Plan de Suscripción | Soporte | No | `AP`: Administradora | `RFD-02.9` |
| `CU-13` | **Registrar Pedido de Servicio** | Esencial | **Sí** | `AP`: Empleada / Adm (`AS`: Impresora Térmica) | `RFD-03.1`, `03.2` |
| `CU-14` | Emitir / Reimprimir Comprobante y QR | Soporte | No | `AP`: Empleada (`AS`: Impresora Térmica) | `RFD-03.2` |
| `CU-15` | Consultar Pedidos de Servicio | Esencial/Sop | No *(filtros)* | `AP`: Empleada / Adm | `RFD-03.3` |
| `CU-16` | **Registrar Pedido Listo para Retirar** | Esencial | **Sí** | `AP`: Empleada (`AS`: Servicio WhatsApp) | `RFD-03.4` |
| `CU-17` | Controlar Plazo de Retiro y Estadía *(Autom.)* | Esencial | No *(temp.)* | `AP`: Temporizador (Reloj) | `RFD-03.5` |
| `CU-18` | **Registrar Entrega de Pedido** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-03.6` |
| `CU-19` | Registrar Imposibilidad de Lavado / Anulación | Esencial | No *(excepc.)* | `AP`: Empleada / Adm | `RFD-03.7` |
| `CU-20` | **Registrar Suscripción de Cliente** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-04.1` |
| `CU-21` | Consultar Suscripciones y Cupos | Soporte | No | `AP`: Empleada / Adm | `RFD-04.2` |
| `CU-22` | **Registrar Cobro de Pedido Individual** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-04.3` |
| `CU-23` | **Registrar Cobro Agrupado Mensual** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-04.4` |
| `CU-24` | Consultar Cobros y Deuda Pendiente | Soporte | No | `AP`: Empleada / Adm | `RFD-04.5` |
| `CU-25` | **Abrir Turno de Caja** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-05.1` |
| `CU-26` | **Registrar Movimiento Manual de Caja** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-05.2` |
| `CU-27` | Consultar Caja y Movimientos de Turno | Soporte | No | `AP`: Empleada / Adm | `RFD-05.3` |
| `CU-28` | **Cerrar Turno de Caja (Arqueo Digital)** | Esencial | **Sí** | `AP`: Empleada / Adm | `RFD-05.4` |
| `CU-29` | Consultar Tablero Operativo / Gerencial | Esencial | **Sí** *(rep.)* | `AP`: Administradora | `RFD-06.1` |
| `CU-30` | **Emitir Reporte de Ventas por Servicio/Período** | Esencial | **Sí** *(rep.)* | `AP`: Administradora | `RFD-06.2` |
| `CU-31` | **Emitir Reporte de Arqueos, Caja y Deuda/Estadía** | Esencial | **Sí** *(rep.)* | `AP`: Administradora | `RFD-06.3`, `06.4` |
| `CU-32` | **Registrar Empleado y Usuario** | Soporte | No *(segur.)* | `AP`: Administradora | `RFD-07.1`–`07.3` |
| `CU-33` | Iniciar / Cerrar Sesión y Cambiar Contraseña | Soporte | No *(genér.)* | `AP`: Usuario *(Abstracto)* | `RFD-07.4`–`07.6` |

---

## 7. Requerimientos No Funcionales (`RNF`) — ISO/IEC 25010 & Sommerville

Siguiendo la regla de **`RNF ISO 25000 con ejemplos.pdf` (diap. 6)** —*"especificarse de manera objetiva y verificable"*— y el formato de **`2026 DSI Bolsines ERS V1-2.pdf` (pág. 14)**:

| Nro. | Nombre | Clasificación (ISO 25010 / Sommerville) | Descripción Objetiva y Verificable | Justificación (Impacto en Diseño / Arquitectura) |
| :--- | :--- | :--- | :--- | :--- |
| **RNF-01** | **Web App Responsive (PC + Móvil)** | Portabilidad *(Adaptabilidad)* · Producto | Interfaz web usable sin desplazamiento horizontal desde resolución de mostrador (`1366×768` / `1920×1080`) hasta móvil (`360×640`) en Chrome/Edge/Android actualizados. | Exige arquitectura web Next.js + Tailwind responsive con diseño *mobile-first* para el tablero de Lorena y operación desde PC en mostrador. |
| **RNF-02** | **Operación Mostrador "Fricción Cero"** | Usabilidad *(Operabilidad / Protección errores)* · Producto | Cargar un pedido estándar (seleccionar/crear cliente, añadir servicios/adicionales e imprimir ticket) debe completarse en **≤ 3 pasos de pantalla**, sin cálculos manuales del operador y con bloqueo automático de entrega impaga salvo habilitación mensual. | Condiciona el diseño UI/UX de mostrador (botones grandes, alto contraste, cálculo reactivo en pantalla, confirmación explícita antes de anular/cerrar caja). |
| **RNF-03** | **Eficiencia de Respuesta y Escaneo** | Eficiencia de Desempeño *(Comportamiento temporal)* · Producto | El **95% (`p95`)** de las lecturas/transiciones por escaneo de `codigoQR` y altas de `PedidoServicio`/`Cobro` en red local debe completarse en **≤ 1 segundo**, soportando al menos 5 operadores concurrentes sin bloqueo. | Requiere consultas indexadas por `codigoQR`, `numeroPedido` y estado actual, cálculo de totales directo sobre entidades cargadas y transacciones BD cortas. |
| **RNF-04** | **Impresión Térmica Estandarizada** | Compatibilidad *(Interoperabilidad Hardware)* · Producto | Los comprobantes de pedido, talones/etiquetas con `codigoQR` y resúmenes de turno deben maquetarse para ancho térmico estándar (`58 mm` / `80 mm`) manteniendo legible el código QR sin recorte. | Requiere plantillas CSS de impresión `@media print` / generador de ticket dedicado desacoplado de las vistas de administración. |
| **RNF-05** | **Integridad Contable Dual (Efectivo vs. Digital)** | Fiabilidad *(Madurez)* + ISO 25012 Calidad de Datos · Producto | El 100% de los `MovimientoCaja` registrados en `TurnoCaja` deben corresponder a efectivo físico (`FormaPago.impactaCajaFisica() == true` o movimientos manuales); pagos por QR/Transferencia/Posnet, consumos de suscripción y entregas con pago mensual no deben alterar el saldo físico esperado hasta su cobro en efectivo. | Exige encapsular el arqueo y cálculo en métodos de dominio (`TurnoCaja`, `Cobro`, `PedidoServicio`) dentro de transacciones ACID Sequelize (`commit`/`rollback`). |
| **RNF-06** | **Seguridad de Acceso, Sesiones y Credenciales** | Seguridad *(Autenticidad / Confidencialidad / Responsabilidad)* · Producto | Toda operación de mostrador/administración requiere `Sesion` vigente; las contraseñas se almacenan irreversiblemente con `bcrypt` (factor ≥ 10), la autorización aplica control estricto por `Rol` (`ADMIN`, `EMPLEADA`), y el `Empleado` responsable se deriva estrictamente desde la `Sesion` autenticada en servidor (prohibido aceptar o confiar en `empleadoId` enviado en `req.body` para prevenir suplantación/IDOR). | Obliga a validar vigencia de `Sesion` en BD y resolver el `Empleado` activo por `usuarioId` dentro de `auth.middleware` + `role.middleware` (inyectando `empleadoId` y `rol` verificados en `req`) antes de ejecutar controladores/gestores. |
| **RNF-07** | **Tolerancia a Fallos y Degradación Segura** | Fiabilidad *(Tolerancia a fallos / Recuperación)* · Organización | La recepción, cobranza y cierre de caja en mostrador debe continuar operando al **100%** aun cuando fallen servicios externos no bloqueantes (WhatsApp, conexión al WS de ARCA en Fase 2 o errores temporales de impresora). | Requiere desacoplar integraciones externas mediante adaptadores (*Adapter*) con manejo de contingencia sin bloquear el flujo principal transaccional. |
| **RNF-08** | **Arquitectura Monolito Modular y Testabilidad** | Mantenibilidad *(Modularidad / Capacidad de ser probado)* · Organización | El backend debe estructurarse en módulos por subdominio de negocio sin dependencias circulares (`auth`, `clientes`, `servicios`, `suscripciones`, `pedidos`, `cobros`, `caja`, `reportes`) con suite automatizada ejecutable offline en memoria (SQLite `:memory:`) cubriendo reglas críticas. | Fundamenta la separación en capas (`Routes → Middlewares → Controllers → Services → Models`) e inyección/configuración dual PostgreSQL (Neon) + SQLite en tests. |
| **RNF-09** | **Control Automático Diario de Estadías (10/30 días)** | Fiabilidad / Compatibilidad temporal · Organización | La evaluación de estadías vencidas debe ejecutarse de forma idempotente al menos 1 vez cada 24 h sin duplicar el renglón `Estadía tardía` sobre un mismo pedido. | Requiere un job/tarea programada diaria desacoplada que invoque `PedidoServicio.validarEstadia()` verificando existencia previa del servicio de penalidad. |
| **RNF-10** | **Normativa Fiscal ARCA y Resguardo Criptográfico *(Fase 2)*** | Externos *(Legal/Regulatorio)* + Seguridad · Externos | Emisión electrónica conforme a **WSAA** (PKCS#7, caché TA 12 h), **WSFEv1** y **RG 5616/2024** (`CondicionIVAReceptorId`, Factura C sin array IVA, QR oficial ARCA), con claves `.key` cifradas en reposo mediante **AES-256-GCM**. | Impone aislar un futuro módulo `facturacion` ligado únicamente a `Cobro` (sin ensuciar pedidos en Fase 1) y prever bóveda cifrada de credenciales fiscales. |

---

## 8. Matriz de Trazabilidad Bidireccional (IEEE Std. 830-1998)

### 8.1 Trazabilidad Hacia Atrás (`Estudio Inicial v0.7` → `RFG / RNF / RN`)

| Origen en [01-estudio-inicial.md](./01-estudio-inicial.md) | Requerimientos Funcionales (`RFG`/`RFD`) | RNF y Reglas de Negocio |
| :--- | :--- | :--- |
| **Problema P1:** Descuadres recurrentes de caja (efectivo vs. Posnet/QR/transferencia y gastos en sobres) | `RFG-04` (`RFD-04.3..04.5`), `RFG-05` (`RFD-05.1..05.4`), `RFG-06` (`RFD-06.3`) | `RNF-05`, `RN-04`, `RN-07` |
| **Problema P2:** Riesgo de prendas mezcladas entre varias máquinas con papel duplicado | `RFG-03` (`RFD-03.1`, `03.2`, `03.3`, `03.4`) | `RNF-03`, `RNF-04`, `RN-01` |
| **Problema P3:** Sobrecarga mental sobre la administradora (Lorena) | `RFG-02`, `RFG-06` (`RFD-06.1..06.4`), `RFG-01` (`RFD-01.5`) | `RNF-01`, `RNF-09` |
| **Problema P4:** Barrera tecnológica en personal habituado al papel | `RFG-03` (`RFD-03.1`, `03.4`, `03.6`), `RFG-04` (`RFD-04.3`) | `RNF-02`, `RNF-03`, `RNF-04` |
| **Problema P5:** Falta de trazabilidad clara de ingresos, egresos y qué empleada los registró | `RFG-05` (`RFD-05.2`, `05.4`), `RFG-07` (`RFD-07.1..07.5`) | `RNF-06`, `RN-04` |
| **Problema P6:** Olvidos de retiro y seguimiento manual de plazos (10 y 30 días) | `RFG-03` (`RFD-03.4`, `03.5`), `RFG-06` (`RFD-06.1`, `06.4`) | `RNF-07`, `RNF-09`, `RN-02` |
| **Problema P7:** Adicionales de precio irregulares (`desmanchado`, `quitar olor`, `urgencia`) | `RFG-02` (`RFD-02.1`, `02.4..02.6`), `RFG-03` (`RFD-03.1`), `RFG-06` (`RFD-06.2`) | `RN-08` |
| **Oportunidades O1–O4 + Políticas comerciales:** Suscripciones 30 días, pago mensual, valijas diarias, garantía `$0` | `RFG-01` (`RFD-01.3`, `01.5`), `RFG-02` (`RFD-02.8`), `RFG-03` (`RFD-03.7`), `RFG-04` (`RFD-04.1..04.4`) | `RN-03`, `RN-05`, `RN-06`, `RN-07` |
| **Expansión futura (ARCA, Delivery, Voz, Insumos)** | `RFG-08` a `RFG-11` *(Fase 2)* | `RNF-07`, `RNF-08`, `RNF-10`, `RN-09` |

### 8.2 Trazabilidad Hacia Adelante (`RFG / RFD` → `CU` → `MODP v8082` → `Módulo Back`)

| RFG / RFD | Casos de Uso | Clases y Métodos del MODP (`v8082`) | Módulo Backend (`ARQ-01`) |
| :--- | :--- | :--- | :--- |
| **`RFG-01`** (`01.1..01.5`) | `CU-01`..`CU-05` | `Cliente` (`crear()`, `habilitarPagoMensual()`, `revocarPagoMensual()`, `conocerSuscripcionVigente()`, `mostrarPedidosImpagos()`, `calcularSaldoAdeudado()`, `registrarBaja()`) | `clientes` |
| **`RFG-02`** (`02.1..02.9`) | `CU-06`..`CU-12` | `CategoriaServicio` (`crear()`, `mostrarDatos()`), `Servicio` (`crear()`, `actualizarPrecio()`, `conocerCategoria()`, `registrarBaja()`), `PlanSuscripcion` (`crear()`, `actualizarPrecio()`, `conocerDetalles()`, `registrarBaja()`), `DetallePlanSuscripcion` (`crear()`, `mostrarDetalle()`, `conocerServicio()`) | `servicios`, `suscripciones` |
| **`RFG-03`** (`03.1..03.7`) | `CU-13`..`CU-19` | `PedidoServicio` (`crear()`, `agregarDetalle()`, `calcularTotalBruto()`, `calcularTotalACobrar()`, `calcularSaldoPendiente()`, `conocerEstadoActual()`, `cambiarEstado()`, `registrarListoParaRetirar()`, `validarEstadia()`, `registrarEntrega()`, `registrarAnulacion()`), `DetallePedido` (`crear()`, `modificarCantidad()`, `calcularSubtotalBruto()`, `calcularSubtotalACobrar()`, `registrarImposibilidadLavado()`, `restituirCupoSuscripcion()`), `CambioEstadoPedido` (`crear()`, `finalizar()`, `esActual()`, `conocerEstado()`, `conocerEmpleado()`), `EstadoPedido` (`mostrarDatos()`) | `pedidos` |
| **`RFG-04`** (`04.1..04.5`) | `CU-20`..`CU-24` | `SuscripcionCliente` (`crear()`, `calcularFechaVencimiento()`, `estaVigente(fecha)`, `consultarDisponibilidad()`), `DetalleSuscripcion` (`crear()`, `calcularCantidadDisponible()`, `restituirCupo()` *(+ métodos a reubicar desde `SuscripcionCliente`)*), `Cobro` (`crear()`, `calcularVuelto()`, `esEfectivo()`, `conocerFormaPago()`, `conocerCliente()`, `conocerResponsable()`), `FormaPago` (`impactaCajaFisica()`), `PedidoServicio.asignarCobro(cobro)` / `estaPago()` | `suscripciones`, `cobros` |
| **`RFG-05`** (`05.1..05.4`) | `CU-25`..`CU-28` | `TurnoCaja` (`abrirTurno()`, `cerrarTurno()`, `registrarCobro(cobro)`, `registrarMovimiento()`, `calcularTotalEfectivoCobros()`, `calcularTotalesDigitales()`, `calcularEfectivoEsperado()`, `calcularDiferenciaArqueo()`, `estaAbierto()`), `MovimientoCaja` (`crear()`, `conocerTipoMovimiento()`, `conocerCobro()`, `esIngreso()`), `TipoMovimientoCaja` (`esIngreso()`, `mostrarDatos()`) | `caja` |
| **`RFG-06`** (`06.1..06.4`) | `CU-29`..`CU-31` | Consultas de agregación y proyección de lectura sobre `TurnoCaja`, `MovimientoCaja`, `PedidoServicio`, `DetallePedido`, `Servicio`, `CategoriaServicio`, `Cliente`, `SuscripcionCliente` | `reportes` |
| **`RFG-07`** (`07.1..07.6`) | `CU-32`..`CU-33` | `Empleado` (`crear()`, `mostrarDatos()`, `conocerRol()`, `registrarBaja()`, `conocerUsuario()`), `Rol` (`crear()`, `mostrarDatos()`), `Usuario` (`crear()`, `autenticar()`, `esActivo()`, `registrarBaja()`), `Sesion` (`crear()`, `finalizar()`, `esVigente()`, `conocerUsuario()`) | `auth` |

### 8.3 Trazabilidad de Máquina de Estados `PedidoServicio` *(Página 2 MODP ↔ CU ↔ RFD ↔ RN)*

| Evento / Método en `PedidoServicio` | Transición (`EstadoPedido`) | Guarda / Condición | Caso de Uso / RFD | Regla |
| :--- | :--- | :--- | :--- | :--- |
| `crear()` | `Inicial` → `Recibido / En local` | `1..* DetallePedido`, `Empleado (1)` | `CU-13` / `RFD-03.1` | `RN-01`, `RN-05`, `RN-08` |
| `registrarListoParaRetirar()` | `Recibido / En local` → `Listo para retirar` | Al menos 1 detalle procesado | `CU-16` / `RFD-03.4` | `RN-01` |
| `validarEstadia()` | `Listo para retirar` → `Listo para retirar` | `dias >= 10` (agrega `DetallePedido` `Estadía tardía`); `dias >= 30` (habilita donación) | `CU-17` / `RFD-03.5` | `RN-02` |
| `registrarEntrega()` | `Listo para retirar` → `Entregado` *(Final)* | `[saldoPendiente == 0 \|\| cliente.habilitadoPagoMensual]` | `CU-18` / `RFD-03.6` | `RN-01`, `RN-07` |
| `registrarAnulacion()` | `Recibido / En local` → `Anulado / Devuelto` *(Final)* | `[cancelacion previa \|\| imposibilidad lavado]` | `CU-19` / `RFD-03.7` | `RN-03` |
| `registrarAnulacion()` | `Listo para retirar` → `Anulado / Devuelto` *(Final)* | `[garantia calidad \|\| donacion >= 30d]` | `CU-19` / `RFD-03.7` | `RN-02`, `RN-03` |

---

## 9. Cierre de Consistencia del MODP (`v8082`) Antes de Implementar Sprint 0.5

Como parte de la actividad de **Validación de Consistencia (`ASI Un4-Parte 7`)**, quedan registradas las 4 correcciones puntuales detectadas sobre la versión `v8082` del diagrama MODP antes de congelar los modelos Sequelize:
1. **Mover `consumirCupo(cantidad)`, `conocerServicio()` y `esDeServicio(servicio)`** desde `SuscripcionCliente` hacia **`DetalleSuscripcion`** *(que conoce a `Servicio` y controla `cantidadIncluida`/`cantidadUsada`)*, parametrizando `restituirCupo(cantidad)` y dejando en `SuscripcionCliente` métodos coordinadores por servicio (`buscarDetallePorServicio`, `consumirCupo(servicio, cantidad)`, `restituirCupo(servicio, cantidad)`).
2. **Definir dónde vive `Rol`:** quitar `Cliente -> Rol (1)` en Fase 1 (o mover `Rol` hacia `Usuario` si se comparte en Fase 2), ya que los clientes de mostrador sin cuenta web se clasifican mediante `tipoCliente` y no por perfil de seguridad.
3. **Completar navegabilidad y resolución segura desde `Sesion`:** agregar `PedidoServicio -> Cliente (1)` (`conocerCliente()`), `Cliente.estaHabilitadoPagoMensual()` / `agregarPedido()`, y evaluar `MovimientoCaja -> Empleado (1)` para egresos en turnos rotativos. Para resolver qué `Empleado` está operando al abrir caja o crear un pedido sin acoplar `Usuario -> Empleado` (manteniendo `Usuario` desacoplado para `Cliente 0..1 -> Usuario` en Fase 2), en **Análisis/Diseño (`DSI`)** los casos de uso consultan a la capa de `Sesion` (`Sesion.conocerUsuario()` + búsqueda en `Empleado` mediante `*esTuUsuario(usuario)`, o `obtenerEmpleadoLogueado()` en el servicio/middleware de sesión), derivando `empleadoId` siempre en servidor y nunca desde `req.body`.
4. **Higiene de tipos y atributos:** homogeneizar `date` → `DateTime` en `PedidoServicio` y `MovimientoCaja`, restaurar `activo: Boolean` (o `fechaBaja`) en `Empleado` para respaldar `registrarBaja()`, agregar `: String` a `Empleado.telefono`, y quitar espacio final en `"Sesion "`.
