import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// CFDI 4.0 emitidos
// ─────────────────────────────────────────────────────────────
export type EstadoCFDI = 'vigente' | 'cancelado' | 'en_proceso'
export type MetodoPago = 'PUE' | 'PPD'

export type CFDIEmitido = {
  id: string
  serie: string
  folio: string
  uuid: string
  cliente: string
  rfcReceptor: string
  usoCFDI: string
  fechaTimbrado: string
  metodoPago: MetodoPago
  subtotal: number
  iva: number
  total: number
  estado: EstadoCFDI
  obra: string
}

export const cfdisEmitidos: CFDIEmitido[] = [
  {
    id: 'cf-1',
    serie: 'A',
    folio: '0451',
    uuid: 'F1E2D3C4-1001-4A2B-8C3D-90EE11220451',
    cliente: 'PEMEX Transformación Industrial',
    rfcReceptor: 'PTI101101AB2',
    usoCFDI: 'G03 · Gastos en general',
    fechaTimbrado: '2026-05-12',
    metodoPago: 'PPD',
    subtotal: 16_000_000,
    iva: 2_560_000,
    total: 18_560_000,
    estado: 'vigente',
    obra: 'Gasoducto Ramal Norte 36"',
  },
  {
    id: 'cf-2',
    serie: 'A',
    folio: '0452',
    uuid: 'F1E2D3C4-1002-4A2B-8C3D-90EE11220452',
    cliente: 'CONAGUA',
    rfcReceptor: 'CNA940101GH3',
    usoCFDI: 'G03 · Gastos en general',
    fechaTimbrado: '2026-05-20',
    metodoPago: 'PPD',
    subtotal: 6_000_000,
    iva: 960_000,
    total: 6_960_000,
    estado: 'vigente',
    obra: 'PTAR Atasta Fase II',
  },
  {
    id: 'cf-3',
    serie: 'A',
    folio: '0453',
    uuid: 'F1E2D3C4-1003-4A2B-8C3D-90EE11220453',
    cliente: 'CFE Generación VI',
    rfcReceptor: 'CFE110101AAA',
    usoCFDI: 'G03 · Gastos en general',
    fechaTimbrado: '2026-06-01',
    metodoPago: 'PUE',
    subtotal: 1_240_000,
    iva: 198_400,
    total: 1_438_400,
    estado: 'vigente',
    obra: 'Gasoducto Ramal Norte 36"',
  },
  {
    id: 'cf-4',
    serie: 'A',
    folio: '0448',
    uuid: 'F1E2D3C4-1004-4A2B-8C3D-90EE11220448',
    cliente: 'PEMEX Exploración y Producción',
    rfcReceptor: 'PEP920101XY9',
    usoCFDI: 'G03 · Gastos en general',
    fechaTimbrado: '2026-04-28',
    metodoPago: 'PPD',
    subtotal: 9_200_000,
    iva: 1_472_000,
    total: 10_672_000,
    estado: 'cancelado',
    obra: 'Plataforma Atasta',
  },
  {
    id: 'cf-5',
    serie: 'A',
    folio: '0454',
    uuid: 'F1E2D3C4-1005-4A2B-8C3D-90EE11220454',
    cliente: 'PEMEX Transformación Industrial',
    rfcReceptor: 'PTI101101AB2',
    usoCFDI: 'G03 · Gastos en general',
    fechaTimbrado: '2026-06-09',
    metodoPago: 'PPD',
    subtotal: 3_400_000,
    iva: 544_000,
    total: 3_944_000,
    estado: 'en_proceso',
    obra: 'Gasoducto Ramal Norte 36"',
  },
]

export const estadoCFDIMeta: Record<EstadoCFDI, { label: string; tono: string }> = {
  vigente: { label: 'Vigente', tono: 'success' },
  cancelado: { label: 'Cancelado', tono: 'destructive' },
  en_proceso: { label: 'En proceso', tono: 'warning' },
}

// ─────────────────────────────────────────────────────────────
// Complementos de pago (REP)
// ─────────────────────────────────────────────────────────────
export type ComplementoPago = {
  id: string
  uuid: string
  fechaPago: string
  cliente: string
  formaPago: string
  monto: number
  facturasRelacionadas: { uuidRelacionado: string; folio: string; parcialidad: number; saldoAnterior: number; saldoInsoluto: number }[]
  estado: EstadoCFDI
}

