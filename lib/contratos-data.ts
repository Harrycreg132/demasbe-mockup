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

// Días entre hoy y una fecha objetivo (positivo = futuro)
export function diasRestantes(iso: string, hoy: Date = new Date()): number {
  const target = new Date(iso + 'T00:00:00')
  const base = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
  return Math.round((target.getTime() - base.getTime()) / 86_400_000)
}

// ─────────────────────────────────────────────────────────────
// Detalle del contrato
// ─────────────────────────────────────────────────────────────
export type TipoContrato = 'Precios unitarios' | 'Precio alzado' | 'Mixto' | 'Administración'

export type Contrato = {
  id: string
  numero: string
  nombre: string
  cliente: string
  tipo: TipoContrato
  estatus: 'Vigente' | 'Suspendido' | 'Cerrado'
  montoOriginal: number
  fechaInicio: string
  fechaTermino: string
  pctAnticipo: number
  pctAmortizacion: number
  pctRetencion: number // fondo de garantía
  penalizacionDiaria: number // % del monto por día de atraso
  penalizacionTope: number // % máximo
  objeto: string
  residente: string
  superintendente: string
}

export const contrato: Contrato = {
  id: 'ct-001',
  numero: 'DEMASBE-2025-014',
  nombre: 'Construcción de gasoducto Ramal Norte 36"',
  cliente: 'Pemex Transformación Industrial',
  tipo: 'Mixto',
  estatus: 'Vigente',
  montoOriginal: 184_520_000,
  fechaInicio: '2025-03-01',
  fechaTermino: '2026-08-31',
  pctAnticipo: 30,
  pctAmortizacion: 30,
  pctRetencion: 5,
  penalizacionDiaria: 0.1,
  penalizacionTope: 10,
  objeto:
    'Ingeniería, procura y construcción del ramal de gasoducto de 36" de diámetro, incluyendo estaciones de regulación y obras complementarias.',
  residente: 'Ing. Laura Méndez Tovar',
  superintendente: 'Ing. Roberto Aguilar Nava',
}

// ─────────────────────────────────────────────────────────────
// Catálogo contratado vs. obra real
// ─────────────────────────────────────────────────────────────
export type PartidaReal = {
  clave: string
  descripcion: string
  unidad: string
  contratadaCant: number
  contratadaPU: number
  realCant: number
}

export const catalogoReal: PartidaReal[] = [
  {
    clave: 'A-100',
    descripcion: 'Preliminares y derecho de vía',
    unidad: 'km',
    contratadaCant: 42,
    contratadaPU: 320_000,
    realCant: 42,
  },
  {
    clave: 'A-210',
    descripcion: 'Excavación en zanja para tubería 36"',
    unidad: 'm³',
    contratadaCant: 58_000,
    contratadaPU: 285.5,
    realCant: 61_240,
  },
  {
    clave: 'A-320',
    descripcion: 'Suministro y tendido de tubería API 5L X52 36"',
    unidad: 'm',
    contratadaCant: 42_000,
    contratadaPU: 2_640.0,
    realCant: 39_870,
  },
  {
    clave: 'A-330',
    descripcion: 'Soldadura circunferencial de juntas',
    unidad: 'jta',
    contratadaCant: 3_500,
    contratadaPU: 4_180.0,
    realCant: 3_640,
  },
  {
    clave: 'A-410',
    descripcion: 'Relleno y compactación de zanja',
    unidad: 'm³',
    contratadaCant: 55_000,
    contratadaPU: 198.75,
    realCant: 57_900,
  },
  {
    clave: 'A-520',
    descripcion: 'Prueba hidrostática por tramos',
    unidad: 'tramo',
    contratadaCant: 18,
    contratadaPU: 312_000,
    realCant: 16,
  },
  {
    clave: 'B-110',
    descripcion: 'Estación de regulación y medición',
    unidad: 'pza',
    contratadaCant: 3,
    contratadaPU: 8_450_000,
    realCant: 3,
  },
]

export function importeContratado(p: PartidaReal): number {
  return p.contratadaCant * p.contratadaPU
}
export function importeReal(p: PartidaReal): number {
  return p.realCant * p.contratadaPU
}
export function totalContratado(): number {
  return catalogoReal.reduce((s, p) => s + importeContratado(p), 0)
}
export function totalReal(): number {
  return catalogoReal.reduce((s, p) => s + importeReal(p), 0)
}

// ─────────────────────────────────────────────────────────────
// Convenios modificatorios (histórico inmodificable)
// ─────────────────────────────────────────────────────────────
export type TipoConvenio = 'Aditiva' | 'Deductiva' | 'Ampliación de plazo' | 'Mixto'

export type Convenio = {
  id: string
  folio: string
  tipo: TipoConvenio
  fecha: string
  descripcion: string
  montoDelta: number // + aditiva, - deductiva, 0 ampliación
  diasDelta: number // ampliación de plazo en días
  autorizadoPor: string
  estatus: 'Autorizado' | 'En revisión'
}

