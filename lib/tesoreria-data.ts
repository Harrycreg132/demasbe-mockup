import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Obras (centros de costo) para flujo de efectivo
// ─────────────────────────────────────────────────────────────
export type ObraTeso = { id: string; nombre: string; codigo: string }

export const obrasTeso: ObraTeso[] = [
  { id: 'cc-1', nombre: 'Gasoducto Ramal Norte 36"', codigo: 'CC-014' },
  { id: 'cc-2', nombre: 'PTAR Atasta Fase II', codigo: 'CC-009' },
  { id: 'cc-3', nombre: 'Plataforma Atasta', codigo: 'CC-031' },
]

export function obraTesoDe(id: string) {
  return obrasTeso.find((o) => o.id === id)
}

// ─────────────────────────────────────────────────────────────
// Calendario de pagos
// ─────────────────────────────────────────────────────────────
export type PrioridadPago = 'alta' | 'media' | 'baja'
export type EstadoPago = 'programado' | 'autorizado' | 'pagado' | 'vencido'

export type PagoProgramado = {
  id: string
  fecha: string
  beneficiario: string
  concepto: string
  obraId: string
  monto: number
  prioridad: PrioridadPago
  estado: EstadoPago
  cuenta: string
}

export const pagosProgramados: PagoProgramado[] = [
  { id: 'pp-1', fecha: '2026-06-12', beneficiario: 'TenarisTamsa S.A.', concepto: 'Liquidación OC-2026-0098', obraId: 'cc-1', monto: 8_800_000, prioridad: 'alta', estado: 'autorizado', cuenta: 'BBVA **** 4471' },
  { id: 'pp-2', fecha: '2026-06-13', beneficiario: 'Nómina semanal frentes', concepto: 'Dispersión raya semana 24', obraId: 'cc-1', monto: 1_680_000, prioridad: 'alta', estado: 'programado', cuenta: 'Banorte **** 8830' },
  { id: 'pp-3', fecha: '2026-06-15', beneficiario: 'AHMSA', concepto: 'Pago vencido OC-2026-0085', obraId: 'cc-3', monto: 1_446_000, prioridad: 'alta', estado: 'vencido', cuenta: 'BBVA **** 4471' },
  { id: 'pp-4', fecha: '2026-06-16', beneficiario: 'CFE Suministro', concepto: 'Energía eléctrica obra', obraId: 'cc-2', monto: 312_000, prioridad: 'media', estado: 'programado', cuenta: 'Banorte **** 8830' },
  { id: 'pp-5', fecha: '2026-06-18', beneficiario: 'Maquinaria Pesada del Golfo', concepto: 'Renta grúa 80 t', obraId: 'cc-3', monto: 626_400, prioridad: 'media', estado: 'programado', cuenta: 'BBVA **** 4471' },
  { id: 'pp-6', fecha: '2026-06-20', beneficiario: 'SAT', concepto: 'Pago provisional ISR/IVA mayo', obraId: 'cc-1', monto: 5_120_700, prioridad: 'alta', estado: 'programado', cuenta: 'BBVA **** 4471' },
  { id: 'pp-7', fecha: '2026-06-10', beneficiario: 'Velan Valve México', concepto: 'Anticipo válvulas 36"', obraId: 'cc-1', monto: 1_284_000, prioridad: 'baja', estado: 'pagado', cuenta: 'BBVA **** 4471' },
  { id: 'pp-8', fecha: '2026-06-22', beneficiario: 'Servicios de Vigilancia SUR', concepto: 'Seguridad privada obra', obraId: 'cc-2', monto: 184_000, prioridad: 'baja', estado: 'programado', cuenta: 'Banorte **** 8830' },
]

export const prioridadMeta: Record<PrioridadPago, { label: string; tono: string }> = {
  alta: { label: 'Alta', tono: 'destructive' },
  media: { label: 'Media', tono: 'warning' },
  baja: { label: 'Baja', tono: 'accent' },
}

