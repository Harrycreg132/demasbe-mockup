import { formatMXN, fmt2, fmtPct, fmtFecha, fmtFechaLarga } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha, fmtFechaLarga }

// Proyectos / obras (referencia ligera para asignación de personal)
export const proyectosRH: Record<string, { nombre: string; codigo: string }> = {
  'pr-1': { nombre: 'Gasoducto Ramal Norte 36"', codigo: 'OB-2401' },
  'pr-2': { nombre: 'PTAR Atasta Fase II', codigo: 'OB-2402' },
  'pr-3': { nombre: 'Plataforma Atasta', codigo: 'OB-2403' },
}
export function proyectoRHDe(id?: string) {
  return id ? proyectosRH[id] : undefined
}

// ─────────────────────────────────────────────────────────────
// Expedientes de empleados
// ─────────────────────────────────────────────────────────────
export type TipoContrato = 'obra_determinada' | 'indeterminado' | 'eventual'
export type EstadoEmpleado = 'activo' | 'baja' | 'incapacidad'

export type Empleado = {
  id: string
  nombre: string
  numero: string // número de empleado
  curp: string
  rfc: string
  nss: string // número de seguridad social IMSS
  puesto: string
  categoria: string // categoría / oficio
  proyectoId: string
  frente: string
  tipoContrato: TipoContrato
  estado: EstadoEmpleado
  fechaAlta: string
  fechaBaja?: string
  // percepciones base
  salarioDiario: number // SD
  sdi: number // salario diario integrado (para IMSS)
  // expediente documental
  docsCompletos: number
  docsTotales: number
}

export const empleados: Empleado[] = [
  {
    id: 'emp-1',
    nombre: 'Raúl Domínguez Canul',
    numero: 'E-1042',
    curp: 'DOCR850412HCCMNL08',
    rfc: 'DOCR850412H23',
    nss: '54-93-85-1204-7',
    puesto: 'Operador de excavadora',
    categoria: 'Operador especializado',
    proyectoId: 'pr-1',
    frente: 'Cruce de cuerpos de agua KM 8-12',
    tipoContrato: 'obra_determinada',
    estado: 'activo',
    fechaAlta: '2024-02-05',
    salarioDiario: 685,
    sdi: 742.5,
    docsCompletos: 12,
    docsTotales: 12,
  },
  {
    id: 'emp-2',
    nombre: 'Saúl Pech Uc',
    numero: 'E-1051',
    curp: 'PEUS900817HYNCSL05',
    rfc: 'PEUS900817J11',
    nss: '60-95-90-0871-3',
    puesto: 'Soldador 6G',
    categoria: 'Soldador certificado',
    proyectoId: 'pr-1',
    frente: 'Frente de soldadura línea regular',
    tipoContrato: 'obra_determinada',
    estado: 'activo',
    fechaAlta: '2024-01-15',
    salarioDiario: 920,
    sdi: 998.4,
    docsCompletos: 11,
    docsTotales: 12,
  },
  {
    id: 'emp-3',
    nombre: 'María Cordero Rivas',
    numero: 'E-0987',
    curp: 'CORM880322MTCRVR02',
    rfc: 'CORM880322KL8',
    nss: '48-88-88-5512-9',
    puesto: 'Ingeniera residente',
    categoria: 'Staff técnico',
    proyectoId: 'pr-2',
    frente: 'Reactores biológicos',
    tipoContrato: 'indeterminado',
    estado: 'activo',
    fechaAlta: '2023-08-01',
    salarioDiario: 1640,
    sdi: 1812.0,
    docsCompletos: 12,
    docsTotales: 12,
  },
  {
    id: 'emp-4',
    nombre: 'José Beltrán Méndez',
    numero: 'E-1108',
    curp: 'BEMJ950205HCCLND04',
    rfc: 'BEMJ950205P55',
    nss: '61-95-95-3320-1',
    puesto: 'Cabo de obra',
    categoria: 'Mando medio de campo',
    proyectoId: 'pr-2',
    frente: 'Obra exterior y urbanización',
    tipoContrato: 'obra_determinada',
    estado: 'activo',
    fechaAlta: '2024-03-11',
    salarioDiario: 540,
    sdi: 585.0,
    docsCompletos: 9,
    docsTotales: 12,
  },
  {
    id: 'emp-5',
    nombre: 'Luis Tapia Gómez',
    numero: 'E-1133',
    curp: 'TAGL970930HYNPMS01',
    rfc: 'TAGL970930A22',
    nss: '62-97-97-1190-6',
    puesto: 'Ayudante general',
    categoria: 'Peón / ayudante',
    proyectoId: 'pr-1',
    frente: 'Cruce de cuerpos de agua KM 8-12',
    tipoContrato: 'eventual',
    estado: 'activo',
    fechaAlta: '2024-05-20',
    salarioDiario: 312,
    sdi: 338.0,
    docsCompletos: 7,
    docsTotales: 12,
  },
  {
    id: 'emp-6',
    nombre: 'Ana Salazar Pool',
    numero: 'E-0921',
    curp: 'SAPA910714MCCLLN09',
    rfc: 'SAPA910714B30',
    nss: '47-91-91-7745-2',
    puesto: 'Soldador 3G',
    categoria: 'Soldador certificado',
    proyectoId: 'pr-3',
    frente: 'Estructura plataforma',
    tipoContrato: 'obra_determinada',
    estado: 'incapacidad',
    fechaAlta: '2023-11-02',
    salarioDiario: 780,
    sdi: 845.0,
    docsCompletos: 12,
    docsTotales: 12,
  },
  {
    id: 'emp-7',
    nombre: 'Pedro Canché Dzul',
    numero: 'E-1009',
    curp: 'CADP861128HYNNZL07',
    rfc: 'CADP861128Q44',
    nss: '49-86-86-2031-5',
    puesto: 'Operador de grúa',
    categoria: 'Operador especializado',
    proyectoId: 'pr-3',
    frente: 'Montaje estructural',
    tipoContrato: 'obra_determinada',
    estado: 'baja',
    fechaAlta: '2023-09-18',
    fechaBaja: '2024-06-30',
    salarioDiario: 845,
    sdi: 915.0,
    docsCompletos: 12,
    docsTotales: 12,
  },
]

