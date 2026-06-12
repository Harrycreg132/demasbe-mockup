import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Inventario de maquinaria (propia / rentada)
// ─────────────────────────────────────────────────────────────
export type Tenencia = 'propia' | 'rentada'
export type EstadoEquipo = 'operando' | 'parado' | 'mantenimiento' | 'disponible'

export type Equipo = {
  id: string
  nombre: string
  codigo: string
  categoria: string
  marca: string
  modelo: string
  anio: number
  tenencia: Tenencia
  estado: EstadoEquipo
  // costo horario (renta o costo interno propio) en MXN/h
  costoHorario: number
  // proveedor de renta (si aplica)
  arrendadora?: string
  // asignación
  proyectoId?: string
  frente?: string
  operador?: string
  // medidor
  horometro: number // horas acumuladas
}

export const equipos: Equipo[] = [
  {
    id: 'mq-1',
    nombre: 'Excavadora CAT 336',
    codigo: 'EXC-336-01',
    categoria: 'Excavadora hidráulica',
    marca: 'Caterpillar',
    modelo: '336 GC',
    anio: 2021,
    tenencia: 'propia',
    estado: 'operando',
    costoHorario: 1450,
    proyectoId: 'pr-1',
    frente: 'Cruce de cuerpos de agua KM 8-12',
    operador: 'C. Raúl Domínguez',
    horometro: 6840,
  },
  {
    id: 'mq-2',
    nombre: 'Retroexcavadora JCB 3CX',
    codigo: 'RET-3CX-04',
    categoria: 'Retroexcavadora',
    marca: 'JCB',
    modelo: '3CX',
    anio: 2019,
    tenencia: 'propia',
    estado: 'mantenimiento',
    costoHorario: 720,
    proyectoId: 'pr-2',
    frente: 'Movimiento de tierras PTAR',
    operador: 'C. Saúl Pech',
    horometro: 9120,
  },
  {
    id: 'mq-3',
    nombre: 'Grúa Hidráulica Grove 70t',
    codigo: 'GRU-70T-02',
    categoria: 'Grúa hidráulica',
    marca: 'Grove',
    modelo: 'GMK3060',
    anio: 2022,
    tenencia: 'rentada',
    estado: 'operando',
    costoHorario: 3850,
    arrendadora: 'Grúas y Maniobras del Golfo',
    proyectoId: 'pr-3',
    frente: 'Montaje de spools plataforma',
    operador: 'C. Ismael Canul',
    horometro: 2310,
  },
  {
    id: 'mq-4',
    nombre: 'Soldadora Lincoln Vantage 500',
    codigo: 'SOL-V500-07',
    categoria: 'Planta de soldadura',
    marca: 'Lincoln',
    modelo: 'Vantage 500',
    anio: 2020,
    tenencia: 'propia',
    estado: 'operando',
    costoHorario: 290,
    proyectoId: 'pr-1',
    frente: 'Frente de soldadura tie-in',
    operador: 'C. Brígido Uc',
    horometro: 4470,
  },
  {
    id: 'mq-5',
    nombre: 'Compresor Atlas Copco XAS 400',
    codigo: 'CMP-400-03',
    categoria: 'Compresor portátil',
    marca: 'Atlas Copco',
    modelo: 'XAS 400',
    anio: 2018,
    tenencia: 'rentada',
    estado: 'parado',
    costoHorario: 540,
    arrendadora: 'Renta de Equipo Industrial SE',
    proyectoId: 'pr-3',
    frente: 'Arenado y sandblast',
    operador: 'C. Felipe Tun',
    horometro: 7950,
  },
  {
    id: 'mq-6',
    nombre: 'Camión Volteo Kenworth T370',
    codigo: 'VOL-T370-11',
    categoria: 'Camión de volteo 14 m³',
    marca: 'Kenworth',
    modelo: 'T370',
    anio: 2017,
    tenencia: 'propia',
    estado: 'disponible',
    costoHorario: 610,
    horometro: 11280,
  },
  {
    id: 'mq-7',
    nombre: 'Motoconformadora CAT 120K',
    codigo: 'MOT-120K-05',
    categoria: 'Motoconformadora',
    marca: 'Caterpillar',
    modelo: '120K',
    anio: 2016,
    tenencia: 'propia',
    estado: 'operando',
    costoHorario: 980,
    proyectoId: 'pr-1',
    frente: 'Conformación de derecho de vía',
    operador: 'C. Genaro Balam',
    horometro: 13640,
  },
]

export const estadoEquipoMeta: Record<
  EstadoEquipo,
  { label: string; tono: string }
