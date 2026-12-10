---
id: REF-01
titulo: Fuentes Oficiales de Catedra UTN-FRC (ASI y DSI)
tipo: inicio
sprint: 0
epica: Marco Teorico UTN-FRC
asignee: Octavio
estado: Completado
tags: [catedra, utn-frc, asi, dsi, teoria, casos-practicos, ieee830, iso25000, modp]
depende_de: [EST-00]
conectado_con: [OBJ-01, DOM-01, ARQ-01, ROAD-01]
archivos_back: []
archivos_front: []
modelos_db: []
---

# REF-01 — Repositorio de Teoría y Casos Prácticos UTN-FRC (ASI y DSI)

Nodo de referencia metodológica para consultar **teoría oficial, convenciones de modelado y casos prácticos resueltos** de **Análisis de Sistemas de Información (ASI - 3°)** y **Diseño de Sistemas de Información (DSI - 4°)** en UTN-FRC cada vez que se diseñen requerimientos (`RFG`, `RFD`, `RNF`), Casos de Uso, `MODP`, Máquinas de Estados, Trazabilidad o Arquitectura.

---

## 1. Rutas Locales Oficiales (OneDrive UTN-FRC)

| Cátedra | Ruta Exacta en Windows | Enlace Local |
| :--- | :--- | :--- |
| **ASI (3° Año)** — Análisis de Sistemas de Información | `C:\Users\pepep\OneDrive - frc.utn.edu.ar\Aa Facultad\(3ro) Tercero\(ASI) ANÁLISIS DE SISTEMAS DE INFORMACION` | [Abrir carpeta ASI](file:///C:/Users/pepep/OneDrive%20-%20frc.utn.edu.ar/Aa%20Facultad/%283ro%29%20Tercero/%28ASI%29%20AN%C3%81LISIS%20DE%20SISTEMAS%20DE%20INFORMACION) |
| **DSI (4° Año)** — Diseño de Sistemas de Información | `C:\Users\pepep\OneDrive - frc.utn.edu.ar\Aa Facultad\(4to) Cuarto\(DSI) DISEÑO DE SISTEMAS DE INFORMACION` | [Abrir carpeta DSI](file:///C:/Users/pepep/OneDrive%20-%20frc.utn.edu.ar/Aa%20Facultad/%284to%29%20Cuarto/%28DSI%29%20DISE%C3%91O%20DE%20SISTEMAS%20DE%20INFORMACION) |

*(Subcarpetas útiles DSI: [Casos Prácticos DSI](file:///C:/Users/pepep/OneDrive%20-%20frc.utn.edu.ar/Aa%20Facultad/%284to%29%20Cuarto/%28DSI%29%20DISE%C3%91O%20DE%20SISTEMAS%20DE%20INFORMACION/Casos%20Practicos) · [PPAI Bolsines](file:///C:/Users/pepep/OneDrive%20-%20frc.utn.edu.ar/Aa%20Facultad/%284to%29%20Cuarto/%28DSI%29%20DISE%C3%91O%20DE%20SISTEMAS%20DE%20INFORMACION/ppai)).*

---

## 2. Índice de Documentos Clave en ASI (Ingeniería de Requerimientos, CU, MODP y ERS)

- **Requerimientos (RFG, RFD y RNF Sommerville):** `Un2-Parte 5-Requerimientos-ASI 2025 2k1-2k6.pdf`
  - Define la redacción formal de **RFG** (*`Administrar datos de...`*, *`Gestionar...`*, *`Brindar información / Generar reporte...`*), su desagregación en **RFD** con verbos en infinitivo, y la clasificación **Producto / Organización / Externos**.
- **Casos de Uso y Relaciones:** `Un4-Parte 1-EspecificReq-DiagramaCU-ASI2025-2K1.pdf` y `Un4-Parte 2-Especific-DescripCU-ProtInt-ASI2025 2k6-2K1.pdf`
  - Distinción **Esenciales vs. de Soporte**, **Concretos vs. Abstractos**, `<<include>>`, `<<extend>>` y generalización de actores/CU.
- **ERS e IEEE Std. 830-1998:** `Un4-Parte 6-EspecificaciónReq ERS-ASI-2025-2k6-2k1.pdf` y `Especificación de RequisitosStandard-IEEE.pdf`
  - Las 8 propiedades de calidad de la ERS (*Corrección, No ambiguos, Completos, Consistentes, Clasificados, Verificables, Modificables, Trazables*) y la regla de **Trazabilidad bidireccional** (*hacia atrás* al origen y *hacia adelante* a diseño/implementación).
- **Validación y Verificación de Requerimientos:** `Un4-Parte 7-ValidacionRequerim-ASI 2025 2k6-2k1.pdf`
  - Diferencia Verificación vs. Validación (Boehm), las 5 comprobaciones (*Validez, Consistencia, Integridad/Completitud, Realismo, Verificabilidad*) y las 3 técnicas (*Revisiones, Prototipos, Casos de Prueba*).
- **Caso Práctico Análogo Resuelto (Lavandería `LAVACOR`):** `EjemploPN-Req-CU-PI-MODP-DE-Elic-ServLavado2025.pdf` y `EjemploModPN+PedidoReq-ServLavado2025.pdf`
  - Ejemplo completo de estudio de lavandería paso a paso: Mapa de Procesos/BPMN → Objetivo del SI → RFG/RFD → RNF → RN → Fuera de Modelado → Diagrama de CU Esenciales + Listado Soporte → Descripción de CU + Prototipo → MODP → Diagrama de Estados (`PedidoServicio`) + **Tabla de Trazabilidad Método/Evento ↔ CU ↔ MODP**.

---

## 3. Índice de Documentos Clave en DSI (Convenciones, ISO/IEC 25000, Patrones y Arquitectura)

- **Convenciones Oficiales de Modelado:** `DSI CONVENCIONES DE MODELADO V1-5.pdf`
  - Diferencia alcance *Administrar* (ABMC de soporte/definición) vs. *Gestionar* (transacciones), reglas estrictas de **Vista Esencial** vs. CU detallados, convenciones **MODP** de DSI (sin visibilidad ni tipos en atributos/métodos, roles en asociaciones), Realizaciones de CU (BCE + GRASP), Arquitectura Monolítica y Microservicios.
- **RNF con ISO/IEC 25000 (25010 / 25012):** `unidad 3/RNF ISO 25000 con ejemplos.pdf`
  - Exige especificar todo RNF de forma **objetiva y verificable** bajo las 7 características de calidad (excluyendo *Adecuación Funcional*): *Eficiencia de Desempeño, Compatibilidad, Usabilidad, Fiabilidad, Seguridad, Mantenibilidad, Portabilidad*.
- **Modelo de ERS con RNF + Justificación Arquitectónica:** `ppai/2026 DSI Bolsines ERS V1-2.pdf`
  - Estructura estándar de ERS UTN-FRC con actores abstracto/concreto, Vista Esencial, Listado de Funcionalidad completo, Fichas de CU y **Tabla de RNF** (`Nro. | Nombre | Descripción | Justificación`).
- **Guía de Requerimientos, Trazos y Patrones Coad:** `Casos Practicos/2026 - Guia de Ejercicios para Mod Requerimientos CS.pdf`
  - Plantillas oficiales de descripción de CU en **trazo fino, trazo medio y trazo grueso**, más clasificación por **Patrones de Coad** (#3 Participante-Transacción, #6 Transacción-Detalle, #9 Ítem-Detalle, etc.).
- **Unidades Técnicas DSI disponibles en carpeta:** `unidad 1/` (Máquina de Estados, Secuencias, GRASP), `unidad 2/` (Principios OO, Patrones GoF, Persistencia, Componentes), `unidad 3/` (Diseño Arquitectónico, Estilos Monolítico/Microservicios, State/Strategy/Adapter/Observer/Iterator) y `Casos Practicos/`.
