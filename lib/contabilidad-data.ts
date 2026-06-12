import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Obras / centros de costo
// ─────────────────────────────────────────────────────────────
export type CentroCosto = { id: string; nombre: string; codigo: string }

export const centrosCosto: CentroCosto[] = [
  { id: 'cc-1', nombre: 'Gasoducto Ramal Norte 36"', codigo: 'CC-014' },
  { id: 'cc-2', nombre: 'PTAR Atasta Fase II', codigo: 'CC-009' },
  { id: 'cc-3', nombre: 'Plataforma Atasta', codigo: 'CC-031' },
  { id: 'cc-0', nombre: 'Corporativo / Indirectos', codigo: 'CC-000' },
]

export function centroDe(id: string) {
  return centrosCosto.find((c) => c.id === id)
}

// ─────────────────────────────────────────────────────────────
// Catálogo de cuentas (agrupador SAT)
// ─────────────────────────────────────────────────────────────
export type CuentaSAT = {
  codigoAgrupador: string
  cuenta: string
  nombre: string
  nivel: number
  naturaleza: 'deudora' | 'acreedora'
  saldo: number
}

export const catalogoCuentas: CuentaSAT[] = [
  { codigoAgrupador: '101', cuenta: '1101', nombre: 'Caja', nivel: 1, naturaleza: 'deudora', saldo: 184_500 },
  { codigoAgrupador: '102', cuenta: '1102', nombre: 'Bancos nacionales', nivel: 1, naturaleza: 'deudora', saldo: 24_870_300 },
  { codigoAgrupador: '105', cuenta: '1105', nombre: 'Clientes', nivel: 1, naturaleza: 'deudora', saldo: 58_420_000 },
  { codigoAgrupador: '108', cuenta: '1108', nombre: 'IVA acreditable pagado', nivel: 1, naturaleza: 'deudora', saldo: 7_310_400 },
  { codigoAgrupador: '115', cuenta: '1115', nombre: 'Inventario de materiales', nivel: 1, naturaleza: 'deudora', saldo: 12_640_800 },
  { codigoAgrupador: '152', cuenta: '1521', nombre: 'Maquinaria y equipo', nivel: 1, naturaleza: 'deudora', saldo: 96_200_000 },
  { codigoAgrupador: '201', cuenta: '2101', nombre: 'Proveedores', nivel: 1, naturaleza: 'acreedora', saldo: 41_905_600 },
  { codigoAgrupador: '209', cuenta: '2109', nombre: 'IVA trasladado cobrado', nivel: 1, naturaleza: 'acreedora', saldo: 9_347_200 },
  { codigoAgrupador: '216', cuenta: '2116', nombre: 'Impuestos por pagar (ISR/IVA)', nivel: 1, naturaleza: 'acreedora', saldo: 5_120_700 },
  { codigoAgrupador: '304', cuenta: '3401', nombre: 'Resultado de ejercicios anteriores', nivel: 1, naturaleza: 'acreedora', saldo: 88_400_000 },
  { codigoAgrupador: '401', cuenta: '4101', nombre: 'Ingresos por obra ejecutada', nivel: 1, naturaleza: 'acreedora', saldo: 142_870_000 },
  { codigoAgrupador: '501', cuenta: '5101', nombre: 'Costo directo de obra', nivel: 1, naturaleza: 'deudora', saldo: 98_540_000 },
  { codigoAgrupador: '601', cuenta: '6101', nombre: 'Gastos de administración', nivel: 1, naturaleza: 'deudora', saldo: 14_310_000 },
]

// ─────────────────────────────────────────────────────────────
// Pólizas contables con centro de costo por obra
// ─────────────────────────────────────────────────────────────
export type TipoPoliza = 'ingreso' | 'egreso' | 'diario'
export type EstadoPoliza = 'borrador' | 'contabilizada' | 'cancelada'

export type AsientoPoliza = {
  cuenta: string
  nombre: string
  centroId: string
  cargo: number
  abono: number
}

export type Poliza = {
  id: string
  folio: string
  tipo: TipoPoliza
  fecha: string
  concepto: string
  estado: EstadoPoliza
  uuid?: string
  asientos: AsientoPoliza[]
}

