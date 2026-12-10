# ALQUIMIA LAVANDERÍA — ESTUDIO INICIAL

- **Organización:** Alquimia Lavandería (Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural, San Salvador de Jujuy)
- **Tipo de Proyecto:** Solución de Software a Medida para una Organización Específica *(Sustitución de proceso manual)*
- **Destinatario / Uso:** Documentación interna de ingeniería y gestión del proyecto (Octavio Velo & Alquimia Lavandería)
- **Fecha:** 2026-12-08
- **Versión:** 0.8 *(Alineación metodológica a Scrum adaptado y explicitación del Objetivo de la Organización)*

---

## Ficha del Proyecto

| Campo | Detalle |
| --- | --- |
| **Organización** | Alquimia Lavandería |
| **Emplazamiento** | Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural, San Salvador de Jujuy, Argentina |
| **Redes / Presencia** | Instagram: https://www.instagram.com/alquimiajujuy/ · Facebook: https://www.facebook.com/alquimia.lavanderia.2025/ · WhatsApp: +54 9 388 352-7777 |
| **Nombre del Software** | Alquimia Lavanderia |
| **Objetivo Preliminar** | Brindar a Lorena (dueña de Alquimia Lavandería) y a su equipo una solución dedicada y ultra simple para registrar pedidos, calcular totales automáticamente, controlar entregas, ingresos/egresos y caja diaria sin descuadres, y administrar clientes fijos/mensuales, reduciendo la carga mental diaria sobre la administración |
| **Metodología de Trabajo** | Scrum adaptado (partiendo de relevamiento organizacional y modelado de dominio inicial) |
| **Responsable** | Octavio Velo (`octavio.velo2022@gmail.com`) |

---

## 1. Introducción

El presente proyecto surge a partir de la necesidad real de ordenar, centralizar y agilizar la operación diaria de **Alquimia Lavandería**, un comercio con **2 años de trayectoria** ubicado en **Pedro del Portal 1238, San Salvador de Jujuy**.

Hoy la lavandería atiende clientes particulares (por mostrador y con delivery), clientes habituales que entregan valijas diarias para cotizar según su contenido y servicios, clientes adheridos a suscripciones mensuales, y comercios (restaurantes con servicio especial, hoteles y hosteles con pago acumulado a fin de mes). Sin embargo, toda la operación diaria funciona **sin un sistema informático**: los pedidos se registran a mano en talonarios con duplicado y papel carbónico, el seguimiento en máquinas depende de papeles pegados a la ropa, los avisos se hacen manualmente por WhatsApp y la caja se cierra en sobres por turno. Esto genera descuadres de caja (sobrantes o faltantes), riesgo de prendas mezcladas, olvidos de retiro y una sobrecarga constante sobre la administradora, Lorena, quien hoy lleva prácticamente todo el negocio en la cabeza.

Este proyecto no busca crear un producto genérico para vender al mercado sino **construir una solución de negocio específica, simple de operar (incluso para personal poco familiarizado con la tecnología) y mantenible para Alquimia Lavandería**.

---

## 2. Propósito del documento

Relevar y documentar el estado actual (**As-Is**) de **Alquimia Lavandería** como organización: su historia, dimensionamiento, políticas de trabajo, tarifario vigente, distribución física, recursos informáticos, procesos actuales sin sistema y fricciones reales.

Este documento constituye la base sobre la cual se desarrollarán luego el **Plan de Solución (Plan de Proyecto)**, el **Seguimiento del Proyecto** (Product Backlog por Épicas/Historias de Usuario, Story Map y Sprints) y la **Definición de la Solución**.

---

## 3. Descripción de la Organización (Alquimia Lavandería)

### 3.1 Presentación y Servicios Ofrecidos

**Alquimia Lavandería** funciona hace **2 años** en Pedro del Portal 1238, Barrio 23 de Agosto / Ciudad Cultural (San Salvador de Jujuy), con presencia activa en Instagram (`https://www.instagram.com/alquimiajujuy/`), Facebook (`https://www.facebook.com/alquimia.lavanderia.2025/` y `https://www.facebook.com/p/Alquimia-Lavander%C3%ADa-61572426261818/`) y atención por WhatsApp al `+54 9 388 352-7777`.

**Objetivo de la Organización:** Prestar servicios integrales de lavado, secado, planchado y tratamientos especiales de prendas y blanquería para clientes particulares y comercios de San Salvador de Jujuy.

Servicios que presta actualmente:

