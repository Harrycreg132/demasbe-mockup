// Datos del módulo PROYECTOS / OBRAS — entidad central del sistema.
// Extiende las obras base de mock-data con tipo, empresa, residente, WBS,
// frentes, equipo, documentos e hitos.

import {
  obras as obrasBase,
  empresas,
  periodos,
  formatMXN,
  desviacion,
  type Obra as ObraBase,
  type Empresa,
} from '@/lib/mock-data'

export { formatMXN, desviacion, empresas, periodos }
export type { Empresa }

export function fmtFecha(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export type TipoObra =
  | 'Ducto'
  | 'Obra civil'
  | 'Plataforma'
  | 'Estructura metálica'

export type OrigenObra = 'Desde cero' | 'Licitación ganada'

export type Obra = ObraBase & {
  clave: string
  tipo: TipoObra
  empresaId: string
  residente: string
  descripcion: string
  moneda: 'MXN'
  origen: OrigenObra
}

// Metadatos por obra para enriquecer las obras base
const meta: Record<
  string,
  {
    clave: string
    tipo: TipoObra
    empresaId: string
    residente: string
    descripcion: string
    origen: OrigenObra
  }
> = {
  'obra-001': {
    clave: 'DB-2025-001',
    tipo: 'Ducto',
    empresaId: 'demasbe-energia',
    residente: 'Ing. Roberto Sánchez Cruz',
    descripcion:
      'Rehabilitación de 18.4 km de ducto de 36" de diámetro entre las estaciones Cactus y Nuevo PEMEX, incluyendo recubrimiento anticorrosivo, pruebas hidrostáticas y reposición de válvulas de seccionamiento.',
    origen: 'Licitación ganada',
  },
  'obra-002': {
    clave: 'DB-2025-002',
    tipo: 'Plataforma',
    empresaId: 'demasbe-energia',
    residente: 'Ing. Laura Patricia Méndez',
    descripcion:
      'Construcción de plataforma industrial de compresión de gas en Atasta, incluyendo cimentación profunda, montaje de skids y obra electromecánica asociada.',
    origen: 'Licitación ganada',
  },
  'obra-003': {
    clave: 'DB-2025-003',
    tipo: 'Obra civil',
    empresaId: 'demasbe',
    residente: 'Ing. Carlos Iván Domínguez',
    descripcion:
      'Subestación eléctrica encapsulada de 115 kV en Dos Bocas: obra civil de casetas, ductos eléctricos, malla de tierras y patios de maniobra.',
    origen: 'Desde cero',
  },
  'obra-004': {
    clave: 'DB-2025-004',
    tipo: 'Estructura metálica',
    empresaId: 'demasbe-montajes',
    residente: 'Ing. Miguel Ángel Torres',
    descripcion:
      'Fabricación y montaje de rack de tuberías en estructura metálica para refinería, incluyendo soldadura certificada, granallado y aplicación de recubrimiento de alto desempeño.',
    origen: 'Licitación ganada',
  },
  'obra-005': {
    clave: 'DB-2025-005',
    tipo: 'Obra civil',
    empresaId: 'demasbe',
    residente: 'Ing. Ana Lucía Vega',
    descripcion:
      'Construcción de patio de maniobras y vialidades de concreto hidráulico en Coatzacoalcos, con sistema de drenaje pluvial y obras complementarias.',
    origen: 'Desde cero',
  },
  'obra-006': {
    clave: 'DB-2024-018',
    tipo: 'Ducto',
    empresaId: 'demasbe-energia',
    residente: 'Ing. Jorge Alberto Peña',
    descripcion:
      'Interconexión de ducto de 24" a terminal marítima en Ciudad del Carmen, con cruzamientos direccionales y empalmes en caliente.',
    origen: 'Licitación ganada',
  },
  'obra-007': {
    clave: 'DB-2024-021',
    tipo: 'Estructura metálica',
    empresaId: 'demasbe-montajes',
    residente: 'Ing. Sofía Ramírez Gil',
    descripcion:
      'Fabricación de tanque de almacenamiento API-650 de 20,000 bbl. Obra suspendida por reprogramación presupuestal del cliente.',
    origen: 'Desde cero',
  },
}

export const obras: Obra[] = obrasBase.map((o) => ({
  ...o,
  ...meta[o.id],
  moneda: 'MXN' as const,
}))

export const tiposObra: TipoObra[] = [
  'Ducto',
  'Obra civil',
  'Plataforma',
  'Estructura metálica',
]

export const estatusObra: Obra['estatus'][] = [
  'En ejecución',
  'Por iniciar',
  'Suspendida',
  'Cerrada',
]

export const clientes: string[] = Array.from(
  new Set(obras.map((o) => o.cliente)),
)

export function getObra(id: string): Obra | undefined {
  return obras.find((o) => o.id === id)
}

export function empresaNombre(id: string): string {
  return empresas.find((e) => e.id === id)?.nombre ?? '—'
}

// ---- Estructura WBS/EDT por obra (genérica de ejemplo) ----
export type ConceptoWBS = {
  clave: string
  nombre: string
  avance: number
}
export type FrenteWBS = {
  clave: string
  nombre: string
  avance: number
  conceptos: ConceptoWBS[]
}
export type EtapaWBS = {
  clave: string
  nombre: string
  avance: number
  frentes: FrenteWBS[]
}

export const wbsEjemplo: EtapaWBS[] = [
  {
    clave: 'E-01',
    nombre: 'Obra preliminar y movilización',
    avance: 100,
    frentes: [
      {
        clave: 'F-01',
        nombre: 'Campamento e instalaciones provisionales',
        avance: 100,
        conceptos: [
          { clave: 'C-0101', nombre: 'Trazo y nivelación', avance: 100 },
          { clave: 'C-0102', nombre: 'Habilitación de oficinas de obra', avance: 100 },
        ],
      },
    ],
  },
  {
    clave: 'E-02',
    nombre: 'Obra civil y cimentaciones',
    avance: 72,
    frentes: [
      {
        clave: 'F-02',
        nombre: 'Excavación y rellenos',
        avance: 88,
        conceptos: [
          { clave: 'C-0201', nombre: 'Excavación en material tipo II', avance: 95 },
          { clave: 'C-0202', nombre: 'Relleno compactado al 95% Proctor', avance: 80 },
        ],
      },
      {
        clave: 'F-03',
        nombre: 'Concreto estructural',
        avance: 58,
        conceptos: [
          { clave: 'C-0203', nombre: 'Cimentación de pilas coladas in situ', avance: 70 },
          { clave: 'C-0204', nombre: 'Losa de cimentación f’c=250', avance: 45 },
        ],
      },
    ],
  },
  {
    clave: 'E-03',
    nombre: 'Obra electromecánica',
    avance: 24,
    frentes: [
      {
        clave: 'F-04',
        nombre: 'Montaje mecánico',
        avance: 30,
        conceptos: [
          { clave: 'C-0301', nombre: 'Montaje de tubería de proceso', avance: 35 },
          { clave: 'C-0302', nombre: 'Pruebas hidrostáticas', avance: 12 },
        ],
      },
    ],
  },
]

// ---- Frentes de obra (resumen) ----
export type Frente = {
  id: string
  nombre: string
  responsable: string
  avance: number
  estatus: 'En proceso' | 'Por iniciar' | 'Concluido'
}

export const frentesEjemplo: Frente[] = [
  { id: 'fr-1', nombre: 'Frente Norte — Ducto km 0+000 a 6+200', responsable: 'Ing. Raúl Cabrera', avance: 84, estatus: 'En proceso' },
  { id: 'fr-2', nombre: 'Frente Centro — Cruzamientos direccionales', responsable: 'Ing. Patricia Luna', avance: 61, estatus: 'En proceso' },
  { id: 'fr-3', nombre: 'Frente Sur — Empalmes y pruebas', responsable: 'Ing. Daniel Ortega', avance: 18, estatus: 'En proceso' },
  { id: 'fr-4', nombre: 'Frente Marítimo — Terminal', responsable: 'Ing. Mónica Ríos', avance: 0, estatus: 'Por iniciar' },
]

// ---- Equipo del proyecto ----
export type MiembroEquipo = {
  id: string
  nombre: string
  iniciales: string
  rol: string
}

export const equipoEjemplo: MiembroEquipo[] = [
  { id: 'eq-1', nombre: 'Ing. Roberto Sánchez Cruz', iniciales: 'RS', rol: 'Residente de obra' },
  { id: 'eq-2', nombre: 'Ing. Fernando Aguilar', iniciales: 'FA', rol: 'Superintendente' },
  { id: 'eq-3', nombre: 'C.P. Mariana Solís', iniciales: 'MS', rol: 'Control de costos' },
  { id: 'eq-4', nombre: 'Ing. Héctor Padrón', iniciales: 'HP', rol: 'Coordinador SSPA' },
  { id: 'eq-5', nombre: 'Ing. Gabriela Núñez', iniciales: 'GN', rol: 'Jefe de calidad (QA/QC)' },
]

export const rolesEquipo = [
  'Residente de obra',
  'Superintendente',
  'Control de costos',
  'Coordinador SSPA',
  'Jefe de calidad (QA/QC)',
  'Ingeniero de campo',
  'Almacenista',
]

// ---- Documentos del expediente ----
export type DocObra = {
  id: string
  nombre: string
  tipo: 'Contrato' | 'Planos' | 'Dossier' | 'Permiso'
  tamano: string
  fecha: string
}

export const documentosEjemplo: DocObra[] = [
  { id: 'doc-1', nombre: 'Contrato adjudicado y anexos', tipo: 'Contrato', tamano: '4.2 MB', fecha: '2025-01-15' },
  { id: 'doc-2', nombre: 'Planos constructivos (Rev. C)', tipo: 'Planos', tamano: '28.6 MB', fecha: '2025-01-22' },
  { id: 'doc-3', nombre: 'Dossier de calidad — Parcial 1', tipo: 'Dossier', tamano: '12.1 MB', fecha: '2025-04-30' },
  { id: 'doc-4', nombre: 'Permiso SSPA trabajo en caliente', tipo: 'Permiso', tamano: '0.8 MB', fecha: '2025-05-12' },
]

// ---- Hitos / línea de tiempo ----
export type Hito = {
  id: string
  nombre: string
  fecha: string
  estado: 'Completado' | 'En curso' | 'Pendiente'
}

export const hitosEjemplo: Hito[] = [
  { id: 'h-1', nombre: 'Firma de contrato y anticipo', fecha: '2025-01-15', estado: 'Completado' },
  { id: 'h-2', nombre: 'Movilización y campamento', fecha: '2025-02-03', estado: 'Completado' },
  { id: 'h-3', nombre: 'Inicio de obra civil', fecha: '2025-02-24', estado: 'Completado' },
  { id: 'h-4', nombre: 'Hito 50% avance físico', fecha: '2025-05-30', estado: 'En curso' },
  { id: 'h-5', nombre: 'Pruebas hidrostáticas', fecha: '2025-08-15', estado: 'Pendiente' },
  { id: 'h-6', nombre: 'Entrega-recepción y finiquito', fecha: '2025-09-30', estado: 'Pendiente' },
]

// ---- KPIs financieros del detalle ----
export function kpisObra(o: Obra) {
  const costoReal = Math.round(o.estimado * 0.86)
  const margen = o.estimado > 0 ? Math.round(((o.estimado - costoReal) / o.estimado) * 100) : 0
  return {
    presupuesto: o.presupuesto,
    estimado: o.estimado,
    facturado: o.facturado,
    costoReal,
    margen,
    desviacion: o.avanceFisico - o.avanceFinanciero,
  }
}

// Curva S específica para el detalle (reusa curvaSPorObra si existe)
export { curvaSPorObra } from '@/lib/mock-data'

// ---- Accesos rápidos a módulos de la obra ----
export type AccesoModulo = {
  titulo: string
  descripcion: string
  href: string
  icono:
    | 'presupuesto'
    | 'contrato'
    | 'planeacion'
    | 'control'
    | 'estimaciones'
    | 'almacen'
    | 'calidad'
    | 'sspa'
}

export const accesosModulos: AccesoModulo[] = [
  { titulo: 'Presupuesto / APU', descripcion: 'Catálogo de conceptos y matrices', href: '/presupuestos', icono: 'presupuesto' },
  { titulo: 'Contrato', descripcion: 'Catálogo, convenios y garantías', href: '/contratos', icono: 'contrato' },
  { titulo: 'Planeación', descripcion: 'Programa, WBS y curva S', href: '/planeacion', icono: 'planeacion' },
  { titulo: 'Control de Obra', descripcion: 'Avance, volumetría y bitácora', href: '/control-obra', icono: 'control' },
  { titulo: 'Estimaciones', descripcion: 'Generadores y autorización', href: '/estimaciones', icono: 'estimaciones' },
  { titulo: 'Almacén', descripcion: 'Existencias y movimientos', href: '/almacen', icono: 'almacen' },
  { titulo: 'Calidad', descripcion: 'ITP, NCR y dossier', href: '/qa-qc', icono: 'calidad' },
  { titulo: 'SSPA', descripcion: 'Permisos e indicadores', href: '/sspa-hse', icono: 'sspa' },
]
