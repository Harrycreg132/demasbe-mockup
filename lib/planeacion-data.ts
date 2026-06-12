import { formatMXN } from '@/lib/mock-data'

export { formatMXN }

// ─────────────────────────────────────────────────────────────
// Helpers de formato y fechas
// ─────────────────────────────────────────────────────────────
export function fmt2(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function fmtPct(value: number): string {
  return `${new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)}%`
}

export function fmtFecha(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function fmtFechaCorta(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
  })
}

const MS_DIA = 86_400_000

export function diasEntre(a: string, b: string): number {
  return Math.round(
    (new Date(b + 'T00:00:00').getTime() - new Date(a + 'T00:00:00').getTime()) /
      MS_DIA,
  )
}

// Inicio del proyecto (ancla del Gantt)
export const PROYECTO_INICIO = '2025-01-06'
export const PROYECTO_FIN = '2025-12-19'

export function offsetDias(iso: string): number {
  return diasEntre(PROYECTO_INICIO, iso)
}

export const duracionProyectoDias = diasEntre(PROYECTO_INICIO, PROYECTO_FIN)

// ─────────────────────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────────────────────
export type TipoNodo = 'etapa' | 'frente' | 'concepto'

export type Actividad = {
  id: string
  wbs: string // clave EDT jerárquica, p.ej. "1.2.3"
  nombre: string
  tipo: TipoNodo
  nivel: number
  inicio: string // ISO
  fin: string // ISO
  duracion: number // días
  avance: number // % 0-100
  predecesoras: string[] // ids de actividades (FS)
  critica: boolean
  responsable?: string
  importe?: number
}

