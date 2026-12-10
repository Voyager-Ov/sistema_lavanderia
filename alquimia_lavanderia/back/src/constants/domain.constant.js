/**
 * Estados de la Máquina de Estados de PedidoServicio (RN-01).
 */
export const ESTADOS_PEDIDO = Object.freeze({
    RECIBIDO: "Recibido / En local",
    LISTO_PARA_RETIRAR: "Listo para retirar",
    ENTREGADO: "Entregado",
    ANULADO_DEVUELTO: "Anulado / Devuelto"
});

/**
 * Formas de pago vigentes y si impactan en el efectivo físico de TurnoCaja (RN-04).
 */
export const FORMAS_PAGO = Object.freeze({
    EFECTIVO: Object.freeze({ nombre: "Efectivo", impactaCajaFisica: true }),
    TRANSFERENCIA: Object.freeze({ nombre: "Transferencia", impactaCajaFisica: false }),
    QR: Object.freeze({ nombre: "QR", impactaCajaFisica: false }),
    POSNET_MP: Object.freeze({ nombre: "Posnet Mercado Pago", impactaCajaFisica: false })
});

/**
 * Tipos de movimientos en TurnoCaja (RN-04, US-01, US-14).
 */
export const TIPOS_MOVIMIENTO_CAJA = Object.freeze({
    INGRESO_COBRO: Object.freeze({ codigo: "INGRESO_COBRO", esIngreso: true }),
    INGRESO_MANUAL: Object.freeze({ codigo: "INGRESO_MANUAL", esIngreso: true }),
    EGRESO_GASTO: Object.freeze({ codigo: "EGRESO_GASTO", esIngreso: false }),
    EGRESO_RETIRO: Object.freeze({ codigo: "EGRESO_RETIRO", esIngreso: false }),
    EGRESO_DEVOLUCION: Object.freeze({ codigo: "EGRESO_DEVOLUCION", esIngreso: false })
});

/**
 * Tipos de cliente en mostrador (RN-05, MODP Fase 1).
 */
export const TIPOS_CLIENTE = Object.freeze({
    PARTICULAR: "PARTICULAR",
    COMERCIO: "COMERCIO"
});

/**
 * Plazos operativos definidos por políticas del local (RN-02, RN-06).
 */
export const PLAZOS_DOMINIO = Object.freeze({
    DIAS_ESTADIA_TARDIA: 10,
    DIAS_DONACION: 30,
    DURACION_SUSCRIPCION_DIAS: 30
});

/**
 * Subdominios funcionales de Fase 1 montados bajo /api/*.
 */
export const MODULOS_FASE_1 = Object.freeze([
    "auth",
    "clientes",
    "servicios",
    "suscripciones",
    "pedidos",
    "cobros",
    "cajas",
    "reportes"
]);