export const tipoContratoMeta: Record<TipoContrato, { label: string; tono: string }> = {
  obra_determinada: { label: 'Obra determinada', tono: 'accent' },
  indeterminado: { label: 'Indeterminado', tono: 'primary' },
  eventual: { label: 'Eventual', tono: 'warning' },
}

export const estadoEmpleadoMeta: Record<EstadoEmpleado, { label: string; tono: string }> = {
  activo: { label: 'Activo', tono: 'success' },
  baja: { label: 'Baja', tono: 'destructive' },
  incapacidad: { label: 'Incapacidad', tono: 'warning' },
}

export function empleadoDe(id: string) {
  return empleados.find((e) => e.id === id)
}

// ─────────────────────────────────────────────────────────────
// Altas y bajas (movimientos)
// ─────────────────────────────────────────────────────────────
export type Movimiento = {
  id: string
  empleadoId: string
  tipo: 'alta' | 'baja' | 'reingreso'
  fecha: string
  motivo: string
  avisoIMSS: boolean
}

export const movimientos: Movimiento[] = [
  { id: 'mov-1', empleadoId: 'emp-5', tipo: 'alta', fecha: '2024-05-20', motivo: 'Alta por arranque de frente', avisoIMSS: true },
  { id: 'mov-2', empleadoId: 'emp-7', tipo: 'baja', fecha: '2024-06-30', motivo: 'Conclusión de obra determinada', avisoIMSS: true },
  { id: 'mov-3', empleadoId: 'emp-4', tipo: 'alta', fecha: '2024-03-11', motivo: 'Contratación frente urbanización', avisoIMSS: true },
  { id: 'mov-4', empleadoId: 'emp-2', tipo: 'alta', fecha: '2024-01-15', motivo: 'Contratación soldadura', avisoIMSS: true },
  { id: 'mov-5', empleadoId: 'emp-1', tipo: 'reingreso', fecha: '2024-02-05', motivo: 'Reingreso por nueva obra', avisoIMSS: false },
]