// ─────────────────────────────────────────────────────────────
// WBS / EDT + Actividades del Gantt
// Proyecto: Planta de Tratamiento de Aguas Residuales (PTAR)
// ─────────────────────────────────────────────────────────────
export const actividades: Actividad[] = [
  // 1 — Preliminares
  {
    id: 'a1',
    wbs: '1',
    nombre: 'Preliminares y obra inducida',
    tipo: 'etapa',
    nivel: 0,
    inicio: '2025-01-06',
    fin: '2025-02-28',
    duracion: 39,
    avance: 100,
    predecesoras: [],
    critica: true,
  },
  {
    id: 'a1.1',
    wbs: '1.1',
    nombre: 'Trazo y nivelación',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-01-06',
    fin: '2025-01-17',
    duracion: 10,
    avance: 100,
    predecesoras: [],
    critica: true,
    responsable: 'Topografía',
  },
  {
    id: 'a1.1.1',
    wbs: '1.1.1',
    nombre: 'Levantamiento topográfico',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-01-06',
    fin: '2025-01-10',
    duracion: 5,
    avance: 100,
    predecesoras: [],
    critica: true,
    importe: 185_000,
  },
  {
    id: 'a1.1.2',
    wbs: '1.1.2',
    nombre: 'Despalme y limpieza de terreno',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-01-13',
    fin: '2025-01-17',
    duracion: 5,
    avance: 100,
    predecesoras: ['a1.1.1'],
    critica: true,
    importe: 420_000,
  },
  {
    id: 'a1.2',
    wbs: '1.2',
    nombre: 'Instalaciones provisionales',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-01-20',
    fin: '2025-02-28',
    duracion: 30,
    avance: 100,
    predecesoras: ['a1.1'],
    critica: true,
    responsable: 'Construcción',
  },
  {
    id: 'a1.2.1',
    wbs: '1.2.1',
    nombre: 'Campamento y oficinas de obra',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-01-20',
    fin: '2025-02-07',
    duracion: 15,
    avance: 100,
    predecesoras: ['a1.1.2'],
    critica: true,
    importe: 680_000,
  },
  {
    id: 'a1.2.2',
    wbs: '1.2.2',
    nombre: 'Acometida eléctrica e hidráulica',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-02-10',
    fin: '2025-02-28',
    duracion: 15,
    avance: 100,
    predecesoras: ['a1.2.1'],
    critica: true,
    importe: 510_000,
  },

  // 2 — Cimentación
  {
    id: 'a2',
    wbs: '2',
    nombre: 'Cimentación de tanques',
    tipo: 'etapa',
    nivel: 0,
    inicio: '2025-03-03',
    fin: '2025-05-30',
    duracion: 65,
    avance: 82,
    predecesoras: ['a1'],
    critica: true,
  },
  {
    id: 'a2.1',
    wbs: '2.1',
    nombre: 'Excavación masiva',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-03-03',
    fin: '2025-03-28',
    duracion: 20,
    avance: 100,
    predecesoras: ['a1.2'],
    critica: true,
    responsable: 'Movimiento de tierras',
  },
  {
    id: 'a2.1.1',
    wbs: '2.1.1',
    nombre: 'Excavación con maquinaria',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-03-03',
    fin: '2025-03-21',
    duracion: 15,
    avance: 100,
    predecesoras: ['a1.2.2'],
    critica: true,
    importe: 1_240_000,
  },
  {
    id: 'a2.1.2',
    wbs: '2.1.2',
    nombre: 'Afine y plantilla',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-03-24',
    fin: '2025-03-28',
    duracion: 5,
    avance: 100,
    predecesoras: ['a2.1.1'],
    critica: true,
    importe: 360_000,
  },
  {
    id: 'a2.2',
    wbs: '2.2',
    nombre: 'Losas de cimentación',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-03-31',
    fin: '2025-05-30',
    duracion: 45,
    avance: 70,
    predecesoras: ['a2.1'],
    critica: true,
    responsable: 'Estructura',
  },
  {
    id: 'a2.2.1',
    wbs: '2.2.1',
    nombre: 'Armado de acero de refuerzo',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-03-31',
    fin: '2025-04-25',
    duracion: 20,
    avance: 100,
    predecesoras: ['a2.1.2'],
    critica: true,
    importe: 2_180_000,
  },
  {
    id: 'a2.2.2',
    wbs: '2.2.2',
    nombre: 'Colado de concreto f\'c=300',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-04-28',
    fin: '2025-05-30',
    duracion: 25,
    avance: 48,
    predecesoras: ['a2.2.1'],
    critica: true,
    importe: 3_420_000,
  },

  // 3 — Estructura y muros
  {
    id: 'a3',
    wbs: '3',
    nombre: 'Estructura y muros de tanques',
    tipo: 'etapa',
    nivel: 0,
    inicio: '2025-06-02',
    fin: '2025-08-29',
    duracion: 65,
    avance: 18,
    predecesoras: ['a2'],
    critica: true,
  },
  {
    id: 'a3.1',
    wbs: '3.1',
    nombre: 'Muros perimetrales de concreto',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-06-02',
    fin: '2025-07-25',
    duracion: 40,
    avance: 25,
    predecesoras: ['a2.2'],
    critica: true,
    responsable: 'Estructura',
  },
  {
    id: 'a3.1.1',
    wbs: '3.1.1',
    nombre: 'Cimbra y armado de muros',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-06-02',
    fin: '2025-06-27',
    duracion: 20,
    avance: 40,
    predecesoras: ['a2.2.2'],
    critica: true,
    importe: 2_950_000,
  },
  {
    id: 'a3.1.2',
    wbs: '3.1.2',
    nombre: 'Colado y curado de muros',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-06-30',
    fin: '2025-07-25',
    duracion: 20,
    avance: 10,
    predecesoras: ['a3.1.1'],
    critica: true,
    importe: 2_610_000,
  },
  {
    id: 'a3.2',
    wbs: '3.2',
    nombre: 'Losas tapa y pasarelas',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-07-28',
    fin: '2025-08-29',
    duracion: 25,
    avance: 0,
    predecesoras: ['a3.1'],
    critica: true,
    responsable: 'Estructura',
  },
  {
    id: 'a3.2.1',
    wbs: '3.2.1',
    nombre: 'Losas de cubierta',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-07-28',
    fin: '2025-08-29',
    duracion: 25,
    avance: 0,
    predecesoras: ['a3.1.2'],
    critica: true,
    importe: 1_870_000,
  },

  // 4 — Electromecánico (frente paralelo, no crítico parcial)
  {
    id: 'a4',
    wbs: '4',
    nombre: 'Equipamiento electromecánico',
    tipo: 'etapa',
    nivel: 0,
    inicio: '2025-07-07',
    fin: '2025-10-31',
    duracion: 85,
    avance: 5,
    predecesoras: ['a3.1'],
    critica: false,
  },
  {
    id: 'a4.1',
    wbs: '4.1',
    nombre: 'Suministro de equipos de bombeo',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-07-07',
    fin: '2025-09-12',
    duracion: 50,
    avance: 12,
    predecesoras: ['a3.1.1'],
    critica: false,
    responsable: 'Procura',
  },
  {
    id: 'a4.1.1',
    wbs: '4.1.1',
    nombre: 'Fabricación y entrega de bombas',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-07-07',
    fin: '2025-09-12',
    duracion: 50,
    avance: 12,
    predecesoras: ['a3.1.1'],
    critica: false,
    importe: 4_350_000,
  },
  {
    id: 'a4.2',
    wbs: '4.2',
    nombre: 'Montaje e instalación',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-09-15',
    fin: '2025-10-31',
    duracion: 35,
    avance: 0,
    predecesoras: ['a4.1', 'a3.2'],
    critica: false,
    responsable: 'Electromecánica',
  },
  {
    id: 'a4.2.1',
    wbs: '4.2.1',
    nombre: 'Montaje de equipos y tableros',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-09-15',
    fin: '2025-10-31',
    duracion: 35,
    avance: 0,
    predecesoras: ['a4.1.1', 'a3.2.1'],
    critica: false,
    importe: 2_280_000,
  },

  // 5 — Pruebas y entrega
  {
    id: 'a5',
    wbs: '5',
    nombre: 'Pruebas, arranque y entrega',
    tipo: 'etapa',
    nivel: 0,
    inicio: '2025-11-03',
    fin: '2025-12-19',
    duracion: 35,
    avance: 0,
    predecesoras: ['a4', 'a3'],
    critica: true,
  },
  {
    id: 'a5.1',
    wbs: '5.1',
    nombre: 'Pruebas de estanqueidad y funcionales',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-11-03',
    fin: '2025-11-28',
    duracion: 20,
    avance: 0,
    predecesoras: ['a4.2', 'a3.2'],
    critica: true,
    responsable: 'Calidad',
  },
  {
    id: 'a5.1.1',
    wbs: '5.1.1',
    nombre: 'Pruebas hidrostáticas',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-11-03',
    fin: '2025-11-28',
    duracion: 20,
    avance: 0,
    predecesoras: ['a4.2.1'],
    critica: true,
    importe: 640_000,
  },
  {
    id: 'a5.2',
    wbs: '5.2',
    nombre: 'Arranque y entrega-recepción',
    tipo: 'frente',
    nivel: 1,
    inicio: '2025-12-01',
    fin: '2025-12-19',
    duracion: 15,
    avance: 0,
    predecesoras: ['a5.1'],
    critica: true,
    responsable: 'Dirección de obra',
  },
  {
    id: 'a5.2.1',
    wbs: '5.2.1',
    nombre: 'Puesta en marcha y capacitación',
    tipo: 'concepto',
    nivel: 2,
    inicio: '2025-12-01',
    fin: '2025-12-19',
    duracion: 15,
    avance: 0,
    predecesoras: ['a5.1.1'],
    critica: true,
    importe: 520_000,
  },
]

