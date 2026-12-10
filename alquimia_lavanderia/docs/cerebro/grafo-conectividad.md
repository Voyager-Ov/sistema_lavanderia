# Grafo de Conectividad - Segundo Cerebro (Alquimia Lavandería)

- **Nodos indexados:** 9
- **Aristas indexadas:** 47
- **Nodos aislados:** 0
- **Referencias rotas:** 0

## Vista Global del Grafo

```mermaid
flowchart TD
    classDef inicio fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#92400e;
    classDef arquitectura fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e40af;
    classDef historia fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
    classDef external fill:#f8fafc,stroke:#94a3b8,stroke-dasharray: 4 4,color:#475569;
    node_ARQ_01["ARQ-01: Arquitectura Monolito Modular Express (DDS + Plan v1.4) - Completado"]:::arquitectura
    node_DOM_01["DOM-01: MODP Oficial Fase 1 y Maquina de Estados (Lucidchart v8082) - En Progreso"]:::historia
    node_EST_00["EST-00: Portada e Introduccion - Alquimia Lavanderia - Completado"]:::inicio
    node_EST_01["EST-01: Titulo 1 - Presentacion, Servicios y Objetivo - Completado"]:::inicio
    node_EST_02["EST-02: Titulo 2 - Dimensionamiento y Politicas - Completado"]:::inicio
    node_OBJ_01["OBJ-01: Objetivo y Lineamientos Tecnicos Acordados - Completado"]:::inicio
    node_REF_01["REF-01: Fuentes Oficiales de Catedra UTN-FRC (ASI y DSI) - Completado"]:::historia
    node_REQ_01["REQ-01: Especificacion de Requerimientos (RFG, RNF) y Trazabilidad Bidireccional - Completado"]:::historia
    node_ROAD_01["ROAD-01: Roadmap Tecnico, Migracion y Scrum Adaptado (Integrado en Plan v1.4) - En Progreso"]:::arquitectura
    node_ARQ_01 -->|"depende de"| node_OBJ_01
    node_ARQ_01 -->|"depende de"| node_DOM_01
    node_ARQ_01 -->|"depende de"| node_REQ_01
    node_ARQ_01 -.->|"conecta con"| node_ROAD_01
    node_ARQ_01 -.->|"conecta con"| node_REF_01
    node_DOM_01 -->|"depende de"| node_EST_00
    node_DOM_01 -->|"depende de"| node_EST_01
    node_DOM_01 -->|"depende de"| node_EST_02
    node_DOM_01 -->|"depende de"| node_OBJ_01
    node_DOM_01 -->|"depende de"| node_REF_01
    node_DOM_01 -.->|"conecta con"| node_REQ_01
    node_DOM_01 -.->|"conecta con"| node_ARQ_01
    node_DOM_01 -.->|"conecta con"| node_ROAD_01
    node_EST_00 -.->|"conecta con"| node_EST_01
    node_EST_00 -.->|"conecta con"| node_OBJ_01
    node_EST_00 -.->|"conecta con"| node_DOM_01
    node_EST_01 -->|"depende de"| node_EST_00
    node_EST_01 -.->|"conecta con"| node_EST_02
    node_EST_01 -.->|"conecta con"| node_OBJ_01
    node_EST_01 -.->|"conecta con"| node_DOM_01
    node_EST_02 -->|"depende de"| node_EST_01
    node_EST_02 -.->|"conecta con"| node_OBJ_01
    node_EST_02 -.->|"conecta con"| node_DOM_01
    node_OBJ_01 -->|"depende de"| node_EST_00
    node_OBJ_01 -->|"depende de"| node_EST_01
    node_OBJ_01 -->|"depende de"| node_EST_02
    node_OBJ_01 -.->|"conecta con"| node_DOM_01
    node_OBJ_01 -.->|"conecta con"| node_ARQ_01
    node_OBJ_01 -.->|"conecta con"| node_ROAD_01
    node_REF_01 -->|"depende de"| node_EST_00
    node_REF_01 -.->|"conecta con"| node_OBJ_01
    node_REF_01 -.->|"conecta con"| node_DOM_01
    node_REF_01 -.->|"conecta con"| node_ARQ_01
    node_REF_01 -.->|"conecta con"| node_ROAD_01
    node_REQ_01 -->|"depende de"| node_EST_00
    node_REQ_01 -->|"depende de"| node_EST_01
    node_REQ_01 -->|"depende de"| node_EST_02
    node_REQ_01 -->|"depende de"| node_OBJ_01
    node_REQ_01 -->|"depende de"| node_REF_01
    node_REQ_01 -->|"depende de"| node_DOM_01
    node_REQ_01 -.->|"conecta con"| node_ARQ_01
    node_REQ_01 -.->|"conecta con"| node_ROAD_01
    node_ROAD_01 -->|"depende de"| node_OBJ_01
    node_ROAD_01 -->|"depende de"| node_DOM_01
    node_ROAD_01 -->|"depende de"| node_REQ_01
    node_ROAD_01 -->|"depende de"| node_ARQ_01
    node_ROAD_01 -.->|"conecta con"| node_REF_01
```