export const movimientoMeta: Record<Movimiento['tipo'], { label: string; tono: string }> = {
  alta: { label: 'Alta', tono: 'success' },
  baja: { label: 'Baja', tono: 'destructive' },
  reingreso: { label: 'Reingreso', tono: 'accent' },
}

// ─────────────────────────────────────────────────────────────
// Asistencia (captura manual semanal, sin biométricos)
// ─────────────────────────────────────────────────────────────
export type MarcaDia = 'A' | 'F' | 'P' | 'I' | 'D' | 'V' // Asistencia, Falta, Permiso, Incapacidad, Descanso, Vacaciones

export type RegistroAsistencia = {
  empleadoId: string
  // L M M J V S D — semana de lunes a domingo
  dias: MarcaDia[]
}

export const marcaMeta: Record<MarcaDia, { label: string; tono: string }> = {
  A: { label: 'Asistencia', tono: 'success' },
  F: { label: 'Falta', tono: 'destructive' },
  P: { label: 'Permiso', tono: 'warning' },
  I: { label: 'Incapacidad', tono: 'accent' },
  D: { label: 'Descanso', tono: 'muted' },
  V: { label: 'Vacaciones', tono: 'primary' },
}

// Semana en curso (por proyecto pr-1, frente principal)
export const semanaActual = {
  numero: 23,
  inicio: '2024-06-03',
  fin: '2024-06-09',
  proyectoId: 'pr-1',
}

export const asistenciaSemana: RegistroAsistencia[] = [
  { empleadoId: 'emp-1', dias: ['A', 'A', 'A', 'A', 'A', 'A', 'D'] },
  { empleadoId: 'emp-2', dias: ['A', 'A', 'A', 'F', 'A', 'A', 'D'] },
  { empleadoId: 'emp-5', dias: ['A', 'A', 'P', 'A', 'A', 'A', 'D'] },
]

export function diasTrabajados(dias: MarcaDia[]): number {
  return dias.filter((d) => d === 'A').length
}

// ─────────────────────────────────────────────────────────────
// Lista de raya semanal por obra
// ─────────────────────────────────────────────────────────────
export type RenglonRaya = {
  empleadoId: string
  diasLaborados: number
  horasExtra: number // horas dobles
  // cálculo
  salarioDiario: number
}

export type ListaRaya = {
  id: string
  proyectoId: string
  semana: number
  inicio: string
  fin: string
  estado: 'borrador' | 'autorizada' | 'pagada'
  renglones: RenglonRaya[]
}

export const listasRaya: ListaRaya[] = [
  {
    id: 'lr-1',
    proyectoId: 'pr-1',
    semana: 23,
    inicio: '2024-06-03',
    fin: '2024-06-09',
    estado: 'autorizada',
    renglones: [
      { empleadoId: 'emp-1', diasLaborados: 6, horasExtra: 4, salarioDiario: 685 },
      { empleadoId: 'emp-2', diasLaborados: 5, horasExtra: 6, salarioDiario: 920 },
      { empleadoId: 'emp-5', diasLaborados: 5, horasExtra: 0, salarioDiario: 312 },
    ],
  },
  {
    id: 'lr-2',
    proyectoId: 'pr-2',
    semana: 23,
    inicio: '2024-06-03',
    fin: '2024-06-09',
    estado: 'borrador',
    renglones: [
      { empleadoId: 'emp-3', diasLaborados: 6, horasExtra: 0, salarioDiario: 1640 },
      { empleadoId: 'emp-4', diasLaborados: 6, horasExtra: 8, salarioDiario: 540 },
    ],
  },
]

export const estadoRayaMeta: Record<ListaRaya['estado'], { label: string; tono: string }> = {
  borrador: { label: 'Borrador', tono: 'muted' },
  autorizada: { label: 'Autorizada', tono: 'accent' },
  pagada: { label: 'Pagada', tono: 'success' },
}

