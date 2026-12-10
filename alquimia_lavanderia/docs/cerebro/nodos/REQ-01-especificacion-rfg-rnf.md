---
id: REQ-01
titulo: Especificacion de Requerimientos (RFG, RNF) y Trazabilidad Bidireccional
tipo: historia
sprint: 0
epica: Ingenieria de Requerimientos (ASI / DSI)
asignee: Octavio
estado: Completado
tags: [rfg, rfd, rnf, casos-de-uso, trazabilidad, ieee830, iso25000, sommerville]
depende_de: [EST-00, EST-01, EST-02, OBJ-01, REF-01, DOM-01]
conectado_con: [ARQ-01, ROAD-01]
archivos_back: []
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

# REQ-01 — Especificación de Requerimientos (`RFG`/`RFD`/`RNF`) y Trazabilidad Bidireccional

- **Documento Maestro:** [04-especificacion-requerimientos-trazabilidad.md](../../04-especificacion-requerimientos-trazabilidad.md) *(v1.0)*
- **Marcos Aplicados:** [[REF-01-fuentes-catedra-asi-dsi]] *(UTN-FRC ASI `Un2-Parte 5`, `Un4-Parte 1/6/7`, `ServLavado2025` + DSI `Convenciones v1.5`, `ISO/IEC 25000`, `Bolsines ERS v1.2`)*
- **Modelo de Dominio Trazado:** [[DOM-01-modp-alquimia]] *(`MODP v8082`, 20 clases con `Empleado` y `Sesion`)*

## Resumen del Contenido Trazable

1. **7 RFG de Fase 1 + 4 RFG diferidos a Fase 2:** redactados bajo regla `Administrar` (ABMC) / `Gestionar` (Transacción) / `Brindar información / Emitir reporte` (MIS) y desagregados atómicamente en **RFD 1 a 1** con verbo en infinitivo.
2. **33 Casos de Uso Candidatos (`CU-01`..`CU-33`):** distinguiendo **Vista Esencial** vs. soporte/excepciones/temporales, sin ABMC libre sobre la clase predeterminada `EstadoPedido`.
3. **10 Requerimientos No Funcionales Verificables (`RNF-01`..`RNF-10`):** clasificados simultáneamente por **ISO/IEC 25010** y **Sommerville** (*Producto / Organización / Externos*) con justificación arquitectónica.
4. **3 Matrices de Trazabilidad + Tabla RNF:** hacia atrás (`01-estudio-inicial.md v0.7`), hacia adelante (`RFG/RFD` → `CU` → `MODP` → módulos [[ARQ-01-monolito-modular-express]]) y transición de estados de `PedidoServicio`, más la tabla verificable de `RNF`.