- **Lavado por canastos:** canasto lleno, lavado solo y secado solo.
- **Lavado de prendas e ítems individuales:** almohadas, zapatillas, camperas de pluma, bolsas de dormir.
- **Acolchados, frazadas y hogar:** acolchados (estándar, frazadas, livianas, pluma en distintos tamaños), alfombras (chica, mediana, grande) y cortinas.
- **Planchado:** camisas, pantalones, remeras, buzos y juegos de sábanas (1 plaza, 2 plazas, King).
- **Tratamientos y adicionales:** desmanchado (con variación según intensidad/necesidad), quitar olor / desodorizado (habitual en clientes fijos de remeras) y servicio con urgencia.
- **Servicios y modalidades para comercios y clientes habituales:**
  - **Restaurantes:** servicio especial para mantelería y ropa gastronómica.
  - **Hoteles, hosteles y clientes habilitados para pago mensual:** acumulación de servicios consumidos durante el mes para pagarlos juntos al finalizar el mes.
  - **Suscripciones mensuales (comercios y particulares):** planes pagos por adelantado con vigencia de 30 días corridos que otorgan un cupo de lavados/servicios incluidos (con enfoque de fidelización también para particulares).
  - **Clientes habituales con valija diaria:** entregan una valija por día cuyo contenido se registra y cotiza según las prendas y servicios solicitados en ese pedido.

### 3.2 Reseña Histórica

El local nació hace **2 años** en San Salvador de Jujuy y logró consolidar una base estable de clientes particulares, clientes habituales de valija diaria y comercios (restaurantes, hoteles y hosteles). Con el crecimiento de la operatoria, la incorporación de 2 empleadas en turnos rotativos y la convivencia de múltiples modalidades de servicio y cobro, el registro manual en talonarios y sobres comenzó a generar fricciones diarias en caja, trazabilidad de prendas y desgaste administrativo para su dueña.

### 3.3 Dimensionamiento y Estructura Humana

| Rol | Quién | Responsabilidades Actuales y Perfil |
| --- | --- | --- |
| **Dueña / Administradora** | **Lorena** | Gestiona horarios, sueldos, fijación de precios y combos, redes sociales, compra/pago de insumos y proveedores, control de ingresos y egresos, caja diaria y seguimiento de pedidos listos para retirar. Busca reducir su carga mental diaria y no depender de tener todo el negocio en la cabeza. |
| **Empleada 1** | **Personal de turno rotativo (mañana / tarde)** | Atención en mostrador y área de trabajo, cálculo manual de servicios y totales, llenado de recibos en talonario, procesamiento en máquinas, embolsado, avisos por WhatsApp, cobros, registro de gastos y armado del sobre de caja. *Una de las empleadas es una persona mayor muy acostumbrada al papel, con alta fricción frente a la tecnología.* |
| **Empleada 2** | **Personal de turno rotativo (mañana / tarde)** | Mismas tareas operativas de mostrador, taller, cobro y caja en su turno correspondiente. |
| **Delivery (eventual / tercerizado)** | **Chico en moto (tercerizado)** | Retiro y entrega de pedidos a domicilio de forma informal/arbitraria (a veces combina retiros y entregas en un mismo viaje, ej. busca 2 y deja 1). Cobra comisión por viaje y maneja vuelto si el cliente paga en efectivo. |

- **Horarios de atención:** Lunes a viernes de 08:00 a 21:00 hs y sábados de 08:00 a 20:00 hs (dividido en turno mañana y turno tarde).
- **Volumen promedio de pedidos diarios / por turno:** *[Pendiente de medición exacta]*.

### 3.4 Políticas del Negocio y Tarifario Vigente

1. **Modalidad de atención y entrega:** Atención presencial en **mostrador** y servicio de **delivery** tercerizado/eventual (coordinado por WhatsApp).
2. **Momento de pago:** Política flexible para particulares; al tomar el pedido se consulta si abona **en el momento** o **al retirar**.
3. **Medios de pago aceptados:** **Efectivo**, **Transferencia**, **QR** y **Tarjetas de débito y crédito** (mediante Posnet de Mercado Pago).
4. **Garantía de calidad / devolución:** Si una prenda no se pudo lavar o desmanchar correctamente, **no se cobra nada** (y si el cliente ya había pagado por adelantado, **se le devuelve el dinero**), bajo la política de no entregar algo mal lavado y cobrarlo.
5. **Modalidades comerciales y de cobro especial:**
   - **Clientes habituales con valija diaria:** la valija no constituye un servicio ni tarifa fija aparte; cada pedido se arma y cotiza según las prendas que vengan dentro y los servicios que pida el cliente ese día.
   - **Restaurantes:** cuentan con un servicio especial diferenciado.
   - **Suscripciones mensuales (30 días corridos):** se abonan al momento de contratar/renovar para habilitar un cupo de servicios incluidos durante 30 días; los lavados no usados vencen al cierre del ciclo y todo servicio fuera del plan se suma al pedido (pagadero en el momento o a fin de mes si el cliente está habilitado).
   - **Pago mensual acumulado (fin de mes):** los clientes habilitados (comercios o particulares habituales) pueden retirar pedidos o extras durante el mes y abonar juntos todos los pedidos pendientes al finalizar el mes.
