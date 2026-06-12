import { formatMXN } from '@/lib/mock-data'

export { formatMXN }

// ─────────────────────────────────────────────────────────────
// Helpers de formato
// ─────────────────────────────────────────────────────────────
export function fmt2(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function fmtPct(value: number): string {
  return `${new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}%`
}

export function fmtFecha(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function fmtFechaLarga(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-MX', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

// ─────────────────────────────────────────────────────────────
// Frentes de obra
// ─────────────────────────────────────────────────────────────
export type Frente = {
  id: string
  nombre: string
  responsable: string
}

export const frentes: Frente[] = [
  { id: 'fr-1', nombre: 'Frente A · Pretratamiento', responsable: 'Ing. R. Salazar' },
  { id: 'fr-2', nombre: 'Frente B · Reactores biológicos', responsable: 'Ing. M. Cordero' },
  { id: 'fr-3', nombre: 'Frente C · Línea de lodos', responsable: 'Ing. L. Tapia' },
  { id: 'fr-4', nombre: 'Frente D · Obra exterior y urbanización', responsable: 'Ing. J. Beltrán' },
]

// ─────────────────────────────────────────────────────────────
// Conceptos con volumetría: ejecutado vs contratado vs presupuestado
// ─────────────────────────────────────────────────────────────
export type ConceptoControl = {
  clave: string
  descripcion: string
  unidad: string
  frenteId: string
  // Volúmenes
  contratadaCant: number
  presupuestadaCant: number
  ejecutadaCant: number
  // Precios
  puContrato: number // precio unitario de venta (contrato)
  puPresupuesto: number // costo unitario presupuestado
  costoRealUnitario: number // costo real incurrido por unidad
}

export const conceptosControl: ConceptoControl[] = [
  // Frente A
  {
    clave: 'A-010',
    descripcion: 'Excavación en material tipo II con maquinaria',
    unidad: 'm³',
    frenteId: 'fr-1',
    contratadaCant: 4200,
    presupuestadaCant: 4200,
    ejecutadaCant: 3980,
    puContrato: 185.4,
    puPresupuesto: 142.1,
    costoRealUnitario: 138.6,
  },
  {
    clave: 'A-020',
    descripcion: 'Plantilla de concreto f’c=100 kg/cm²',
    unidad: 'm³',
    frenteId: 'fr-1',
    contratadaCant: 320,
    presupuestadaCant: 320,
    ejecutadaCant: 352, // sobre-ejecución
    puContrato: 2150.0,
    puPresupuesto: 1685.5,
    costoRealUnitario: 1742.3, // sobrecosto
  },
  {
    clave: 'A-030',
    descripcion: 'Acero de refuerzo fy=4200 kg/cm² habilitado y armado',
    unidad: 'ton',
    frenteId: 'fr-1',
    contratadaCant: 86,
    presupuestadaCant: 86,
    ejecutadaCant: 71,
    puContrato: 38500.0,
    puPresupuesto: 31200.0,
    costoRealUnitario: 30850.0,
  },
  // Frente B
  {
    clave: 'B-010',
    descripcion: 'Concreto f’c=250 kg/cm² en muros de reactor',
    unidad: 'm³',
    frenteId: 'fr-2',
    contratadaCant: 1450,
    presupuestadaCant: 1450,
    ejecutadaCant: 1180,
    puContrato: 3280.0,
    puPresupuesto: 2540.0,
    costoRealUnitario: 2615.0, // sobrecosto
  },
  {
    clave: 'B-020',
    descripcion: 'Cimbra aparente en muros (acabado liso)',
    unidad: 'm²',
    frenteId: 'fr-2',
    contratadaCant: 5800,
    presupuestadaCant: 5800,
    ejecutadaCant: 4920,
    puContrato: 425.0,
    puPresupuesto: 338.7,
    costoRealUnitario: 331.2,
  },
  {
    clave: 'B-030',
    descripcion: 'Suministro e instalación de difusores de aire',
    unidad: 'pza',
    frenteId: 'fr-2',
    contratadaCant: 240,
    presupuestadaCant: 240,
    ejecutadaCant: 96,
    puContrato: 4850.0,
    puPresupuesto: 3920.0,
    costoRealUnitario: 3880.0,
  },
  // Frente C
  {
    clave: 'C-010',
    descripcion: 'Tubería de acero al carbón Ø12" cédula 40',
    unidad: 'm',
    frenteId: 'fr-3',
    contratadaCant: 680,
    presupuestadaCant: 680,
    ejecutadaCant: 642,
    puContrato: 2980.0,
    puPresupuesto: 2410.0,
    costoRealUnitario: 2520.0, // sobrecosto
  },
  {
    clave: 'C-020',
    descripcion: 'Suministro e instalación de bomba centrífuga 75 HP',
    unidad: 'pza',
    frenteId: 'fr-3',
    contratadaCant: 6,
    presupuestadaCant: 6,
    ejecutadaCant: 4,
    puContrato: 285000.0,
    puPresupuesto: 232000.0,
    costoRealUnitario: 228500.0,
  },
  // Frente D
  {
    clave: 'D-010',
    descripcion: 'Pavimento de concreto hidráulico e=18 cm',
    unidad: 'm²',
    frenteId: 'fr-4',
    contratadaCant: 3200,
    presupuestadaCant: 3200,
    ejecutadaCant: 1850,
    puContrato: 612.0,
    puPresupuesto: 498.4,
    costoRealUnitario: 505.1, // sobrecosto leve
  },
  {
    clave: 'D-020',
    descripcion: 'Malla ciclónica galvanizada h=2.50 m',
    unidad: 'm',
    frenteId: 'fr-4',
    contratadaCant: 920,
    presupuestadaCant: 920,
    ejecutadaCant: 920,
    puContrato: 685.0,
    puPresupuesto: 540.0,
    costoRealUnitario: 528.0,
  },
]

// Derivados de volumetría
export function importeContratado(c: ConceptoControl) {
  return c.contratadaCant * c.puContrato
}
export function importePresupuestado(c: ConceptoControl) {
  return c.presupuestadaCant * c.puPresupuesto
}
export function importeEjecutadoVenta(c: ConceptoControl) {
  return c.ejecutadaCant * c.puContrato
}
export function costoRealEjecutado(c: ConceptoControl) {
  return c.ejecutadaCant * c.costoRealUnitario
}
// Costo presupuestado del volumen realmente ejecutado (línea base para desviación)
export function costoPresupuestadoEjecutado(c: ConceptoControl) {
  return c.ejecutadaCant * c.puPresupuesto
}
export function esSobreEjecucion(c: ConceptoControl) {
  return c.ejecutadaCant > c.contratadaCant
}
export function avanceFisico(c: ConceptoControl) {
  return c.contratadaCant ? (c.ejecutadaCant / c.contratadaCant) * 100 : 0
}

// Totales globales
export function totales() {
  return conceptosControl.reduce(
    (acc, c) => {
      acc.contratado += importeContratado(c)
      acc.presupuestado += importePresupuestado(c)
      acc.ejecutadoVenta += importeEjecutadoVenta(c)
      acc.costoReal += costoRealEjecutado(c)
      acc.costoPresupEjec += costoPresupuestadoEjecutado(c)
      return acc
    },
    {
      contratado: 0,
      presupuestado: 0,
      ejecutadoVenta: 0,
      costoReal: 0,
      costoPresupEjec: 0,
    },
  )
}

// Desviación de costo: real vs presupuesto del volumen ejecutado
export function desviacionCosto() {
  const t = totales()
  const abs = t.costoReal - t.costoPresupEjec
  const pct = t.costoPresupEjec ? (abs / t.costoPresupEjec) * 100 : 0
  return { abs, pct }
}

// ─────────────────────────────────────────────────────────────
// Registros de avance capturados en campo
// ─────────────────────────────────────────────────────────────
export type EstadoCaptura = 'aprobado' | 'pendiente' | 'rechazado'

export type RegistroAvance = {
  id: string
  fecha: string
  conceptoClave: string
  conceptoDescripcion: string
  frenteId: string
  volumen: number
  unidad: string
  generador: string // folio de número generador (obligatorio)
  fotos: number // cantidad de fotos adjuntas (obligatorio ≥ 1)
  capturadoPor: string
  estado: EstadoCaptura
}

export const registrosAvance: RegistroAvance[] = [
  {
    id: 'ra-1009',
    fecha: '2025-06-09',
    conceptoClave: 'B-010',
    conceptoDescripcion: 'Concreto f’c=250 kg/cm² en muros de reactor',
    frenteId: 'fr-2',
    volumen: 48.5,
    unidad: 'm³',
    generador: 'GEN-2025-0418',
    fotos: 6,
    capturadoPor: 'Ing. M. Cordero',
    estado: 'aprobado',
  },
  {
    id: 'ra-1008',
    fecha: '2025-06-09',
    conceptoClave: 'A-010',
    conceptoDescripcion: 'Excavación en material tipo II con maquinaria',
    frenteId: 'fr-1',
    volumen: 215.0,
    unidad: 'm³',
    generador: 'GEN-2025-0417',
    fotos: 4,
    capturadoPor: 'Ing. R. Salazar',
    estado: 'aprobado',
  },
  {
    id: 'ra-1007',
    fecha: '2025-06-08',
    conceptoClave: 'C-010',
    conceptoDescripcion: 'Tubería de acero al carbón Ø12" cédula 40',
    frenteId: 'fr-3',
    volumen: 38.0,
    unidad: 'm',
    generador: 'GEN-2025-0415',
    fotos: 8,
    capturadoPor: 'Ing. L. Tapia',
    estado: 'pendiente',
  },
  {
    id: 'ra-1006',
    fecha: '2025-06-08',
    conceptoClave: 'B-020',
    conceptoDescripcion: 'Cimbra aparente en muros (acabado liso)',
    frenteId: 'fr-2',
    volumen: 142.0,
    unidad: 'm²',
    generador: 'GEN-2025-0414',
    fotos: 3,
    capturadoPor: 'Ing. M. Cordero',
    estado: 'aprobado',
  },
  {
    id: 'ra-1005',
    fecha: '2025-06-07',
    conceptoClave: 'D-010',
    conceptoDescripcion: 'Pavimento de concreto hidráulico e=18 cm',
    frenteId: 'fr-4',
    volumen: 320.0,
    unidad: 'm²',
    generador: 'GEN-2025-0412',
    fotos: 5,
    capturadoPor: 'Ing. J. Beltrán',
    estado: 'rechazado',
  },
]

// ─────────────────────────────────────────────────────────────
// Reporte diario de obra / bitácora electrónica
// ─────────────────────────────────────────────────────────────
export type ClimaTurno = 'despejado' | 'nublado' | 'lluvia' | 'parcial'

export type EntradaBitacora = {
  id: string
  folio: string
  fecha: string
  frenteId: string
  clima: ClimaTurno
  tempC: number
  personal: number
  horasEfectivas: number
  actividades: string
  incidencias?: string
  registradoPor: string
  firmado: boolean
}

export const bitacora: EntradaBitacora[] = [
  {
    id: 'bit-220',
    folio: 'RDO-2025-220',
    fecha: '2025-06-09',
    frenteId: 'fr-2',
    clima: 'despejado',
    tempC: 28,
    personal: 42,
    horasEfectivas: 9,
    actividades:
      'Colado de muro eje 4-6 reactor 2 (48.5 m³). Habilitado de acero en losa superior. Cimbrado de muro eje 7.',
    incidencias:
      'Retraso de 1 h por mantenimiento a bomba de concreto. Sin afectación a la ruta crítica.',
    registradoPor: 'Ing. M. Cordero',
    firmado: true,
  },
  {
    id: 'bit-219',
    folio: 'RDO-2025-219',
    fecha: '2025-06-09',
    frenteId: 'fr-1',
    clima: 'parcial',
    tempC: 26,
    personal: 28,
    horasEfectivas: 8.5,
    actividades:
      'Excavación masiva zona pretratamiento (215 m³). Afine de taludes. Retiro de material a banco autorizado.',
    registradoPor: 'Ing. R. Salazar',
    firmado: true,
  },
  {
    id: 'bit-218',
    folio: 'RDO-2025-218',
    fecha: '2025-06-08',
    frenteId: 'fr-3',
    clima: 'lluvia',
    tempC: 22,
    personal: 18,
    horasEfectivas: 5,
    actividades:
      'Tendido de tubería Ø12" tramo 3 (38 m). Pruebas preliminares de alineación.',
    incidencias:
      'Suspensión de soldadura a las 13:00 h por lluvia. Se protegió la zona de juntas.',
    registradoPor: 'Ing. L. Tapia',
    firmado: false,
  },
]

// ─────────────────────────────────────────────────────────────
// Curva S real (avance físico y financiero, programado vs real)
// ─────────────────────────────────────────────────────────────
export type PuntoCurva = {
  mes: string
  programado: number
  real: number | null
  // Financiero acumulado (millones MXN)
  costoPresup: number
  costoReal: number | null
}

export const curvaSReal: PuntoCurva[] = [
  { mes: 'Ene', programado: 4, real: 3.5, costoPresup: 6.2, costoReal: 5.8 },
  { mes: 'Feb', programado: 11, real: 9.8, costoPresup: 17.1, costoReal: 16.4 },
  { mes: 'Mar', programado: 21, real: 18.6, costoPresup: 32.6, costoReal: 31.9 },
  { mes: 'Abr', programado: 34, real: 30.2, costoPresup: 52.8, costoReal: 53.6 },
  { mes: 'May', programado: 48, real: 43.1, costoPresup: 74.5, costoReal: 76.8 },
  { mes: 'Jun', programado: 61, real: 54.8, costoPresup: 94.7, costoReal: 98.2 },
  { mes: 'Jul', programado: 73, real: null, costoPresup: 113.3, costoReal: null },
  { mes: 'Ago', programado: 83, real: null, costoPresup: 128.8, costoReal: null },
  { mes: 'Sep', programado: 91, real: null, costoPresup: 141.2, costoReal: null },
  { mes: 'Oct', programado: 96, real: null, costoPresup: 149.0, costoReal: null },
  { mes: 'Nov', programado: 99, real: null, costoPresup: 153.6, costoReal: null },
  { mes: 'Dic', programado: 100, real: null, costoPresup: 155.2, costoReal: null },
]

export function frenteNombre(id: string) {
  return frentes.find((f) => f.id === id)?.nombre ?? id
}