export function actividadPorId(id: string): Actividad | undefined {
  return actividades.find((a) => a.id === id)
}

// Ruta crítica (ids) derivada de la bandera critica
export const rutaCritica = actividades.filter((a) => a.critica).map((a) => a.id)

// Totales WBS
export function totalImporteProyecto(): number {
  return actividades
    .filter((a) => a.tipo === 'concepto')
    .reduce((s, a) => s + (a.importe ?? 0), 0)
}

export function avancePonderado(): number {
  const conceptos = actividades.filter((a) => a.tipo === 'concepto')
  const total = conceptos.reduce((s, a) => s + (a.importe ?? 0), 0)
  if (!total) return 0
  const ejec = conceptos.reduce(
    (s, a) => s + (a.importe ?? 0) * (a.avance / 100),
    0,
  )
  return (ejec / total) * 100
}

// ─────────────────────────────────────────────────────────────
// Curva S programada (avance acumulado % por mes)
// ─────────────────────────────────────────────────────────────
export type PuntoCurvaS = {
  mes: string
  programado: number
  real: number | null
  avanceMensual: number
}

export const curvaS: PuntoCurvaS[] = [
  { mes: 'Ene', programado: 4, real: 4.2, avanceMensual: 4 },
  { mes: 'Feb', programado: 9, real: 9.1, avanceMensual: 5 },
  { mes: 'Mar', programado: 18, real: 17.2, avanceMensual: 9 },
  { mes: 'Abr', programado: 30, real: 28.4, avanceMensual: 12 },
  { mes: 'May', programado: 43, real: 39.8, avanceMensual: 13 },
  { mes: 'Jun', programado: 56, real: 50.1, avanceMensual: 13 },
  { mes: 'Jul', programado: 68, real: null, avanceMensual: 12 },
  { mes: 'Ago', programado: 78, real: null, avanceMensual: 10 },
  { mes: 'Sep', programado: 86, real: null, avanceMensual: 8 },
  { mes: 'Oct', programado: 93, real: null, avanceMensual: 7 },
  { mes: 'Nov', programado: 98, real: null, avanceMensual: 5 },
  { mes: 'Dic', programado: 100, real: null, avanceMensual: 2 },
]

// ─────────────────────────────────────────────────────────────
// Programas de recursos asociados a actividades
// ─────────────────────────────────────────────────────────────
export type TipoRecurso = 'suministro' | 'maquinaria' | 'personal'

export type ProgramaRecurso = {
  id: string
  tipo: TipoRecurso
  recurso: string
  unidad: string
  actividadId: string
  inicio: string
  fin: string
  cantidad: number
  // distribución mensual (Ene..Dic) para el histograma
  mensual: number[]
}