6. **Gastos e ingresos desde caja:** Las empleadas pueden realizar y anotar gastos operativos pagados con efectivo de caja, así como ingresos de dinero en caja.
7. **Cierre de caja por turno:** Se realiza en **sobres físicos** indicando la fecha de la caja, el efectivo recaudado y el detalle de lo ingresado por transferencia/otros medios para dejar asentado el movimiento del turno.
8. **Precios, adicionales y tratamientos:** Existe una **Lista de Precios** física exhibida en el local para servicios base. Los adicionales por **desmanchado**, **quitar olor / desodorizado** y **urgencia** hoy se cobran con precios irregulares/variables a criterio del momento; para ordenarlos se parametriza una categoría específica de servicios adicionales que permite sumar el adicional al pedido y ajustar su **cantidad** (multiplicando por cantidad de prendas o escalando el cargo si requiere mayor trabajo).
9. **Política de retiro de prendas (cartel oficial del local):**
   - **Plazo máximo de retiro:** **10 días**.
   - **Penalidad por estadía:** Pasados los 10 días, las prendas tienen un **costo por estadía equivalente a un lavado** (registrado mediante el servicio específico **Estadía tardía** en su categoría dedicada dentro del pedido).
   - **Abandono definitivo:** Cumplidos los **30 días** sin retiro, las prendas **serán donadas**.

#### Lista de Precios Vigente (Registro del Cartel Físico)

> Registro fotográfico guardado en `docs/assets/lista-precios.jpg`.

**Lavado**

| Servicio | Precio | Notas del cartel |
| --- | --- | --- |
| Canasto lleno | $9.000 | Anotado a mano: Lavado solo $5.000 · Secado solo *(valor anotado en cartel)* |
| Camperas de pluma | A cotizar | Sin precio fijo impreso |
| Bolsas de dormir | A cotizar | Sin precio fijo impreso |
| Almohadas | $5.000 | — |
| Zapatillas | $9.000 | — |

**Acolchados, Frazadas, Alfombras y Cortinas**

| Ítem / Tamaño | Estándar | Frazadas | Livianas |
| --- | --- | --- | --- |
| 1 Plaza y 1/2 | $16.000 | $15.000 | $14.000 |
| 2 Plazas y 1/2 | $18.000 | $17.000 | $16.000 |
| King | $20.000 | $18.000 | $16.000 |
| Super King | $20.000 | $18.000 | $16.000 |
| Pluma | $22.000 | — | — |

- **Alfombras:** Chica (CH) $10.000 · Mediana (M) $15.000 · Grande/Estándar $20.000
- **Cortinas (2x2):** $14.000

**Planchado**

| Prenda / Ítem | Precio |
| --- | --- |
| Camisas | $1.200 |
| Pantalones | $1.000 |
| Remeras | $800 |
| Buzos | $1.000 |
| Juegos de sábanas 1P | $2.500 |
| Juego de sábanas 2P | $3.500 |
| Juego de sábanas King | $3.800 |

### 3.5 Lay Out del Local, Equipamiento e Insumos

#### Distribución física (Lay Out por zonas)

1. **Zona de caja y mostrador:** atención al cliente, cálculo y emisión de recibos manuales, Posnet de Mercado Pago y PC.
2. **Zona designada de espera (pre-proceso):** espacio donde quedan los pedidos con su duplicado pegado hasta entrar a máquina.
3. **Zona de lavado y secado:** área operativa donde se ubican las máquinas y circulan los papeles duplicados junto a cada carga.
4. **Zona de planchado:** sector con la planchadora.
5. **Estantería de entrega:** estantería donde se almacenan los pedidos embolsados con su duplicado, listos para retirar.

#### Maquinaria productiva e insumos operativos