export const polizas: Poliza[] = [
  {
    id: 'po-1',
    folio: 'Eg-2026-0612',
    tipo: 'egreso',
    fecha: '2026-06-06',
    concepto: 'Pago a proveedor TenarisTamsa · tubería X65',
    estado: 'contabilizada',
    uuid: 'A1B2C3D4-0001-4F6A-9C12-77AABBCC0001',
    asientos: [
      { cuenta: '2101', nombre: 'Proveedores', centroId: 'cc-1', cargo: 8_800_000, abono: 0 },
      { cuenta: '1102', nombre: 'Bancos nacionales', centroId: 'cc-1', cargo: 0, abono: 8_800_000 },
    ],
  },
  {
    id: 'po-2',
    folio: 'In-2026-0288',
    tipo: 'ingreso',
    fecha: '2026-06-05',
    concepto: 'Cobro estimación 14 · PTAR Atasta',
    estado: 'contabilizada',
    uuid: 'A1B2C3D4-0002-4F6A-9C12-77AABBCC0002',
    asientos: [
      { cuenta: '1102', nombre: 'Bancos nacionales', centroId: 'cc-2', cargo: 6_960_000, abono: 0 },
      { cuenta: '1105', nombre: 'Clientes', centroId: 'cc-2', cargo: 0, abono: 6_000_000 },
      { cuenta: '2109', nombre: 'IVA trasladado cobrado', centroId: 'cc-2', cargo: 0, abono: 960_000 },
    ],
  },
  {
    id: 'po-3',
    folio: 'Dr-2026-0501',
    tipo: 'diario',
    fecha: '2026-06-04',
    concepto: 'Provisión nómina semanal · frentes de obra',
    estado: 'contabilizada',
    asientos: [
      { cuenta: '5101', nombre: 'Costo directo de obra', centroId: 'cc-1', cargo: 1_240_000, abono: 0 },
      { cuenta: '5101', nombre: 'Costo directo de obra', centroId: 'cc-3', cargo: 760_000, abono: 0 },
      { cuenta: '2116', nombre: 'Impuestos por pagar', centroId: 'cc-0', cargo: 0, abono: 320_000 },
      { cuenta: '1102', nombre: 'Bancos nacionales', centroId: 'cc-0', cargo: 0, abono: 1_680_000 },
    ],
  },
  {
    id: 'po-4',
    folio: 'Eg-2026-0620',
    tipo: 'egreso',
    fecha: '2026-06-08',
    concepto: 'Renta de maquinaria · Plataforma Atasta',
    estado: 'borrador',
    asientos: [
      { cuenta: '5101', nombre: 'Costo directo de obra', centroId: 'cc-3', cargo: 540_000, abono: 0 },
      { cuenta: '1108', nombre: 'IVA acreditable', centroId: 'cc-3', cargo: 86_400, abono: 0 },
      { cuenta: '2101', nombre: 'Proveedores', centroId: 'cc-3', cargo: 0, abono: 626_400 },
    ],
  },
  {
    id: 'po-5',
    folio: 'Dr-2026-0509',
    tipo: 'diario',
    fecha: '2026-06-03',
    concepto: 'Depreciación contable del periodo · activos fijos',
    estado: 'contabilizada',
    asientos: [
      { cuenta: '6101', nombre: 'Gastos de administración', centroId: 'cc-0', cargo: 410_000, abono: 0 },
      { cuenta: '5101', nombre: 'Costo directo de obra', centroId: 'cc-1', cargo: 680_000, abono: 0 },
      { cuenta: '1521', nombre: 'Depreciación acumulada', centroId: 'cc-0', cargo: 0, abono: 1_090_000 },
    ],
  },
]

export const tipoPolizaMeta: Record<TipoPoliza, { label: string; tono: string }> = {
  ingreso: { label: 'Ingreso', tono: 'success' },
  egreso: { label: 'Egreso', tono: 'destructive' },
  diario: { label: 'Diario', tono: 'accent' },
}

export const estadoPolizaMeta: Record<EstadoPoliza, { label: string; tono: string }> = {
  borrador: { label: 'Borrador', tono: 'warning' },
  contabilizada: { label: 'Contabilizada', tono: 'success' },
  cancelada: { label: 'Cancelada', tono: 'destructive' },
}