// Ordenados cronológicamente. Registro inmodificable.
export const convenios: Convenio[] = [
  {
    id: 'cv-001',
    folio: 'CM-01',
    tipo: 'Aditiva',
    fecha: '2025-05-18',
    descripcion:
      'Volumen adicional de excavación en zanja por condiciones de roca no previstas (partida A-210).',
    montoDelta: 924_820,
    diasDelta: 0,
    autorizadoPor: 'Ing. Laura Méndez Tovar',
    estatus: 'Autorizado',
  },
  {
    id: 'cv-002',
    folio: 'CM-02',
    tipo: 'Deductiva',
    fecha: '2025-07-02',
    descripcion:
      'Reducción de tramos de prueba hidrostática por reconfiguración de trazo (partida A-520).',
    montoDelta: -624_000,
    diasDelta: 0,
    autorizadoPor: 'Ing. Laura Méndez Tovar',
    estatus: 'Autorizado',
  },
  {
    id: 'cv-003',
    folio: 'CM-03',
    tipo: 'Ampliación de plazo',
    fecha: '2025-09-10',
    descripcion:
      'Ampliación de 45 días por suspensión derivada de permisos ambientales en tramo 7.',
    montoDelta: 0,
    diasDelta: 45,
    autorizadoPor: 'Comité de Obra Pemex',
    estatus: 'Autorizado',
  },
  {
    id: 'cv-004',
    folio: 'CM-04',
    tipo: 'Mixto',
    fecha: '2025-11-21',
    descripcion:
      'Obra adicional de cruce direccional y ampliación de 20 días asociada (partidas A-320 y A-330).',
    montoDelta: 3_180_500,
    diasDelta: 20,
    autorizadoPor: 'Comité de Obra Pemex',
    estatus: 'En revisión',
  },
]

export function montoVigente(): number {
  const deltas = convenios
    .filter((c) => c.estatus === 'Autorizado')
    .reduce((s, c) => s + c.montoDelta, 0)
  return contrato.montoOriginal + deltas
}

export function diasAmpliados(): number {
  return convenios
    .filter((c) => c.estatus === 'Autorizado')
    .reduce((s, c) => s + c.diasDelta, 0)
}

export function fechaTerminoVigente(): string {
  const base = new Date(contrato.fechaTermino + 'T00:00:00')
  base.setDate(base.getDate() + diasAmpliados())
  return base.toISOString().slice(0, 10)
}

// ─────────────────────────────────────────────────────────────
// Garantías / Fianzas
// ─────────────────────────────────────────────────────────────
export type TipoFianza =
  | 'Anticipo'
  | 'Cumplimiento'
  | 'Vicios ocultos'
  | 'Buena calidad'

export type Fianza = {
  id: string
  tipo: TipoFianza
  afianzadora: string
  poliza: string
  monto: number
  inicio: string
  vencimiento: string
  estatus: 'Vigente' | 'Por liberar' | 'Pendiente'
}

export const fianzas: Fianza[] = [
  {
    id: 'fz-001',
    tipo: 'Anticipo',
    afianzadora: 'Afianzadora Aserta',
    poliza: 'AS-4471902',
    monto: 55_356_000,
    inicio: '2025-03-01',
    vencimiento: '2026-03-31',
    estatus: 'Vigente',
  },
  {
    id: 'fz-002',
    tipo: 'Cumplimiento',
    afianzadora: 'Afianzadora Aserta',
    poliza: 'AS-4471903',
    monto: 18_452_000,
    inicio: '2025-03-01',
    vencimiento: '2026-09-30',
    estatus: 'Vigente',
  },
  {
    id: 'fz-003',
    tipo: 'Buena calidad',
    afianzadora: 'Chubb Fianzas Monterrey',
    poliza: 'CH-880145',
    monto: 9_226_000,
    inicio: '2025-06-15',
    vencimiento: '2026-07-15',
    estatus: 'Vigente',
  },
  {
    id: 'fz-004',
    tipo: 'Vicios ocultos',
    afianzadora: 'Chubb Fianzas Monterrey',
    poliza: 'CH-880146',
    monto: 18_452_000,
    inicio: '2026-08-31',
    vencimiento: '2027-08-31',
    estatus: 'Pendiente',
  },
]

export type SemaforoNivel = 'vencido' | 'critico' | 'proximo' | 'vigente' | 'pendiente'

export function semaforoFianza(f: Fianza): {
  nivel: SemaforoNivel
  dias: number
  label: string
} {
  const dias = diasRestantes(f.vencimiento)
  if (f.estatus === 'Pendiente') {
    return { nivel: 'pendiente', dias, label: 'Por constituir' }
  }
  if (dias < 0) return { nivel: 'vencido', dias, label: `Vencida hace ${Math.abs(dias)} d` }
  if (dias <= 30) return { nivel: 'critico', dias, label: `Vence en ${dias} d` }
  if (dias <= 90) return { nivel: 'proximo', dias, label: `Vence en ${dias} d` }
  return { nivel: 'vigente', dias, label: `Vence en ${dias} d` }
}