- **Maquinaria:** 1 lavadora industrial, 1 secadora industrial (para cargas pesadas como frazadas de pluma), 3 lavarropas, 3 secarropas y 1 planchadora.
- **Insumos:** bolsas grandes y medianas, jabón líquido para lavar ropa, desmanchador, percarbonato para desmanchar, líquido perfumante para ropa, perfume para la ropa, talonarios de recibos con duplicado y papel carbónico.

#### Recursos informáticos y hardware existente

- **Hardware disponible en el local:** PC, teléfono celular del local, conexión a internet, impresora térmica y posiblemente un dispositivo Alexa.
- **Sistema previo:** existe un sistema antiguo instalado en la PC cuya recuperabilidad/utilidad está pendiente de evaluación.

### 3.6 Mapa Global y Descripción de Procesos Actuales (As-Is)

#### Diagrama de flujo del proceso actual de un pedido

```mermaid
flowchart TD
    A[Cliente llega al mostrador] --> B[Empleada calcula servicios y monto total]
    B --> C[Completa recibo manual en talonario con duplicado y carbónico]
    C --> D{¿Paga ahora?}
    D -- Sí --> E[Registra cobro y medio de pago en el recibo]
    D -- No --> F[Entrega original al cliente]
    E --> F
    F --> G[Pega duplicado al pedido y lo deja en zona de espera]
    G --> H[Ingresa a máquinas: lavadora/secadora industrial, 3 lavarropas/secarropas, planchadora]
    H --> I{¿Entra todo en una máquina?}
    I -- No --> J[Se divide la carga y se sigue por nombre del cliente]
    I -- Sí --> K[Completa lavado, secado y/o planchado]
    J --> K
    K --> L[Se embolsa con el duplicado y pasa a estantería de listos]
    L --> M[Se avisa al cliente por WhatsApp]
    M --> N{¿Retira dentro de 10 días?}
    N -- No --> O[Reenvío de aviso por WhatsApp / aplica estadía o donación a los 30 días]
    N -- Sí --> P[Cliente retira en mostrador]
    P --> Q{¿Falta abonar?}
    Q -- Sí --> R[Se cobra y registra medio de pago]
    Q -- No --> S[Entrega del pedido]
    R --> S
```

#### Descripción detallada de los procesos actuales

1. **Recepción y registro en talonario:** Cuando llega un cliente, la empleada deja el área de trabajo y va al mostrador. Calcula manualmente la cantidad de servicios y el monto total según el cartel de precios (suma adicionales irregulares por manchas/urgencia). Completa a mano un **recibo con duplicado y papel carbónico** con: nombre y apellido, fecha y hora, teléfono celular, cantidad de servicios y monto total.
2. **Cobro inicial o diferido:** Consulta si el cliente desea pagar en el momento o al retirar. Si paga en el momento, anota el medio de pago (efectivo, transferencia, tarjeta vía Posnet Mercado Pago o QR). Entrega el **original** al cliente y conserva el **duplicado**.
3. **Procesamiento y seguimiento físico:** El duplicado se pega al pedido y queda en la zona de espera. Al ingresar a máquinas (lavadora/secadora industrial, 3 lavarropas, 3 secarropas, planchadora), el papel va acompañando la carga. Si el pedido no entra en una sola máquina, se divide y se hace seguimiento manual por el nombre del cliente hasta reunir todo.
4. **Embolsado, estantería y aviso por WhatsApp:** Terminado el servicio, se embolsa con su duplicado y se ubica en la estantería de pedidos listos. Se avisa por **WhatsApp** al cliente; si no retira, se le vuelve a escribir para evitar que supere el plazo de **10 días**.
5. **Entrega, devoluciones y cierre de caja:** Al retirar, si estaba pendiente de pago se cobra y registra el medio. Si alguna prenda no quedó bien lavada o desmanchada, no se cobra (o se reintegra lo abonado). Al finalizar cada turno, la empleada arma un **sobre de caja** con la fecha, el efectivo y lo ingresado por transferencia/otros medios.
6. **Delivery informal:** Cuando hay retiros o entregas a domicilio, se coordina por WhatsApp con un repartidor en moto tercerizado, pasándole direcciones, vuelto en efectivo si corresponde y su comisión.

---

## 4. Herramientas y Antecedentes Internos Actuales