> = {
  operando: { label: 'Operando', tono: 'success' },
  parado: { label: 'Parado', tono: 'warning' },
  mantenimiento: { label: 'En mantenimiento', tono: 'accent' },
  disponible: { label: 'Disponible', tono: 'muted' },
}

export const tenenciaMeta: Record<Tenencia, { label: string; tono: string }> = {
  propia: { label: 'Propia', tono: 'primary' },
  rentada: { label: 'Rentada', tono: 'accent' },
}

export function equipoDe(id: string) {
  return equipos.find((e) => e.id === id)
}

// Proyectos (referencia ligera para asignación / etiquetas)
export const proyectosMaq: Record<string, { nombre: string; codigo: string }> = {
  'pr-1': { nombre: 'Gasoducto Ramal Norte 36"', codigo: 'OB-2401' },
  'pr-2': { nombre: 'PTAR Atasta Fase II', codigo: 'OB-2402' },
  'pr-3': { nombre: 'Plataforma Atasta', codigo: 'OB-2403' },
}

export function proyectoMaqDe(id?: string) {
  return id ? proyectosMaq[id] : undefined
}

// ─────────────────────────────────────────────────────────────
// Horas trabajadas vs. paradas (registro semanal por equipo)
// ─────────────────────────────────────────────────────────────
export type RegistroHoras = {
  id: string
  equipoId: string
  semana: string // etiqueta semana
  horasTrabajadas: number
  horasParada: number
  // desglose causa de paro
  paroMantenimiento: number
  paroClima: number
  paroFalla: number
  paroSinOperador: number
}

export const registrosHoras: RegistroHoras[] = [
  {
    id: 'rh-1',
    equipoId: 'mq-1',
    semana: 'Sem 23 · 01–07 jun',
    horasTrabajadas: 52,
    horasParada: 8,
    paroMantenimiento: 4,
    paroClima: 3,
    paroFalla: 0,
    paroSinOperador: 1,
  },
  {
    id: 'rh-2',
    equipoId: 'mq-2',
    semana: 'Sem 23 · 01–07 jun',
    horasTrabajadas: 18,
    horasParada: 42,
    paroMantenimiento: 36,
    paroClima: 2,
    paroFalla: 4,
    paroSinOperador: 0,
  },
  {
    id: 'rh-3',
    equipoId: 'mq-3',
    semana: 'Sem 23 · 01–07 jun',
    horasTrabajadas: 46,
    horasParada: 14,
    paroMantenimiento: 2,
    paroClima: 10,
    paroFalla: 0,
    paroSinOperador: 2,
  },
  {
    id: 'rh-4',
    equipoId: 'mq-4',
    semana: 'Sem 23 · 01–07 jun',
    horasTrabajadas: 58,
    horasParada: 2,
    paroMantenimiento: 1,
    paroClima: 0,
    paroFalla: 0,
    paroSinOperador: 1,
  },
  {
    id: 'rh-5',
    equipoId: 'mq-5',
    semana: 'Sem 23 · 01–07 jun',
    horasTrabajadas: 12,
    horasParada: 48,
    paroMantenimiento: 0,
    paroClima: 4,
    paroFalla: 40,
    paroSinOperador: 4,
  },
  {
    id: 'rh-6',
    equipoId: 'mq-7',
    semana: 'Sem 23 · 01–07 jun',
    horasTrabajadas: 49,
    horasParada: 11,
    paroMantenimiento: 6,
    paroClima: 5,
    paroFalla: 0,
    paroSinOperador: 0,
  },
]

export function utilizacion(r: RegistroHoras) {
  const total = r.horasTrabajadas + r.horasParada
  return total === 0 ? 0 : (r.horasTrabajadas / total) * 100
}

// ─────────────────────────────────────────────────────────────
// Órdenes de mantenimiento e historial
// ─────────────────────────────────────────────────────────────
export type TipoMtto = 'preventivo' | 'correctivo' | 'predictivo'
export type EstadoMtto = 'abierta' | 'en_proceso' | 'cerrada' | 'programada'

export type OrdenMtto = {
  id: string
  folio: string
  equipoId: string
  tipo: TipoMtto
  estado: EstadoMtto
  descripcion: string
  fechaApertura: string
  fechaCierre?: string
  horometroServicio: number
  costo: number
  responsable: string
}

