---
id: HUB
titulo: Hub Central - Alquimia Lavandería
tipo: moc
sprint: 0
epica: Estudio Inicial
asignee: Octavio
estado: En Progreso
tags: [hub, moc, alquimia-lavanderia, second-brain, scrum, modp, dds]
depende_de: []
conectado_con: [EST-00, EST-01, EST-02, OBJ-01, DOM-01, ARQ-01, ROAD-01, REF-01, REQ-01]
---

# 🧠 Segundo Cerebro — Alquimia Lavandería

Base de conocimiento viva del proyecto de gestión para **Alquimia Lavandería**, construida paso a paso desde cero combinando **Scrum Adaptado** + **Modelado de Dominio MODP** + **DDS (Express / React)** + **`/second-brain-graph`**.

---

## 1. Documentos Maestros

- **Carpeta Google Drive (Raíz):** [Alquimia Lavandería - Documentación](https://drive.google.com/drive/folders/1LY1qES1AGJb79bIYHIh7cn30g654G6vn)
- **Google Docs Oficiales Sincronizados:**
  - [Estudio Inicial - Alquimia Lavandería (`v0.8`)](https://docs.google.com/document/d/14IbmAl_fW0Mbj_elJRaZK3Ve4eq96Kq6d3cmSio2Ezs/edit)
  - [Plan de Solución - Alquimia Lavandería (`v1.4`)](https://docs.google.com/document/d/1sF_Xvpmu2CJPFfgzwA_Tua4Wa2LH-ruy7tKdolqQ46w/edit)
- **MODP Oficial + Máquina de Estados (Lucidchart):** [MODP - Alquimia Lavandería](https://lucid.app/lucidchart/7a022e2f-7168-4073-a27f-147052ab8850/edit)

| Documento Oficial | Estado | Archivo Local |
| :--- | :---: | :--- |
| **Estudio Inicial (`v0.8`)** | ✅ Fuente única unificada (sincronizado con Google Docs) | [01-estudio-inicial.md](../01-estudio-inicial.md) |
| **Plan de Solución (`v1.4 — Alcances Simplificados, Product Backlog Inicial MVP + Roadmap y Arquitectura`)** | ✅ Alineado al MODP Fase 1 (`20 clases`), **5 Épicas / 18 US (`78 SP`)** y sincronizado con Google Docs | [02-plan-de-solucion.md](../02-plan-de-solucion.md) |
| **Roadmap Técnico y Arquitectura (`v1.3 — Referencia técnica integrada en Plan de Solución para Drive`)** | ✅ Marco DDS, migración, guardrails y Sprints (integrado en `02` `v1.4`) | [03-roadmap-y-arquitectura.md](../03-roadmap-y-arquitectura.md) |
| **Especificación de Requerimientos y Trazabilidad (`v1.0`)** | ✅ `RFG`/`RFD`, `RNF` (ISO 25010 / Sommerville), CU y Matrices | [04-especificacion-requerimientos-trazabilidad.md](../04-especificacion-requerimientos-trazabilidad.md) |
| **Seguimiento del Proyecto (`v0.2` — Planificación de Sprints 1–7)** | ✅ Working Agreement Full-Stack, capacidad 2 sem × 8h y Sprint Backlogs (`US-00`..`US-32`) | [05-seguimiento-del-proyecto.md](../05-seguimiento-del-proyecto.md) |
| **MODP Oficial Fase 1 (`v8082` · 20 clases + Máquina de Estados)** | 🔄 En revisión final de métodos (`Empleado`/`Sesion`) | [DOM-01-modp-alquimia.md](nodos/DOM-01-modp-alquimia.md) |

> **Nota de Sincronización con Google Docs:** Los documentos oficiales en Google Drive (`Estudio Inicial v0.8` y `Plan de Solución v1.4`) reflejan el cierre consolidado de esta base documental bajo **Scrum Adaptado**, incluyendo la simplificación funcional y el **Product Backlog Inicial del MVP Piloto** (`5 Épicas / 18 US / 78 SP`) junto al contenido integrado de `03-roadmap-y-arquitectura.md` (`v1.3`) para dar inicio a la etapa de **Seguimiento del Proyecto**.

### Fuentes Oficiales de Cátedra UTN-FRC (Teoría y Casos Prácticos)
Siempre que se consulten convenciones de cátedra (`RFG`, `RFD`, `RNF`, `ERS`, `CU`, `MODP`, `GRASP`, `Patrones`, `Arquitectura`) o casos prácticos resueltos, buscar en:
- **ASI (3°):** `C:\Users\pepep\OneDrive - frc.utn.edu.ar\Aa Facultad\(3ro) Tercero\(ASI) ANÁLISIS DE SISTEMAS DE INFORMACION` · [Abrir carpeta](file:///C:/Users/pepep/OneDrive%20-%20frc.utn.edu.ar/Aa%20Facultad/%283ro%29%20Tercero/%28ASI%29%20AN%C3%81LISIS%20DE%20SISTEMAS%20DE%20INFORMACION)
- **DSI (4°):** `C:\Users\pepep\OneDrive - frc.utn.edu.ar\Aa Facultad\(4to) Cuarto\(DSI) DISEÑO DE SISTEMAS DE INFORMACION` · [Abrir carpeta](file:///C:/Users/pepep/OneDrive%20-%20frc.utn.edu.ar/Aa%20Facultad/%284to%29%20Cuarto/%28DSI%29%20DISE%C3%91O%20DE%20SISTEMAS%20DE%20INFORMACION)
- **Índice curado de archivos clave:** [[REF-01-fuentes-catedra-asi-dsi]]

### Avance del Estudio Inicial Unificado (`01-estudio-inicial.md v0.8`)
- ✅ Ficha del Proyecto (Metodología **Scrum adaptado**), Introducción y Propósito (secuencia Plan de Solución → Seguimiento del Proyecto → Definición de la Solución)
- ✅ Sección 3.1–3.4: Presentación, **Objetivo de la Organización**, Servicios, Adicionales, Estadía Tardía, Dimensionamiento, Políticas y Lista de Precios
- ✅ Sección 3.5–3.6: Lay Out por zonas, Maquinaria/Hardware y Mapa de Procesos Actuales (`As-Is`)
- ✅ Sección 4–8: Herramientas, Aprendizajes previos (`sistema_lavanderia v1`), Problemas/Oportunidades, Conclusión, Glosario e Historial (`v0.8`, sincronizado con Google Docs oficial)

---

## 2. Nodos del Grafo (`/second-brain-graph`)

- [[REF-01-fuentes-catedra-asi-dsi]] — Rutas oficiales UTN-FRC (OneDrive ASI y DSI) e índice de teoría/casos prácticos (`IEEE 830`, `ISO 25000`, `LAVACOR`, `Bolsines`, `Convenciones v1.5`)
- [[EST-00-portada-estudio-inicial]] — Ficha inicial del proyecto Alquimia Lavandería (`01-estudio-inicial.md`)
- [[EST-01-presentacion-objetivo]] — Presentación, servicios, maquinaria y objetivo para la dueña
- [[EST-02-dimensionamiento-politicas]] — Equipo, clientes B2C/B2B, suscripciones, pagos, adicionales y estadía tardía
- [[OBJ-01-objetivo-arquitectura-deseada]] — Decisión de objetivo único y lineamientos arquitectónicos (Monolito Modular Express)
- [[DOM-01-modp-alquimia]] — MODP oficial de Fase 1 (`v8082`, 20 clases con `Empleado` + `Sesion`, decisiones `RN-01..09` y Máquina de Estados UML de `PedidoServicio`)
- [[REQ-01-especificacion-rfg-rnf]] — Especificación de `RFG`, `RFD`, `RNF` (ISO 25010 / Sommerville), Casos de Uso Candidatos y Trazabilidad Bidireccional
- [[ARQ-01-monolito-modular-express]] — Especificación y estructura base del Monolito Modular Express (`back/`)
- [[ROAD-01-roadmap-teorico-sprints]] — Roadmap técnico, arquitectura, guardrails, aprendizajes previos y estrategia de Sprints (`front/` + `back/`, integrado en Plan de Solución `v1.4`)

Ver mapa visual en [grafo-conectividad.md](grafo-conectividad.md).

---

## 3. Comando para Actualizar el Grafo

```bash
python docs/cerebro/scripts/generate_graph.py --write
```
