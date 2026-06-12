import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Activos fijos · registro
// ─────────────────────────────────────────────────────────────
export type CategoriaActivo =
  | 'Maquinaria y equipo'
  | 'Equipo de transporte'
  | 'Equipo de cómputo'
  | 'Mobiliario y equipo'
  | 'Equipo de construcción'

export type EstadoActivo = 'activo' | 'en_mantenimiento' | 'baja'

export type ActivoFijo = {
  id: string
  codigo: string
  descripcion: string
  categoria: CategoriaActivo
  fechaAdquisicion: string
  costoAdquisicion: number
  valorResidual: number
  // Depreciación contable (vida útil en años)
  vidaUtilContable: number
  // Tasa fiscal anual (LISR art. 34/35)
  tasaFiscal: number
  ubicacion: string
  centroCosto: string
  estado: EstadoActivo
}

export const activos: ActivoFijo[] = [
  {
    id: 'af-1',
    codigo: 'MAQ-EXC-021',
    descripcion: 'Excavadora hidráulica CAT 336',
    categoria: 'Maquinaria y equipo',
    fechaAdquisicion: '2023-03-15',
    costoAdquisicion: 8_900_000,
    valorResidual: 890_000,
    vidaUtilContable: 8,
    tasaFiscal: 0.25,
    ubicacion: 'Gasoducto Ramal Norte',
    centroCosto: 'CC-014',
    estado: 'activo',
  },
  {
    id: 'af-2',
    codigo: 'MAQ-GRU-008',
    descripcion: 'Grúa telescópica 80 t Liebherr',
    categoria: 'Equipo de construcción',
    fechaAdquisicion: '2022-08-01',
    costoAdquisicion: 21_400_000,
    valorResidual: 2_140_000,
    vidaUtilContable: 10,
    tasaFiscal: 0.1,
    ubicacion: 'Plataforma Atasta',
    centroCosto: 'CC-031',
    estado: 'activo',
  },
  {
    id: 'af-3',
    codigo: 'TRA-CAM-045',
    descripcion: 'Camión de volteo Kenworth T880',
    categoria: 'Equipo de transporte',
    fechaAdquisicion: '2024-01-20',
    costoAdquisicion: 3_200_000,
    valorResidual: 320_000,
    vidaUtilContable: 5,
    tasaFiscal: 0.25,
    ubicacion: 'Almacén Central',
    centroCosto: 'CC-000',
    estado: 'activo',
  },
  {
    id: 'af-4',
    codigo: 'MAQ-SOL-112',
    descripcion: 'Planta de soldadura automática (banda)',
    categoria: 'Maquinaria y equipo',
    fechaAdquisicion: '2023-11-10',
    costoAdquisicion: 5_600_000,
    valorResidual: 560_000,
    vidaUtilContable: 8,
    tasaFiscal: 0.25,
    ubicacion: 'Gasoducto Ramal Norte',
    centroCosto: 'CC-014',
    estado: 'en_mantenimiento',
  },
  {
    id: 'af-5',
    codigo: 'COM-SRV-003',
    descripcion: 'Servidor y equipo de cómputo oficina técnica',
    categoria: 'Equipo de cómputo',
    fechaAdquisicion: '2024-06-05',
    costoAdquisicion: 980_000,
    valorResidual: 0,
    vidaUtilContable: 3,
    tasaFiscal: 0.3,
    ubicacion: 'Corporativo Cd. del Carmen',
    centroCosto: 'CC-000',
    estado: 'activo',
  },
  {
    id: 'af-6',
    codigo: 'MAQ-BOM-067',
    descripcion: 'Bomba de lodos de alta presión',
    categoria: 'Maquinaria y equipo',
    fechaAdquisicion: '2021-05-12',
    costoAdquisicion: 1_750_000,
    valorResidual: 175_000,
    vidaUtilContable: 8,
    tasaFiscal: 0.25,
    ubicacion: 'PTAR Atasta',
    centroCosto: 'CC-009',
    estado: 'baja',
  },
]

export const estadoActivoMeta: Record<EstadoActivo, { label: string; tono: string }> = {
  activo: { label: 'En operación', tono: 'success' },
  en_mantenimiento: { label: 'En mantenimiento', tono: 'warning' },
  baja: { label: 'Dado de baja', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Cálculos de depreciación
// ─────────────────────────────────────────────────────────────
const HOY = new Date('2026-06-11T00:00:00')

export function aniosTranscurridos(a: ActivoFijo): number {
  const inicio = new Date(a.fechaAdquisicion + 'T00:00:00')
  const ms = HOY.getTime() - inicio.getTime()
  return Math.max(0, ms / (1000 * 60 * 60 * 24 * 365.25))
}

// Depreciación contable: línea recta sobre (costo - residual) / vida útil
export function depreciacionAnualContable(a: ActivoFijo): number {
  return (a.costoAdquisicion - a.valorResidual) / a.vidaUtilContable
}

export function depreciacionAcumuladaContable(a: ActivoFijo): number {
  const anios = Math.min(aniosTranscurridos(a), a.vidaUtilContable)
  return depreciacionAnualContable(a) * anios
}

export function valorEnLibrosContable(a: ActivoFijo): number {
  return a.costoAdquisicion - depreciacionAcumuladaContable(a)
}

// Depreciación fiscal: línea recta sobre costo × tasa anual (LISR)
export function depreciacionAnualFiscal(a: ActivoFijo): number {
  return a.costoAdquisicion * a.tasaFiscal
}

export function depreciacionAcumuladaFiscal(a: ActivoFijo): number {
  const aniosMax = 1 / a.tasaFiscal
  const anios = Math.min(aniosTranscurridos(a), aniosMax)
  return depreciacionAnualFiscal(a) * anios
}

export function valorEnLibrosFiscal(a: ActivoFijo): number {
  return Math.max(0, a.costoAdquisicion - depreciacionAcumuladaFiscal(a))
}

export function porcentajeDepreciado(a: ActivoFijo): number {
  return (depreciacionAcumuladaContable(a) / (a.costoAdquisicion - a.valorResidual)) * 100
}

// Totales de cartera
export function totalCostoActivos(): number {
  return activos.reduce((s, a) => s + a.costoAdquisicion, 0)
}
export function totalDepreciacionContable(): number {
  return activos.reduce((s, a) => s + depreciacionAcumuladaContable(a), 0)
}
export function totalValorLibrosContable(): number {
  return activos.reduce((s, a) => s + valorEnLibrosContable(a), 0)
}