// Importe de horas extra: salario por hora = SD/8; horas dobles = 2x
export function importeRenglon(r: RenglonRaya): number {
  const sueldo = r.diasLaborados * r.salarioDiario
  const valorHora = r.salarioDiario / 8
  const extra = r.horasExtra * valorHora * 2
  return sueldo + extra
}

export function totalRaya(lr: ListaRaya): number {
  return lr.renglones.reduce((s, r) => s + importeRenglon(r), 0)
}

// ─────────────────────────────────────────────────────────────
// Cálculo de nómina (ISR, IMSS, INFONAVIT) — recibo CFDI de nómina
// ─────────────────────────────────────────────────────────────
// Tarifa ISR mensual 2024 (Art. 96 LISR) — límites inferiores, cuota fija y % sobre excedente
const tarifaISR = [
  { li: 0.01, cf: 0.0, pct: 1.92 },
  { li: 746.05, cf: 14.32, pct: 6.4 },
  { li: 6332.06, cf: 371.83, pct: 10.88 },
  { li: 11128.02, cf: 893.63, pct: 16.0 },
  { li: 12935.83, cf: 1182.88, pct: 17.92 },
  { li: 15487.72, cf: 1640.18, pct: 21.36 },
  { li: 31236.5, cf: 5004.12, pct: 23.52 },
  { li: 49233.01, cf: 9236.89, pct: 30.0 },
  { li: 93993.91, cf: 22665.17, pct: 32.0 },
  { li: 125325.21, cf: 32691.18, pct: 34.0 },
  { li: 375975.62, cf: 117912.32, pct: 35.0 },
]

export function calcularISR(baseMensual: number): number {
  const renglon = [...tarifaISR].reverse().find((t) => baseMensual >= t.li) ?? tarifaISR[0]
  const excedente = baseMensual - renglon.li
  return renglon.cf + excedente * (renglon.pct / 100)
}

// Cuotas obrero IMSS (aproximación de retención al trabajador sobre SBC)
// Enfermedad y maternidad (excedente 3 UMA) 0.40%, prestaciones en dinero 0.25%,
// gastos médicos pensionados 0.375%, invalidez y vida 0.625%, cesantía y vejez 1.125%
const UMA_DIARIA = 108.57

export function cuotaIMSSObrero(sdi: number, diasPeriodo: number): number {
  const sbcMensual = sdi * diasPeriodo
  const tresUMA = 3 * UMA_DIARIA * diasPeriodo
  const excedente = Math.max(0, sbcMensual - tresUMA)
  const eymExcedente = excedente * 0.004
  const prestDinero = sbcMensual * 0.0025
  const gmp = sbcMensual * 0.00375
  const invVida = sbcMensual * 0.00625
  const cv = sbcMensual * 0.01125
  return eymExcedente + prestDinero + gmp + invVida + cv
}

export type ReciboNomina = {
  empleadoId: string
  proyectoId: string
  periodo: string
  diasPagados: number
  // percepciones
  sueldo: number
  horasExtra: number
  // deducciones
  isr: number
  imss: number
  infonavit: number // descuento de crédito (si aplica)
}

export const recibosNomina: ReciboNomina[] = [
  { empleadoId: 'emp-1', proyectoId: 'pr-1', periodo: '2024-06-03 al 2024-06-09', diasPagados: 7, sueldo: 4795, horasExtra: 685, isr: 0, imss: 0, infonavit: 0 },
  { empleadoId: 'emp-2', proyectoId: 'pr-1', periodo: '2024-06-03 al 2024-06-09', diasPagados: 7, sueldo: 6440, horasExtra: 1380, isr: 0, imss: 0, infonavit: 412 },
  { empleadoId: 'emp-3', proyectoId: 'pr-2', periodo: '2024-06-03 al 2024-06-09', diasPagados: 7, sueldo: 11480, horasExtra: 0, isr: 0, imss: 0, infonavit: 0 },
  { empleadoId: 'emp-4', proyectoId: 'pr-2', periodo: '2024-06-03 al 2024-06-09', diasPagados: 7, sueldo: 3780, horasExtra: 1080, isr: 0, imss: 0, infonavit: 308 },
  { empleadoId: 'emp-5', proyectoId: 'pr-1', periodo: '2024-06-03 al 2024-06-09', diasPagados: 7, sueldo: 2184, horasExtra: 0, isr: 0, imss: 0, infonavit: 0 },
]