export const ordenesMtto: OrdenMtto[] = [
  {
    id: 'om-1',
    folio: 'OM-2026-0142',
    equipoId: 'mq-2',
    tipo: 'correctivo',
    estado: 'en_proceso',
    descripcion: 'Reemplazo de bomba hidráulica y mangueras de alta presión',
    fechaApertura: '2026-06-05',
    horometroServicio: 9120,
    costo: 48500,
    responsable: 'Taller Central · J. Mena',
  },
  {
    id: 'om-2',
    folio: 'OM-2026-0138',
    equipoId: 'mq-1',
    tipo: 'preventivo',
    estado: 'cerrada',
    descripcion: 'Servicio 6,000 h: cambio de aceite, filtros y revisión de tren de rodaje',
    fechaApertura: '2026-05-22',
    fechaCierre: '2026-05-23',
    horometroServicio: 6750,
    costo: 18200,
    responsable: 'Taller Central · J. Mena',
  },
  {
    id: 'om-3',
    folio: 'OM-2026-0151',
    equipoId: 'mq-5',
    tipo: 'correctivo',
    estado: 'abierta',
    descripcion: 'Falla de arranque: diagnóstico de sistema eléctrico y alternador',
    fechaApertura: '2026-06-08',
    horometroServicio: 7950,
    costo: 12600,
    responsable: 'Arrendadora · garantía',
  },
  {
    id: 'om-4',
    folio: 'OM-2026-0156',
    equipoId: 'mq-7',
    tipo: 'preventivo',
    estado: 'programada',
    descripcion: 'Servicio 14,000 h: tren de potencia y calibración de cuchilla',
    fechaApertura: '2026-06-18',
    horometroServicio: 14000,
    costo: 22400,
    responsable: 'Taller Central · J. Mena',
  },
  {
    id: 'om-5',
    folio: 'OM-2026-0129',
    equipoId: 'mq-4',
    tipo: 'preventivo',
    estado: 'cerrada',
    descripcion: 'Mantenimiento de motor a diésel y revisión de salidas de soldadura',
    fechaApertura: '2026-05-10',
    fechaCierre: '2026-05-10',
    horometroServicio: 4400,
    costo: 6800,
    responsable: 'Taller de campo · B. Uc',
  },
]

export const tipoMttoMeta: Record<TipoMtto, { label: string; tono: string }> = {
  preventivo: { label: 'Preventivo', tono: 'success' },
  correctivo: { label: 'Correctivo', tono: 'destructive' },
  predictivo: { label: 'Predictivo', tono: 'accent' },
}

export const estadoMttoMeta: Record<EstadoMtto, { label: string; tono: string }> = {
  abierta: { label: 'Abierta', tono: 'warning' },
  en_proceso: { label: 'En proceso', tono: 'accent' },
  cerrada: { label: 'Cerrada', tono: 'success' },
  programada: { label: 'Programada', tono: 'muted' },
}

// ─────────────────────────────────────────────────────────────
// Control de combustible y rendimiento
// ─────────────────────────────────────────────────────────────
export type ConsumoCombustible = {
  id: string
  equipoId: string
  periodo: string
  litros: number
  costoLitro: number
  horasOperadas: number
  // rendimiento esperado (l/h) según ficha técnica
  rendimientoEsperado: number
}

export const consumos: ConsumoCombustible[] = [
  {
    id: 'cc-1',
    equipoId: 'mq-1',
    periodo: 'Mayo 2026',
    litros: 4180,
    costoLitro: 24.8,
    horasOperadas: 210,
    rendimientoEsperado: 18.5,
  },
  {
    id: 'cc-2',
    equipoId: 'mq-3',
    periodo: 'Mayo 2026',
    litros: 1960,
    costoLitro: 24.8,
    horasOperadas: 184,
    rendimientoEsperado: 11.0,
  },
  {
    id: 'cc-3',
    equipoId: 'mq-7',
    periodo: 'Mayo 2026',
    litros: 3520,
    costoLitro: 24.8,
    horasOperadas: 196,
    rendimientoEsperado: 16.0,
  },
  {
    id: 'cc-4',
    equipoId: 'mq-2',
    periodo: 'Mayo 2026',
    litros: 1240,
    costoLitro: 24.8,
    horasOperadas: 96,
    rendimientoEsperado: 9.5,
  },
  {
    id: 'cc-5',
    equipoId: 'mq-6',
    periodo: 'Mayo 2026',
    litros: 2980,
    costoLitro: 24.8,
    horasOperadas: 188,
    rendimientoEsperado: 14.0,
  },
]

export function rendimientoReal(c: ConsumoCombustible) {
  return c.horasOperadas === 0 ? 0 : c.litros / c.horasOperadas
}