export function totalCargos(p: Poliza): number {
  return p.asientos.reduce((s, a) => s + a.cargo, 0)
}
export function totalAbonos(p: Poliza): number {
  return p.asientos.reduce((s, a) => s + a.abono, 0)
}

// ─────────────────────────────────────────────────────────────
// Contabilidad electrónica SAT · entregables
// ─────────────────────────────────────────────────────────────
export type EstadoEnvioSAT = 'enviado' | 'pendiente' | 'aceptado' | 'rechazado'

export type EntregableSAT = {
  id: string
  tipo: 'Catálogo de cuentas' | 'Balanza de comprobación' | 'Pólizas del periodo'
  periodo: string
  archivo: string
  estado: EstadoEnvioSAT
  fechaGeneracion: string
  acuse?: string
}

export const entregablesSAT: EntregableSAT[] = [
  {
    id: 'es-1',
    tipo: 'Catálogo de cuentas',
    periodo: '2026',
    archivo: 'DEM860101AB1_Catalogo.xml',
    estado: 'aceptado',
    fechaGeneracion: '2026-01-31',
    acuse: 'ACK-CAT-2026-0001',
  },
  {
    id: 'es-2',
    tipo: 'Balanza de comprobación',
    periodo: '2026-05',
    archivo: 'DEM860101AB1_202605_BN.xml',
    estado: 'aceptado',
    fechaGeneracion: '2026-06-03',
    acuse: 'ACK-BAL-2026-05-77',
  },
  {
    id: 'es-3',
    tipo: 'Balanza de comprobación',
    periodo: '2026-06',
    archivo: 'DEM860101AB1_202606_BN.xml',
    estado: 'pendiente',
    fechaGeneracion: '2026-06-10',
  },
  {
    id: 'es-4',
    tipo: 'Pólizas del periodo',
    periodo: '2026-05',
    archivo: 'DEM860101AB1_202605_PL.xml',
    estado: 'enviado',
    fechaGeneracion: '2026-06-04',
    acuse: 'ACK-POL-2026-05-12',
  },
  {
    id: 'es-5',
    tipo: 'Pólizas del periodo',
    periodo: '2026-04',
    archivo: 'DEM860101AB1_202604_PL.xml',
    estado: 'rechazado',
    fechaGeneracion: '2026-05-05',
    acuse: 'ACK-POL-2026-04-09',
  },
]