// Calcula deducciones e importes derivados de un recibo (ISR e IMSS proporcionales al periodo)
export function calcularRecibo(r: ReciboNomina) {
  const emp = empleadoDe(r.empleadoId)
  const sdi = emp?.sdi ?? r.sueldo / r.diasPagados
  const totalPercepciones = r.sueldo + r.horasExtra
  // Proyección mensual para ISR y vuelta a proporción del periodo (periodo semanal ~7 días)
  const factorMes = 30 / r.diasPagados
  const baseMensual = totalPercepciones * factorMes
  const isrMensual = calcularISR(baseMensual)
  const isr = isrMensual / factorMes
  const imss = cuotaIMSSObrero(sdi, r.diasPagados)
  const totalDeducciones = isr + imss + r.infonavit
  const neto = totalPercepciones - totalDeducciones
  return { totalPercepciones, isr, imss, infonavit: r.infonavit, totalDeducciones, neto, sdi }
}

export function resumenNomina() {
  const calc = recibosNomina.map(calcularRecibo)
  return {
    empleados: recibosNomina.length,
    percepciones: calc.reduce((s, c) => s + c.totalPercepciones, 0),
    isr: calc.reduce((s, c) => s + c.isr, 0),
    imss: calc.reduce((s, c) => s + c.imss, 0),
    infonavit: calc.reduce((s, c) => s + c.infonavit, 0),
    neto: calc.reduce((s, c) => s + c.neto, 0),
  }
}

// ─────────────────────────────────────────────────────────────
// Aguinaldo y finiquitos
// ─────────────────────────────────────────────────────────────
export type Liquidacion = {
  id: string
  empleadoId: string
  tipo: 'aguinaldo' | 'finiquito'
  // días de aguinaldo (mínimo legal 15)
  diasAguinaldo?: number
  // finiquito
  diasVacacionesPend?: number
  primaVacacional?: number // %
  partesProporcionales?: number // monto agregado proporcional aguinaldo+vac
  fecha: string
  estado: 'calculado' | 'pagado'
}

export const liquidaciones: Liquidacion[] = [
  { id: 'liq-1', empleadoId: 'emp-7', tipo: 'finiquito', diasVacacionesPend: 6, primaVacacional: 25, partesProporcionales: 5230, fecha: '2024-06-30', estado: 'pagado' },
  { id: 'liq-2', empleadoId: 'emp-1', tipo: 'aguinaldo', diasAguinaldo: 15, fecha: '2024-12-15', estado: 'calculado' },
  { id: 'liq-3', empleadoId: 'emp-2', tipo: 'aguinaldo', diasAguinaldo: 15, fecha: '2024-12-15', estado: 'calculado' },
]

export const liquidacionMeta = {
  aguinaldo: { label: 'Aguinaldo', tono: 'accent' },
  finiquito: { label: 'Finiquito', tono: 'warning' },
} as const

export const liqEstadoMeta = {
  calculado: { label: 'Calculado', tono: 'muted' },
  pagado: { label: 'Pagado', tono: 'success' },
} as const

export function montoLiquidacion(l: Liquidacion): number {
  const emp = empleadoDe(l.empleadoId)
  const sd = emp?.salarioDiario ?? 0
  if (l.tipo === 'aguinaldo') {
    return (l.diasAguinaldo ?? 15) * sd
  }
  // finiquito
  const vac = (l.diasVacacionesPend ?? 0) * sd
  const prima = vac * ((l.primaVacacional ?? 0) / 100)
  return vac + prima + (l.partesProporcionales ?? 0)
}

// ─────────────────────────────────────────────────────────────
// Capacitaciones y certificaciones (DC-3, soldadores) con vigencias
// ─────────────────────────────────────────────────────────────
export type EstadoVigencia = 'vigente' | 'por_vencer' | 'vencida'

export type Certificacion = {
  id: string
  empleadoId: string
  tipo: string // DC-3, WPS/WPQ, NOM-009, etc.
  descripcion: string
  emisor: string
  folio: string
  fechaEmision: string
  fechaVigencia: string // fin de vigencia
}