export const complementosPago: ComplementoPago[] = [
  {
    id: 'rep-1',
    uuid: 'B2C3D4E5-2001-4F6A-9C12-77AABBCC9001',
    fechaPago: '2026-06-05',
    cliente: 'CONAGUA',
    formaPago: '03 · Transferencia electrónica',
    monto: 6_960_000,
    estado: 'vigente',
    facturasRelacionadas: [
      { uuidRelacionado: 'F1E2D3C4-1002-4A2B-8C3D-90EE11220452', folio: 'A-0452', parcialidad: 1, saldoAnterior: 6_960_000, saldoInsoluto: 0 },
    ],
  },
  {
    id: 'rep-2',
    uuid: 'B2C3D4E5-2002-4F6A-9C12-77AABBCC9002',
    fechaPago: '2026-06-02',
    cliente: 'PEMEX Exploración y Producción',
    formaPago: '03 · Transferencia electrónica',
    monto: 13_200_000,
    estado: 'vigente',
    facturasRelacionadas: [
      { uuidRelacionado: 'F1E2D3C4-1003-4A2B-8C3D-90EE11220453', folio: 'A-0402', parcialidad: 1, saldoAnterior: 22_300_000, saldoInsoluto: 9_100_000 },
    ],
  },
  {
    id: 'rep-3',
    uuid: 'B2C3D4E5-2003-4F6A-9C12-77AABBCC9003',
    fechaPago: '2026-06-09',
    cliente: 'PEMEX Transformación Industrial',
    formaPago: '03 · Transferencia electrónica',
    monto: 5_000_000,
    estado: 'en_proceso',
    facturasRelacionadas: [
      { uuidRelacionado: 'F1E2D3C4-1001-4A2B-8C3D-90EE11220451', folio: 'A-0451', parcialidad: 1, saldoAnterior: 18_560_000, saldoInsoluto: 13_560_000 },
    ],
  },
]

// ─────────────────────────────────────────────────────────────
// Recepción / validación de CFDI de proveedores (lista 69-B)
// ─────────────────────────────────────────────────────────────
export type Estado69B = 'no_listado' | 'presunto' | 'definitivo'
export type EstadoValidacion = 'validado' | 'observado' | 'rechazado'

export type CFDIProveedor = {
  id: string
  uuid: string
  proveedor: string
  rfc: string
  fecha: string
  total: number
  estadoSAT: 'vigente' | 'cancelado'
  estado69B: Estado69B
  validacion: EstadoValidacion
  observacion?: string
}

export const cfdisProveedores: CFDIProveedor[] = [
  {
    id: 'cp-1',
    uuid: 'C3D4E5F6-3001-4A2B-8C3D-90EE33440001',
    proveedor: 'TenarisTamsa S.A.',
    rfc: 'TTA920101QW1',
    fecha: '2026-05-20',
    total: 8_800_000,
    estadoSAT: 'vigente',
    estado69B: 'no_listado',
    validacion: 'validado',
  },
  {
    id: 'cp-2',
    uuid: 'C3D4E5F6-3002-4A2B-8C3D-90EE33440002',
    proveedor: 'AHMSA',
    rfc: 'AHM640101RT5',
    fecha: '2026-05-02',
    total: 1_446_000,
    estadoSAT: 'vigente',
    estado69B: 'no_listado',
    validacion: 'validado',
  },
  {
    id: 'cp-3',
    uuid: 'C3D4E5F6-3003-4A2B-8C3D-90EE33440003',
    proveedor: 'Servicios Integrales del Sureste',
    rfc: 'SIS150101LM8',
    fecha: '2026-05-28',
    total: 982_000,
    estadoSAT: 'vigente',
    estado69B: 'presunto',
    validacion: 'observado',
    observacion: 'RFC publicado en lista 69-B (presunto). Retener pago hasta aclaración.',
  },
  {
    id: 'cp-4',
    uuid: 'C3D4E5F6-3004-4A2B-8C3D-90EE33440004',
    proveedor: 'Fletes y Maniobras Express',
    rfc: 'FME180101ZX2',
    fecha: '2026-04-15',
    total: 318_000,
    estadoSAT: 'cancelado',
    estado69B: 'definitivo',
    validacion: 'rechazado',
    observacion: 'EFOS definitivo y CFDI cancelado por el SAT. No deducible.',
  },
  {
    id: 'cp-5',
    uuid: 'C3D4E5F6-3005-4A2B-8C3D-90EE33440005',
    proveedor: 'Velan Valve México',
    rfc: 'VVM050101BN7',
    fecha: '2026-05-28',
    total: 2_568_000,
    estadoSAT: 'vigente',
    estado69B: 'no_listado',
    validacion: 'validado',
  },
]