export const envioSATMeta: Record<EstadoEnvioSAT, { label: string; tono: string }> = {
  enviado: { label: 'Enviado', tono: 'accent' },
  pendiente: { label: 'Pendiente', tono: 'warning' },
  aceptado: { label: 'Aceptado', tono: 'success' },
  rechazado: { label: 'Rechazado', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Cuentas por cobrar (CxC) y por pagar (CxP)
// ─────────────────────────────────────────────────────────────
export type EstadoSaldo = 'vigente' | 'por_vencer' | 'vencido' | 'pagado'

export type DocumentoCartera = {
  id: string
  folio: string
  contraparte: string
  centroId: string
  emision: string
  vencimiento: string
  importe: number
  saldo: number
  diasVencido: number
  estado: EstadoSaldo
}

export const cuentasPorCobrar: DocumentoCartera[] = [
  { id: 'cxc-1', folio: 'F-2026-0451', contraparte: 'PEMEX Transformación Industrial', centroId: 'cc-1', emision: '2026-05-12', vencimiento: '2026-07-11', importe: 18_560_000, saldo: 18_560_000, diasVencido: 0, estado: 'vigente' },
  { id: 'cxc-2', folio: 'F-2026-0438', contraparte: 'CONAGUA', centroId: 'cc-2', emision: '2026-04-20', vencimiento: '2026-06-19', importe: 6_960_000, saldo: 6_960_000, diasVencido: 0, estado: 'por_vencer' },
  { id: 'cxc-3', folio: 'F-2026-0402', contraparte: 'PEMEX Exploración', centroId: 'cc-3', emision: '2026-03-15', vencimiento: '2026-05-14', importe: 22_300_000, saldo: 9_100_000, diasVencido: 28, estado: 'vencido' },
  { id: 'cxc-4', folio: 'F-2026-0388', contraparte: 'CFE', centroId: 'cc-1', emision: '2026-02-28', vencimiento: '2026-04-29', importe: 4_100_000, saldo: 0, diasVencido: 0, estado: 'pagado' },
]

export const cuentasPorPagar: DocumentoCartera[] = [
  { id: 'cxp-1', folio: 'OC-2026-0098', contraparte: 'TenarisTamsa S.A.', centroId: 'cc-1', emision: '2026-05-20', vencimiento: '2026-06-19', importe: 8_800_000, saldo: 8_800_000, diasVencido: 0, estado: 'por_vencer' },
  { id: 'cxp-2', folio: 'OC-2026-0085', contraparte: 'AHMSA', centroId: 'cc-3', emision: '2026-05-02', vencimiento: '2026-06-01', importe: 1_446_000, saldo: 1_446_000, diasVencido: 9, estado: 'vencido' },
  { id: 'cxp-3', folio: 'OC-2026-0102', contraparte: 'Velan Valve México', centroId: 'cc-1', emision: '2026-05-28', vencimiento: '2026-07-27', importe: 2_568_000, saldo: 2_568_000, diasVencido: 0, estado: 'vigente' },
  { id: 'cxp-4', folio: 'OC-2026-0079', contraparte: 'Maquinaria Pesada del Golfo', centroId: 'cc-3', emision: '2026-04-15', vencimiento: '2026-05-15', importe: 626_400, saldo: 0, diasVencido: 0, estado: 'pagado' },
]

export const saldoMeta: Record<EstadoSaldo, { label: string; tono: string }> = {
  vigente: { label: 'Vigente', tono: 'accent' },
  por_vencer: { label: 'Por vencer', tono: 'warning' },
  vencido: { label: 'Vencido', tono: 'destructive' },
  pagado: { label: 'Pagado', tono: 'success' },
}

// ─────────────────────────────────────────────────────────────
// Conciliación bancaria
// ─────────────────────────────────────────────────────────────
export type EstadoConcilia = 'conciliado' | 'no_conciliado'

export type MovimientoBanco = {
  id: string
  fecha: string
  descripcion: string
  referencia: string
  cargo: number
  abono: number
  estado: EstadoConcilia
  polizaFolio?: string
}

export type CuentaBancaria = {
  id: string
  banco: string
  numero: string
  saldoBanco: number
  saldoLibros: number
  movimientos: MovimientoBanco[]
}

export const cuentasBancarias: CuentaBancaria[] = [
  {
    id: 'cb-1',
    banco: 'BBVA México',
    numero: '**** 4471',
    saldoBanco: 18_420_300,
    saldoLibros: 18_980_700,
    movimientos: [
      { id: 'mb-1', fecha: '2026-06-06', descripcion: 'Transferencia SPEI a TenarisTamsa', referencia: 'SPEI-998120', cargo: 8_800_000, abono: 0, estado: 'conciliado', polizaFolio: 'Eg-2026-0612' },
      { id: 'mb-2', fecha: '2026-06-05', descripcion: 'Depósito cobro estimación 14', referencia: 'DEP-CONAGUA', cargo: 0, abono: 6_960_000, estado: 'conciliado', polizaFolio: 'In-2026-0288' },
      { id: 'mb-3', fecha: '2026-06-08', descripcion: 'Comisión por manejo de cuenta', referencia: 'COM-0608', cargo: 12_400, abono: 0, estado: 'no_conciliado' },
      { id: 'mb-4', fecha: '2026-06-09', descripcion: 'Pago renta maquinaria', referencia: 'SPEI-998455', cargo: 626_400, abono: 0, estado: 'no_conciliado' },
    ],
  },
  {
    id: 'cb-2',
    banco: 'Banorte',
    numero: '**** 8830',
    saldoBanco: 6_450_000,
    saldoLibros: 6_450_000,
    movimientos: [
      { id: 'mb-5', fecha: '2026-06-04', descripcion: 'Dispersión nómina semanal', referencia: 'NOM-2406', cargo: 1_680_000, abono: 0, estado: 'conciliado', polizaFolio: 'Dr-2026-0501' },
      { id: 'mb-6', fecha: '2026-06-02', descripcion: 'Traspaso entre cuentas propias', referencia: 'TR-0602', cargo: 0, abono: 3_000_000, estado: 'conciliado' },
    ],
  },
]

export function difConciliacion(c: CuentaBancaria): number {
  return c.saldoLibros - c.saldoBanco
}