export const programasRecursos: ProgramaRecurso[] = [
  // Suministros
  {
    id: 's1',
    tipo: 'suministro',
    recurso: 'Acero de refuerzo (varilla)',
    unidad: 'ton',
    actividadId: 'a2.2.1',
    inicio: '2025-03-24',
    fin: '2025-04-25',
    cantidad: 320,
    mensual: [0, 0, 120, 200, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 's2',
    tipo: 'suministro',
    recurso: 'Concreto premezclado f\'c=300',
    unidad: 'm³',
    actividadId: 'a2.2.2',
    inicio: '2025-04-28',
    fin: '2025-07-25',
    cantidad: 4800,
    mensual: [0, 0, 0, 1200, 1400, 1200, 1000, 0, 0, 0, 0, 0],
  },
  {
    id: 's3',
    tipo: 'suministro',
    recurso: 'Cimbra metálica (renta)',
    unidad: 'm²',
    actividadId: 'a3.1.1',
    inicio: '2025-06-02',
    fin: '2025-07-25',
    cantidad: 2600,
    mensual: [0, 0, 0, 0, 0, 1500, 1100, 0, 0, 0, 0, 0],
  },
  {
    id: 's4',
    tipo: 'suministro',
    recurso: 'Equipos de bombeo sumergible',
    unidad: 'pza',
    actividadId: 'a4.1.1',
    inicio: '2025-07-07',
    fin: '2025-09-12',
    cantidad: 8,
    mensual: [0, 0, 0, 0, 0, 0, 2, 3, 3, 0, 0, 0],
  },
  // Maquinaria
  {
    id: 'm1',
    tipo: 'maquinaria',
    recurso: 'Excavadora 320 CL',
    unidad: 'hr',
    actividadId: 'a2.1.1',
    inicio: '2025-03-03',
    fin: '2025-03-21',
    cantidad: 360,
    mensual: [0, 0, 360, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'm2',
    tipo: 'maquinaria',
    recurso: 'Camión volteo 14 m³',
    unidad: 'hr',
    actividadId: 'a2.1.1',
    inicio: '2025-03-03',
    fin: '2025-03-28',
    cantidad: 640,
    mensual: [0, 0, 480, 160, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'm3',
    tipo: 'maquinaria',
    recurso: 'Bomba de concreto pluma 42 m',
    unidad: 'hr',
    actividadId: 'a2.2.2',
    inicio: '2025-04-28',
    fin: '2025-07-25',
    cantidad: 420,
    mensual: [0, 0, 0, 90, 120, 120, 90, 0, 0, 0, 0, 0],
  },
  {
    id: 'm4',
    tipo: 'maquinaria',
    recurso: 'Grúa hidráulica 50 ton',
    unidad: 'hr',
    actividadId: 'a4.2.1',
    inicio: '2025-09-15',
    fin: '2025-10-31',
    cantidad: 280,
    mensual: [0, 0, 0, 0, 0, 0, 0, 0, 140, 140, 0, 0],
  },
  // Personal
  {
    id: 'p1',
    tipo: 'personal',
    recurso: 'Cuadrilla de fierreros',
    unidad: 'jornal',
    actividadId: 'a2.2.1',
    inicio: '2025-03-31',
    fin: '2025-07-25',
    cantidad: 1680,
    mensual: [0, 0, 0, 420, 420, 480, 360, 0, 0, 0, 0, 0],
  },
  {
    id: 'p2',
    tipo: 'personal',
    recurso: 'Cuadrilla de albañilería',
    unidad: 'jornal',
    actividadId: 'a3.1.1',
    inicio: '2025-06-02',
    fin: '2025-08-29',
    cantidad: 1320,
    mensual: [0, 0, 0, 0, 0, 360, 480, 480, 0, 0, 0, 0],
  },
  {
    id: 'p3',
    tipo: 'personal',
    recurso: 'Personal electromecánico',
    unidad: 'jornal',
    actividadId: 'a4.2.1',
    inicio: '2025-09-15',
    fin: '2025-10-31',
    cantidad: 540,
    mensual: [0, 0, 0, 0, 0, 0, 0, 0, 240, 300, 0, 0],
  },
  {
    id: 'p4',
    tipo: 'personal',
    recurso: 'Cuadrilla de pruebas y arranque',
    unidad: 'jornal',
    actividadId: 'a5.1.1',
    inicio: '2025-11-03',
    fin: '2025-12-19',
    cantidad: 380,
    mensual: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 240, 140],
  },
]

export const MESES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
]

export const tipoRecursoLabel: Record<TipoRecurso, string> = {
  suministro: 'Suministros',
  maquinaria: 'Maquinaria',
  personal: 'Personal',
}