export const estado69BMeta: Record<Estado69B, { label: string; tono: string }> = {
  no_listado: { label: 'No listado', tono: 'success' },
  presunto: { label: '69-B Presunto', tono: 'warning' },
  definitivo: { label: '69-B Definitivo', tono: 'destructive' },
}

export const validacionMeta: Record<EstadoValidacion, { label: string; tono: string }> = {
  validado: { label: 'Validado', tono: 'success' },
  observado: { label: 'Observado', tono: 'warning' },
  rechazado: { label: 'Rechazado', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Cancelaciones con acuse
// ─────────────────────────────────────────────────────────────
export type EstadoCancelacion = 'aceptada' | 'en_espera' | 'rechazada'

export type Cancelacion = {
  id: string
  uuid: string
  folio: string
  cliente: string
  motivo: string
  fechaSolicitud: string
  estado: EstadoCancelacion
  acuse?: string
  sustituyeUuid?: string
}

export const cancelaciones: Cancelacion[] = [
  {
    id: 'can-1',
    uuid: 'F1E2D3C4-1004-4A2B-8C3D-90EE11220448',
    folio: 'A-0448',
    cliente: 'PEMEX Exploración y Producción',
    motivo: '01 · Comprobante con errores con relación',
    fechaSolicitud: '2026-05-02',
    estado: 'aceptada',
    acuse: 'ACK-CAN-2026-0448',
    sustituyeUuid: 'F1E2D3C4-1010-4A2B-8C3D-90EE11220460',
  },
  {
    id: 'can-2',
    uuid: 'F1E2D3C4-1006-4A2B-8C3D-90EE11220449',
    folio: 'A-0449',
    cliente: 'CFE Generación VI',
    motivo: '02 · Comprobante con errores sin relación',
    fechaSolicitud: '2026-06-08',
    estado: 'en_espera',
  },
  {
    id: 'can-3',
    uuid: 'F1E2D3C4-1007-4A2B-8C3D-90EE11220450',
    folio: 'A-0450',
    cliente: 'PEMEX Transformación Industrial',
    motivo: '03 · No se llevó a cabo la operación',
    fechaSolicitud: '2026-05-30',
    estado: 'rechazada',
    acuse: 'ACK-CAN-2026-0450',
  },
]

export const cancelacionMeta: Record<EstadoCancelacion, { label: string; tono: string }> = {
  aceptada: { label: 'Aceptada', tono: 'success' },
  en_espera: { label: 'En espera de aceptación', tono: 'warning' },
  rechazada: { label: 'Rechazada', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Addendas por cliente
// ─────────────────────────────────────────────────────────────
export type Addenda = {
  id: string
  cliente: string
  tipo: string
  estandar: string
  camposRequeridos: string[]
  activa: boolean
}

export const addendas: Addenda[] = [
  {
    id: 'ad-1',
    cliente: 'PEMEX',
    tipo: 'Addenda PEMEX (SISCEP)',
    estandar: 'XML propietario PEMEX',
    camposRequeridos: ['Número de contrato', 'Posición de pedido', 'Hoja de entrada (HES)', 'Centro gestor'],
    activa: true,
  },
  {
    id: 'ad-2',
    cliente: 'CFE',
    tipo: 'Addenda CFE',
    estandar: 'CFDI + Addenda CFE',
    camposRequeridos: ['Número de pedido', 'Posición', 'Acta de recepción'],
    activa: true,
  },
  {
    id: 'ad-3',
    cliente: 'CONAGUA',
    tipo: 'Addenda genérica gobierno',
    estandar: 'Complemento + referencia presupuestal',
    camposRequeridos: ['Clave presupuestal', 'Número de oficio'],
    activa: false,
  },
]