export const certificaciones: Certificacion[] = [
  { id: 'cert-1', empleadoId: 'emp-2', tipo: 'WPQ 6G', descripcion: 'Calificación de soldador 6G — proceso GTAW+SMAW', emisor: 'Organismo certificador ASME IX', folio: 'WPQ-2401-08', fechaEmision: '2024-01-20', fechaVigencia: '2024-07-20' },
  { id: 'cert-2', empleadoId: 'emp-2', tipo: 'DC-3', descripcion: 'Constancia de competencias — Seguridad en trabajos en caliente', emisor: 'STPS / Agente capacitador', folio: 'DC3-2401-115', fechaEmision: '2024-02-02', fechaVigencia: '2025-02-02' },
  { id: 'cert-3', empleadoId: 'emp-6', tipo: 'WPQ 3G', descripcion: 'Calificación de soldador 3G — proceso SMAW', emisor: 'Organismo certificador ASME IX', folio: 'WPQ-2312-44', fechaEmision: '2023-12-10', fechaVigencia: '2024-06-10' },
  { id: 'cert-4', empleadoId: 'emp-1', tipo: 'DC-3', descripcion: 'Operación segura de maquinaria pesada', emisor: 'STPS / Agente capacitador', folio: 'DC3-2402-220', fechaEmision: '2024-02-08', fechaVigencia: '2025-02-08' },
  { id: 'cert-5', empleadoId: 'emp-7', tipo: 'NOM-009-STPS', descripcion: 'Trabajos en altura — armado de estructura', emisor: 'STPS / Agente capacitador', folio: 'N009-2310-77', fechaEmision: '2023-10-15', fechaVigencia: '2024-10-15' },
  { id: 'cert-6', empleadoId: 'emp-4', tipo: 'DC-3', descripcion: 'Inducción a la seguridad y supervisión de cuadrillas', emisor: 'STPS / Agente capacitador', folio: 'DC3-2403-301', fechaEmision: '2024-03-12', fechaVigencia: '2025-03-12' },
]

export const vigenciaMeta: Record<EstadoVigencia, { label: string; tono: string }> = {
  vigente: { label: 'Vigente', tono: 'success' },
  por_vencer: { label: 'Por vencer', tono: 'warning' },
  vencida: { label: 'Vencida', tono: 'destructive' },
}

// Estado de vigencia tomando como referencia la semana actual (2024-06-09)
const HOY = new Date('2024-06-09T00:00:00')

export function estadoVigencia(fechaVigencia: string): EstadoVigencia {
  const fin = new Date(fechaVigencia + 'T00:00:00')
  const dias = Math.round((fin.getTime() - HOY.getTime()) / 86400000)
  if (dias < 0) return 'vencida'
  if (dias <= 45) return 'por_vencer'
  return 'vigente'
}

export function diasParaVencer(fechaVigencia: string): number {
  const fin = new Date(fechaVigencia + 'T00:00:00')
  return Math.round((fin.getTime() - HOY.getTime()) / 86400000)
}

export function resumenCertificaciones() {
  let vigentes = 0, porVencer = 0, vencidas = 0
  for (const c of certificaciones) {
    const e = estadoVigencia(c.fechaVigencia)
    if (e === 'vigente') vigentes++
    else if (e === 'por_vencer') porVencer++
    else vencidas++
  }
  return { total: certificaciones.length, vigentes, porVencer, vencidas }
}

// ─────────────────────────────────────────────────────────────
// Resumen de plantilla
// ─────────────────────────────────────────────────────────────
export function resumenPlantilla() {
  const activos = empleados.filter((e) => e.estado === 'activo').length
  const bajas = empleados.filter((e) => e.estado === 'baja').length
  const obraDeterminada = empleados.filter((e) => e.tipoContrato === 'obra_determinada').length
  const expedientesIncompletos = empleados.filter((e) => e.docsCompletos < e.docsTotales).length
  return { total: empleados.length, activos, bajas, obraDeterminada, expedientesIncompletos }
}