export function desviacionRendimiento(c: ConsumoCombustible) {
  const real = rendimientoReal(c)
  return c.rendimientoEsperado === 0
    ? 0
    : ((real - c.rendimientoEsperado) / c.rendimientoEsperado) * 100
}

export function costoCombustible(c: ConsumoCombustible) {
  return c.litros * c.costoLitro
}

// ─────────────────────────────────────────────────────────────
// Pólizas, verificaciones y documentos con vencimiento
// ─────────────────────────────────────────────────────────────
export type TipoDocumento =
  | 'poliza_seguro'
  | 'verificacion'
  | 'tarjeta_circulacion'
  | 'permiso_sct'
  | 'calibracion'

export type DocumentoEquipo = {
  id: string
  equipoId: string
  tipo: TipoDocumento
  folio: string
  emisor: string
  vencimiento: string // ISO
}

export const documentos: DocumentoEquipo[] = [
  {
    id: 'doc-1',
    equipoId: 'mq-1',
    tipo: 'poliza_seguro',
    folio: 'PZ-AXA-558210',
    emisor: 'AXA Seguros',
    vencimiento: '2026-06-20',
  },
  {
    id: 'doc-2',
    equipoId: 'mq-6',
    tipo: 'verificacion',
    folio: 'VF-CAM-2026-0042',
    emisor: 'Verificentro Campeche',
    vencimiento: '2026-06-05',
  },
  {
    id: 'doc-3',
    equipoId: 'mq-3',
    tipo: 'poliza_seguro',
    folio: 'PZ-QUA-119870',
    emisor: 'Qualitas (arrendadora)',
    vencimiento: '2026-08-15',
  },
  {
    id: 'doc-4',
    equipoId: 'mq-6',
    tipo: 'tarjeta_circulacion',
    folio: 'TC-CAM-77120',
    emisor: 'SEFINCAM',
    vencimiento: '2026-12-31',
  },
  {
    id: 'doc-5',
    equipoId: 'mq-3',
    tipo: 'calibracion',
    folio: 'CAL-GRU-2025-018',
    emisor: 'Metrología Industrial SA',
    vencimiento: '2026-06-12',
  },
  {
    id: 'doc-6',
    equipoId: 'mq-1',
    tipo: 'permiso_sct',
    folio: 'SCT-PE-440021',
    emisor: 'SICT',
    vencimiento: '2026-07-01',
  },
  {
    id: 'doc-7',
    equipoId: 'mq-5',
    tipo: 'poliza_seguro',
    folio: 'PZ-GNP-330145',
    emisor: 'GNP (arrendadora)',
    vencimiento: '2026-09-30',
  },
]

export const tipoDocumentoMeta: Record<TipoDocumento, string> = {
  poliza_seguro: 'Póliza de seguro',
  verificacion: 'Verificación',
  tarjeta_circulacion: 'Tarjeta de circulación',
  permiso_sct: 'Permiso SICT',
  calibracion: 'Calibración',
}

// Fecha de referencia del sistema (demo)
const HOY = new Date('2026-06-11')

export function diasParaVencer(iso: string) {
  const v = new Date(iso)
  return Math.round((v.getTime() - HOY.getTime()) / (1000 * 60 * 60 * 24))
}

export type EstadoVigencia = 'vencido' | 'por_vencer' | 'vigente'

export function estadoVigencia(iso: string): EstadoVigencia {
  const d = diasParaVencer(iso)
  if (d < 0) return 'vencido'
  if (d <= 30) return 'por_vencer'
  return 'vigente'
}

export const vigenciaMeta: Record<EstadoVigencia, { label: string; tono: string }> = {
  vencido: { label: 'Vencido', tono: 'destructive' },
  por_vencer: { label: 'Por vencer', tono: 'warning' },
  vigente: { label: 'Vigente', tono: 'success' },
}

// ─────────────────────────────────────────────────────────────
// KPIs agregados
// ─────────────────────────────────────────────────────────────
export function resumenFlota() {
  const total = equipos.length
  const operando = equipos.filter((e) => e.estado === 'operando').length
  const propias = equipos.filter((e) => e.tenencia === 'propia').length
  const rentadas = total - propias
  const costoHorarioFlota = equipos.reduce((s, e) => s + e.costoHorario, 0)
  return { total, operando, propias, rentadas, costoHorarioFlota }
}

export function alertasVigencia() {
  return documentos
    .map((d) => ({ doc: d, estado: estadoVigencia(d.vencimiento) }))
    .filter((x) => x.estado !== 'vigente')
    .sort((a, b) => diasParaVencer(a.doc.vencimiento) - diasParaVencer(b.doc.vencimiento))
}