- **Instrumentos actuales de trabajo:** Talonario de recibos con duplicado y papel carbónico, cartel físico de precios, sobres de caja por turno, Posnet de Mercado Pago, WhatsApp (avisos a clientes y coordinación de delivery), Instagram (difusión) y PC con impresora térmica.
- **Sistema antiguo en el local:** Existe un sistema previo cuya eventual recuperación o descarte está en evaluación.
- **Aprendizaje de intento previo (`sistema_lavanderia v1`):** Prototipo anterior pensado como SaaS multi-tenant del cual se descarta la complejidad multi-empresa y las reglas desconectadas del local real (ej. ausencia de delivery, dinámica real de valijas diarias, suscripciones de clientes con cupo, servicio especial de restaurantes y pago mensual acumulado).

---

## 5. Problemas y Oportunidades

### 5.1 Problemas Identificados

1. **Descuadres recurrentes de caja:** Al cerrar la caja en sobres por turno, a veces hay plata de más y a veces falta plata; conciliar efectivo, Posnet/QR/transferencias de Mercado Pago y gastos realizados por las empleadas es lento y propenso a errores.
2. **Riesgo de prendas mezcladas:** Al dividir pedidos grandes entre varias máquinas y depender de un papel duplicado pegado a la bolsa, existe riesgo de confusión o extravío entre cargas.
3. **Sobrecarga mental sobre la administradora (Lorena):** Lorena centraliza horarios, precios, combos, redes, sueldos, insumos, caja y pedidos listos para retirar, sin una herramienta que le permita delegar y despegarse del seguimiento constante.
4. **Barrera tecnológica en la operación:** Una de las empleadas es una señora mayor muy acostumbrada al papel; cualquier carga compleja (cambiar estados manualmente, calcular totales sumando ítems o navegar pantallas difíciles) genera fricción y errores.
5. **Falta de trazabilidad clara de ingresos y egresos:** Dificultad para saber con precisión qué dinero entró, en qué se gastó (insumos, comisiones de delivery, devoluciones) y qué movimientos hizo cada empleada.
6. **Olvidos de retiro y control de plazos (10 / 30 días):** El seguimiento de clientes que no retiran a tiempo depende de revisar manualmente la estantería y volver a escribir por WhatsApp.
7. **Adicionales de precio irregulares y delivery arbitrario:** Los recargos por desmanchado (leve o intenso), quitar olor y urgencia no están estandarizados, y el delivery tercerizado carece de organización de rutas y liquidación clara de vueltos/comisiones.

### 5.2 Oportunidades de Mejora

1. **Solución simple y guiada para el mostrador (con impresión térmica):** Registro rápido de pedidos donde solo haya que seleccionar servicios/canastos y sumar adicionales de categoría específica (**desmanchado**, **quitar olor**, **urgencia**) ajustando la cantidad según necesidad, calculando el total automáticamente sin cuentas manuales e imprimiendo el ticket en la impresora térmica ya disponible.
2. **Tranquilidad operativa para Lorena:** Tablero claro de caja diaria, ingresos/egresos, pedidos listos para retirar, alertas de 10/30 días, suscripciones vigentes y saldos pendientes de clientes mensuales para supervisar sin tener el negocio encima todo el día.
3. **Módulo de Delivery con ruta óptima:** Rol específico para organizar retiros y entregas combinadas, vueltos en efectivo y comisiones del repartidor.
4. **Integración con WhatsApp / audios (a evaluar alcance):** Automatizar avisos de pedido listo y explorar que las empleadas puedan registrar movimientos mediante audios de WhatsApp para reducir al mínimo la fricción tecnológica.

---

## 6. Conclusión del Estudio Inicial

A partir del relevamiento realizado, queda claro que **Alquimia Lavandería** tiene una operación consolidada y demanda estable, pero sostiene toda su gestión diaria sobre procesos manuales (talonarios con carbónico, cálculo mental de tarifas, seguimiento físico con duplicados y cierres de caja en sobres). Esto impacta directamente en la precisión de la caja (sobrantes/faltantes), la trazabilidad de prendas divididas entre máquinas, el control de plazos de retiro y la carga mental de Lorena.

La solución a construir debe priorizar la **simplicidad extrema en mostrador** (pensada para personal habituado al papel y apoyada en la impresora térmica y PC existentes) y la **claridad financiera/operativa para la administración**, dejando fuera cualquier complejidad de producto genérico multi-empresa.

---

## 7. Glosario

### 7.1 Actores y Roles del Negocio

