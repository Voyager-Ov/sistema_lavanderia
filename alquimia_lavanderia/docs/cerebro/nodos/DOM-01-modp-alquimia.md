---
id: DOM-01
titulo: MODP Oficial Fase 1 y Maquina de Estados (Lucidchart v8082)
tipo: dominio
sprint: 0
epica: Definicion Base
asignee: Octavio
estado: En Progreso
tags: [modp, dominio, uml, maquina-estados, fase-1, asi, dsi]
depende_de: [EST-00, EST-01, EST-02, OBJ-01, REF-01]
conectado_con: [REQ-01, ARQ-01, ROAD-01]
archivos_back:
  - back/src/models/index.js
  - back/src/constants/domain.constant.js
  - back/src/constants/roles.constant.js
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

# DOM-01 — MODP Oficial de Fase 1 y Máquina de Estados (`PedidoServicio`)

- **Diagrama Oficial (Lucidchart `v8082`):** https://lucid.app/lucidchart/7a022e2f-7168-4073-a27f-147052ab8850/edit *(Página 1: MODP · Página 2: Máquina de Estados UML — `PedidoServicio`)*
- **Documentos Alineados:** [01-estudio-inicial.md](../../01-estudio-inicial.md) *(v0.8)* · [02-plan-de-solucion.md](../../02-plan-de-solucion.md) *(v1.4)* · [03-roadmap-y-arquitectura.md](../../03-roadmap-y-arquitectura.md) *(v1.3)* · [04-especificacion-requerimientos-trazabilidad.md](../../04-especificacion-requerimientos-trazabilidad.md) *(v1.0)* · [[REF-01-fuentes-catedra-asi-dsi]] · [[REQ-01-especificacion-rfg-rnf]]

## 1. Las 20 Clases del Modelo de Dominio (Fase 1 — `v8082`)

1. **Identidad, Sesión, Personal y Clientes:** `Rol`, `Usuario` (`email`, `passwordHash`, `activo`), `Sesion` (`fechaHoraInicio`, `fechaHoraFin`, `usuario`), **`Empleado`** (`nombre`, `apellido`, `direccion`, `dni`, `telefono`, `rol`, `usuario` — participante operativo de pedidos, estados, cobros y turnos de caja, desacoplado de las credenciales de `Usuario`) y `Cliente` *(incluye `habilitadoPagoMensual` y `tipoCliente`; vínculo `usuario [0..1]` proyectado para Portal/Notificaciones en Fase 2)*.
2. **Catálogo, Adicionales y Estadía Tardía:** `CategoriaServicio`, `Servicio` *(precios históricos preservados mediante `DetallePedido.precioUnitario`, sin tabla `HistorialPrecioServicio`; incluye categoría específica de adicionales como **Desmanchado**, **Quitar olor** y **Urgencia** con cantidad modificable en `DetallePedido`, más categoría/servicio específico **Estadía tardía**)*.
3. **Suscripciones de 30 Días (con Snapshot):** `PlanSuscripcion` ◆── `1..*` `DetallePlanSuscripcion`, y `SuscripcionCliente` ◆── `1..*` `DetalleSuscripcion` *(congelan `duracionDias`, `montoTotal`, `servicio` y `cantidadIncluida` al contratar mediante `Cobro [1]`)*.
4. **Pedidos y Trazabilidad Operativa:** `PedidoServicio` ◆── `1..*` `DetallePedido` y `PedidoServicio` ◆── `1..*` `CambioEstadoPedido` → `EstadoPedido` *(con responsable `Empleado`)*.
5. **Cobros y Caja Dual:** `Cobro` → `FormaPago` + `Cliente` + `responsable: Empleado`, `TurnoCaja` (`empleadoApertura` `1`, `empleadoCierre` `0..1`, `Cobro`), `TurnoCaja` ◆── `0..*` `MovimientoCaja` → `TipoMovimientoCaja` y `MovimientoCaja` → `Cobro [0..1]`.