export const estadoPagoMeta: Record<EstadoPago, { label: string; tono: string }> = {
  programado: { label: 'Programado', tono: 'accent' },
  autorizado: { label: 'Autorizado', tono: 'success' },
  pagado: { label: 'Pagado', tono: 'success' },
  vencido: { label: 'Vencido', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Flujo de efectivo por obra y consolidado (semanal)
// ─────────────────────────────────────────────────────────────
export type FlujoSemana = {
  semana: string
  ingresos: number
  egresos: number
  saldoAcumulado: number
}

// Consolidado (todas las obras + corporativo)
export const flujoConsolidado: FlujoSemana[] = [
  { semana: 'Sem 22', ingresos: 6_960_000, egresos: 5_400_000, saldoAcumulado: 22_430_000 },
  { semana: 'Sem 23', ingresos: 13_200_000, egresos: 9_120_000, saldoAcumulado: 26_510_000 },
  { semana: 'Sem 24', ingresos: 3_944_000, egresos: 11_780_000, saldoAcumulado: 18_674_000 },
  { semana: 'Sem 25', ingresos: 18_560_000, egresos: 14_320_000, saldoAcumulado: 22_914_000 },
  { semana: 'Sem 26', ingresos: 2_400_000, egresos: 8_640_000, saldoAcumulado: 16_674_000 },
  { semana: 'Sem 27', ingresos: 9_100_000, egresos: 6_200_000, saldoAcumulado: 19_574_000 },
]

export type FlujoObra = {
  obraId: string
  ingresosPeriodo: number
  egresosPeriodo: number
  saldoProyectado: number
  series: FlujoSemana[]
}

export const flujosPorObra: FlujoObra[] = [
  {
    obraId: 'cc-1',
    ingresosPeriodo: 18_560_000,
    egresosPeriodo: 15_405_700,
    saldoProyectado: 3_154_300,
    series: [
      { semana: 'Sem 22', ingresos: 0, egresos: 2_100_000, saldoAcumulado: -2_100_000 },
      { semana: 'Sem 23', ingresos: 0, egresos: 3_300_000, saldoAcumulado: -5_400_000 },
      { semana: 'Sem 24', ingresos: 0, egresos: 4_805_700, saldoAcumulado: -10_205_700 },
      { semana: 'Sem 25', ingresos: 18_560_000, egresos: 5_200_000, saldoAcumulado: 3_154_300 },
    ],
  },
  {
    obraId: 'cc-2',
    ingresosPeriodo: 6_960_000,
    egresosPeriodo: 4_100_000,
    saldoProyectado: 2_860_000,
    series: [
      { semana: 'Sem 22', ingresos: 6_960_000, egresos: 1_200_000, saldoAcumulado: 5_760_000 },
      { semana: 'Sem 23', ingresos: 0, egresos: 1_400_000, saldoAcumulado: 4_360_000 },
      { semana: 'Sem 24', ingresos: 0, egresos: 800_000, saldoAcumulado: 3_560_000 },
      { semana: 'Sem 25', ingresos: 0, egresos: 700_000, saldoAcumulado: 2_860_000 },
    ],
  },
  {
    obraId: 'cc-3',
    ingresosPeriodo: 9_100_000,
    egresosPeriodo: 7_960_400,
    saldoProyectado: 1_139_600,
    series: [
      { semana: 'Sem 22', ingresos: 0, egresos: 2_100_000, saldoAcumulado: -2_100_000 },
      { semana: 'Sem 23', ingresos: 0, egresos: 2_446_000, saldoAcumulado: -4_546_000 },
      { semana: 'Sem 24', ingresos: 9_100_000, egresos: 2_788_000, saldoAcumulado: 1_766_000 },
      { semana: 'Sem 25', ingresos: 0, egresos: 626_400, saldoAcumulado: 1_139_600 },
    ],
  },
]

export function flujoDeObra(obraId: string) {
  return flujosPorObra.find((f) => f.obraId === obraId)
}

// ─────────────────────────────────────────────────────────────
// Layouts bancarios
// ─────────────────────────────────────────────────────────────
export type EstadoLayout = 'generado' | 'enviado' | 'aplicado' | 'rechazado'

export type LayoutBancario = {
  id: string
  nombre: string
  banco: string
  formato: string
  fecha: string
  numPagos: number
  importeTotal: number
  estado: EstadoLayout
  archivo: string
}

export const layoutsBancarios: LayoutBancario[] = [
  { id: 'lb-1', nombre: 'Dispersión nómina sem 24', banco: 'Banorte', formato: 'Banorte Nómina (TXT)', fecha: '2026-06-13', numPagos: 142, importeTotal: 1_680_000, estado: 'generado', archivo: 'NOM_BNORTE_S24.txt' },
  { id: 'lb-2', nombre: 'Pago proveedores 12-jun', banco: 'BBVA', formato: 'BBVA SPEI Multiple (TXT)', fecha: '2026-06-12', numPagos: 6, importeTotal: 11_536_400, estado: 'enviado', archivo: 'PROV_BBVA_1206.txt' },
  { id: 'lb-3', nombre: 'Pago impuestos SAT', banco: 'BBVA', formato: 'BBVA Pago referenciado', fecha: '2026-06-20', numPagos: 1, importeTotal: 5_120_700, estado: 'generado', archivo: 'SAT_BBVA_2006.txt' },
  { id: 'lb-4', nombre: 'Dispersión nómina sem 23', banco: 'Banorte', formato: 'Banorte Nómina (TXT)', fecha: '2026-06-06', numPagos: 138, importeTotal: 1_624_000, estado: 'aplicado', archivo: 'NOM_BNORTE_S23.txt' },
  { id: 'lb-5', nombre: 'Pago renta maquinaria', banco: 'BBVA', formato: 'BBVA SPEI Multiple (TXT)', fecha: '2026-06-09', numPagos: 2, importeTotal: 626_400, estado: 'rechazado', archivo: 'MAQ_BBVA_0906.txt' },
]

export const layoutMeta: Record<EstadoLayout, { label: string; tono: string }> = {
  generado: { label: 'Generado', tono: 'accent' },
  enviado: { label: 'Enviado al banco', tono: 'warning' },
  aplicado: { label: 'Aplicado', tono: 'success' },
  rechazado: { label: 'Rechazado', tono: 'destructive' },
}