- **Dueña / Administradora (Lorena):** Propietaria de Alquimia Lavandería responsable de horarios, sueldos, caja, precios, combos, redes, insumos, proveedores y control general.
- **Empleada:** Personal de turno rotativo que atiende pedidos, procesa en máquinas, cobra y registra movimientos/gastos y el sobre de caja del turno.
- **Delivery:** Repartidor (tercerizado en moto o interno eventual) encargado de retirar y entregar pedidos a domicilio, manejar vueltos en efectivo y percibir comisión.
- **Cliente Particular:** Persona que contrata servicios por mostrador o delivery, de forma ocasional o fija.
- **Cliente Habitual con Valija Diaria:** Cliente frecuente que entrega una valija por día; cada entrega ingresa como pedido estándar y se cotiza según el contenido real y los servicios elegidos.
- **Cliente Comercial (Restaurante / Hotel / Hostel):** Comercio o institución con servicio especial (ej. restaurantes) y/o habilitación para suscripción mensual o pago acumulado a fin de mes.

### 7.2 Conceptos del Dominio

- **Recibo / Duplicado (Talonario):** Comprobante manual con papel carbónico; el original se entrega al cliente y el duplicado acompaña físicamente al pedido hasta su entrega.
- **Canasto Lleno (y Lavado/Secado Solo):** Unidad estándar de lavado por volumen en Alquimia Lavandería.
- **Adicional por Tratamiento / Urgencia:** Servicio dentro de una categoría específica de adicionales (*Desmanchado*, *Quitar olor*, *Urgencia*) que se suma al detalle del pedido ajustando su cantidad según prendas o intensidad requerida.
- **Estadía Tardía (10 / 30 días):** Servicio de penalidad equivalente a un lavado agregado al pedido cuando el cliente supera los 10 días sin retirar sus prendas; a los 30 días pasan a donación.
- **Suscripción Mensual vs. Pago Mensual Acumulado:** La suscripción se paga al habilitarse y otorga un cupo de servicios por 30 días corridos (los sobrantes vencen y los extras se suman al pedido); el pago mensual acumulado permite a clientes habilitados retirar pedidos durante el mes y liquidar todos sus pedidos impagos a fin de mes.
- **Sobre de Caja (Cierre de Turno):** Rendición física por turno con fecha, efectivo recaudado y detalle de transferencias/Posnet/QR.

---

## 8. Historial de Cambios

| Fecha | Versión | Descripción | Autor |
| :---: | :---: | --- | --- |
| 2026-12-05 | 0.1 | Consolidación inicial de datos básicos de Alquimia Lavandería. | Octavio Velo |
| 2026-12-06 | 0.2 | Ajuste estructural a **Solución para una Organización Específica** (enfoque Seminario Integrador sin burocracia académica). | Octavio Velo |
| 2026-12-06 | 0.3 | Incorporación de datos de Lorena y las 2 empleadas (barrera tecnológica/papel), descuadres de caja, modalidades (valijas diarias, restaurantes, cobro mensual), adicionales irregulares, política de retiro (10/30 días) y Lista de Precios. | Octavio Velo |
| 2026-12-06 | 0.4 | Relevamiento completo del proceso As-Is (talonario con carbónico, división de cargas en máquinas, estantería, avisos por WhatsApp, garantía de devolución, sobres de caja, delivery tercerizado, Lay Out por zonas, maquinaria completa, insumos y hardware disponible). | Octavio Velo |
| 2026-12-06 | 0.5 | Incorporación de barrio (23 de Agosto / Ciudad Cultural), horarios exactos (L-V 08-21, Sáb 08-20), teléfono (+54 9 388 352-7777) y enlaces de Facebook. | Octavio Velo |
| 2026-12-06 | 0.6 | Corrección sobre valijas diarias (cotización por prendas/servicios reales), precisión de suscripciones mensuales (30 días, cobro anticipado, vencimiento de sobrantes y extras al pedido) y pago mensual acumulado de pedidos pendientes. | Octavio Velo |
| 2026-12-08 | 0.7 | Unificación definitiva de `docs/01-estudio-inicial.md` como fuente única (descartando borrador inicial `v0.2`), incorporación de tratamiento **quitar olor**, adicionales como servicios por categoría con cantidad ajustable y servicio específico de **Estadía tardía** (`10/30 días`). | Octavio Velo |
| 2026-12-08 | 0.8 | Alineación metodológica a **Scrum adaptado** (actualización de la metodología de trabajo y adopción de la secuencia Plan de Solución, Seguimiento del Proyecto y Definición de la Solución) e incorporación explícita del **Objetivo de la Organización** en 3.1. | Octavio Velo |