### Checklist de Pulido Detectado en `v8082` (antes de Sprint 0.5)
- Reubicar `consumirCupo(cantidad)`, `conocerServicio()` y `esDeServicio(servicio)` de `SuscripcionCliente` → `DetalleSuscripcion`, dejando en `SuscripcionCliente` los delegadores (`crearDetalles()`, `buscarDetallePorServicio(servicio)`, `consumirCupo(servicio, cantidad)`, `restituirCupo(servicio, cantidad)`).
- Resolver `Cliente -> Rol (1)` (`Rol` en `Usuario` o solo en `Empleado` si Fase 1 no tiene clientes logueados). Para resolver qué `Empleado` está operando al abrir caja o crear un pedido sin acoplar `Usuario -> Empleado` (reservando `Usuario` limpio para `Cliente 0..1 -> Usuario` en Fase 2), los casos de uso consultan a la capa de `Sesion` (`conocerUsuario()` + `Empleado.*esTuUsuario(usuario)` o resolución server-side en `auth.middleware`), sin confiar nunca en `empleadoId` enviado por el cliente.
- Agregar relación/método `PedidoServicio -> Cliente (1)` (`conocerCliente()`), `Cliente.estaHabilitadoPagoMensual()` / `agregarPedido()`, y `MovimientoCaja -> Empleado (1)` para trazabilidad de egresos por turno compartido.
- Homogeneizar tipos `date` → `DateTime` (`PedidoServicio`, `MovimientoCaja`), restaurar `- activo: Boolean` (o `fechaBaja`) en `Empleado` para respaldar `registrarBaja()`, y quitar espacio final en `"Sesion "`.

## 2. Decisiones Cerradas de Reglas de Negocio (`RN-01` a `RN-09`)

- **Cobro `0..1` por `PedidoServicio` (`RN-07`):** sin `DetalleCobro` ni pagos parciales fraccionados en Fase 1 (`0` cuando cubre suscripción o queda pendiente mensual; `1` al saldar individualmente o agrupado en un único `Cobro` por pedidos completos).
- **Adicionales por Categoría y Cantidad Editable (`RN-08`):** tratamientos (*Desmanchado*, *Quitar olor*, *Urgencia*) se cargan como `DetallePedido` apuntando a `Servicio`, pudiendo ajustar la `cantidad` según prendas o intensidad requerida.
- **Estadía Tardía (`RN-02`):** `validarEstadia()` sobre `Listo para retirar` con ≥ 10 días agrega un `DetallePedido` del servicio específico **Estadía tardía** (categoría dedicada) sumando la sanción en `calcularTotalACobrar()`; a los ≥ 30 días habilita cierre por donación.
- **Garantía de Calidad (`RN-03`):** `registrarImposibilidadLavado()` (`noLavado`) o `registrarAnulacion()` bonifica (`$0`), restituye cupo en `DetalleSuscripcion` y genera devolución en `MovimientoCaja` si estaba pago.
- **Autenticación Desacoplada (`Usuario`/`Sesion`/`Rol` + `Empleado`):** login mediante `Usuario` + `Sesion`, mientras la operación del local se traza a `Empleado` (`PedidoServicio`, `CambioEstadoPedido`, `Cobro`, `TurnoCaja`).

## 3. Máquina de Estados UML — `PedidoServicio` (Página 2)

```mermaid
stateDiagram-v2
    [*] --> Recibido: crear()
    Recibido --> ListoParaRetirar: registrarListoParaRetirar()
    ListoParaRetirar --> ListoParaRetirar: validarEstadia() [>=10d estadía tardía / >=30d donación]
    ListoParaRetirar --> Entregado: registrarEntrega() [saldoPendiente == 0 || cliente.habilitadoPagoMensual]
    Recibido --> AnuladoDevuelto: registrarAnulacion() [cancelacion previa || imposibilidad lavado]
    ListoParaRetirar --> AnuladoDevuelto: registrarAnulacion() [garantia calidad || donacion >= 30d]
    Entregado --> [*]
    AnuladoDevuelto --> [*]
```