## Vista Sprint 0

```mermaid
flowchart TD
    classDef inicio fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#92400e;
    classDef arquitectura fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e40af;
    classDef historia fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;
    classDef external fill:#f8fafc,stroke:#94a3b8,stroke-dasharray: 4 4,color:#475569;
    node_ARQ_01["ARQ-01: Arquitectura Monolito Modular Express (DDS + Plan v1.4) - Completado"]:::arquitectura
    node_DOM_01["DOM-01: MODP Oficial Fase 1 y Maquina de Estados (Lucidchart v8082) - En Progreso"]:::historia
    node_EST_00["EST-00: Portada e Introduccion - Alquimia Lavanderia - Completado"]:::inicio
    node_EST_01["EST-01: Titulo 1 - Presentacion, Servicios y Objetivo - Completado"]:::inicio
    node_EST_02["EST-02: Titulo 2 - Dimensionamiento y Politicas - Completado"]:::inicio
    node_OBJ_01["OBJ-01: Objetivo y Lineamientos Tecnicos Acordados - Completado"]:::inicio
    node_REF_01["REF-01: Fuentes Oficiales de Catedra UTN-FRC (ASI y DSI) - Completado"]:::historia
    node_REQ_01["REQ-01: Especificacion de Requerimientos (RFG, RNF) y Trazabilidad Bidireccional - Completado"]:::historia
    node_ROAD_01["ROAD-01: Roadmap Tecnico, Migracion y Scrum Adaptado (Integrado en Plan v1.4) - En Progreso"]:::arquitectura
    node_ARQ_01 -->|"depende de"| node_OBJ_01
    node_ARQ_01 -->|"depende de"| node_DOM_01
    node_ARQ_01 -->|"depende de"| node_REQ_01
    node_ARQ_01 -.->|"conecta con"| node_ROAD_01
    node_ARQ_01 -.->|"conecta con"| node_REF_01
    node_DOM_01 -->|"depende de"| node_EST_00
    node_DOM_01 -->|"depende de"| node_EST_01
    node_DOM_01 -->|"depende de"| node_EST_02
    node_DOM_01 -->|"depende de"| node_OBJ_01
    node_DOM_01 -->|"depende de"| node_REF_01
    node_DOM_01 -.->|"conecta con"| node_REQ_01
    node_DOM_01 -.->|"conecta con"| node_ARQ_01
    node_DOM_01 -.->|"conecta con"| node_ROAD_01
    node_EST_00 -.->|"conecta con"| node_EST_01
    node_EST_00 -.->|"conecta con"| node_OBJ_01
    node_EST_00 -.->|"conecta con"| node_DOM_01
    node_EST_01 -->|"depende de"| node_EST_00
    node_EST_01 -.->|"conecta con"| node_EST_02
    node_EST_01 -.->|"conecta con"| node_OBJ_01
    node_EST_01 -.->|"conecta con"| node_DOM_01
    node_EST_02 -->|"depende de"| node_EST_01
    node_EST_02 -.->|"conecta con"| node_OBJ_01
    node_EST_02 -.->|"conecta con"| node_DOM_01
    node_OBJ_01 -->|"depende de"| node_EST_00
    node_OBJ_01 -->|"depende de"| node_EST_01
    node_OBJ_01 -->|"depende de"| node_EST_02
    node_OBJ_01 -.->|"conecta con"| node_DOM_01
    node_OBJ_01 -.->|"conecta con"| node_ARQ_01
    node_OBJ_01 -.->|"conecta con"| node_ROAD_01
    node_REF_01 -->|"depende de"| node_EST_00
    node_REF_01 -.->|"conecta con"| node_OBJ_01
    node_REF_01 -.->|"conecta con"| node_DOM_01
    node_REF_01 -.->|"conecta con"| node_ARQ_01
    node_REF_01 -.->|"conecta con"| node_ROAD_01
    node_REQ_01 -->|"depende de"| node_EST_00
    node_REQ_01 -->|"depende de"| node_EST_01
    node_REQ_01 -->|"depende de"| node_EST_02
    node_REQ_01 -->|"depende de"| node_OBJ_01
    node_REQ_01 -->|"depende de"| node_REF_01
    node_REQ_01 -->|"depende de"| node_DOM_01
    node_REQ_01 -.->|"conecta con"| node_ARQ_01
    node_REQ_01 -.->|"conecta con"| node_ROAD_01
    node_ROAD_01 -->|"depende de"| node_OBJ_01
    node_ROAD_01 -->|"depende de"| node_DOM_01
    node_ROAD_01 -->|"depende de"| node_REQ_01
    node_ROAD_01 -->|"depende de"| node_ARQ_01
    node_ROAD_01 -.->|"conecta con"| node_REF_01
```
