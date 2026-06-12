// Datos de ejemplo (mockup) para el centro de notificaciones de la Plataforma DEMASBE
import {
  FileCheck2,
  ReceiptText,
  ShieldAlert,
  BadgeCheck,
  PackageCheck,
  TrendingDown,
  Wrench,
  ClipboardCheck,
  Building2,
  type LucideIcon,
} from 'lucide-react'

export type NotifPrioridad = 'critica' | 'advertencia' | 'informativa'

export type NotifCategoriaId =
  | 'estimaciones'
  | 'cfdi'
  | 'sspa'
  | 'certificaciones'
  | 'almacen'
  | 'desviacion'
  | 'maquinaria'
  | 'compras'
  | 'sat'

export type NotifCategoria = {
  id: NotifCategoriaId
  label: string
  icon: LucideIcon
}

export const categorias: NotifCategoria[] = [
  { id: 'estimaciones', label: 'Estimaciones', icon: FileCheck2 },
  { id: 'cfdi', label: 'CFDI', icon: ReceiptText },
  { id: 'sspa', label: 'SSPA', icon: ShieldAlert },
  { id: 'certificaciones', label: 'Certificaciones', icon: BadgeCheck },
  { id: 'almacen', label: 'Almacén', icon: PackageCheck },
  { id: 'desviacion', label: 'Desviaciones', icon: TrendingDown },
  { id: 'maquinaria', label: 'Maquinaria', icon: Wrench },
  { id: 'compras', label: 'Compras', icon: ClipboardCheck },
  { id: 'sat', label: 'SAT / Cumplimiento', icon: Building2 },
]

export const categoriaMap: Record<NotifCategoriaId, NotifCategoria> =
  Object.fromEntries(categorias.map((c) => [c.id, c])) as Record<
    NotifCategoriaId,
    NotifCategoria
  >

export type Notificacion = {
  id: string
  categoria: NotifCategoriaId
  prioridad: NotifPrioridad
  titulo: string
  descripcion: string
  obra: string
  // milisegundos desde "ahora" hacia el pasado
  haceMs: number
  leida: boolean
  // acción contextual
  accion: string
  href: string
}

const MIN = 60_000
const HORA = 60 * MIN
const DIA = 24 * HORA

// Notificaciones de ejemplo realistas (español de México)
export const notificacionesSeed: Notificacion[] = [
  {
    id: 'n-001',
    categoria: 'estimaciones',
    prioridad: 'advertencia',
    titulo: 'Estimación #14 lista para autorizar',
    descripcion:
      'El residente envió la estimación quincenal por $1,240,500.00 a supervisión de cliente.',
    obra: 'Rehabilitación Ducto 36" Cactus–Nuevo PEMEX',
    haceMs: 35 * MIN,
    leida: false,
    accion: 'Autorizar',
    href: '/estimaciones',
  },
  {
    id: 'n-002',
    categoria: 'cfdi',
    prioridad: 'critica',
    titulo: '3 CFDI rechazados por el PAC',
    descripcion:
      'El PAC rechazó los comprobantes por error en el complemento de pago (REP). Requieren corrección.',
    obra: 'Plataforma Litoral-A Sonda de Campeche',
    haceMs: 2 * HORA,
    leida: false,
    accion: 'Revisar',
    href: '/cfdi',
  },
  {
    id: 'n-003',
    categoria: 'sspa',
    prioridad: 'critica',
    titulo: 'Permiso de trabajo en caliente vencido',
    descripcion:
      'El permiso PT-2025-0488 venció hace 1 día y hay actividad de soldadura programada.',
    obra: 'Plataforma Litoral-A Sonda de Campeche',
    haceMs: 4 * HORA,
    leida: false,
    accion: 'Revisar',
    href: '/sspa-hse',
  },
  {
    id: 'n-004',
    categoria: 'certificaciones',
    prioridad: 'advertencia',
    titulo: 'Certificación de soldador por vencer',
    descripcion:
      'La calificación WPS/PQR del soldador J. Méndez (TIG 6G) vence en 5 días.',
    obra: 'Rehabilitación Ducto 36" Cactus–Nuevo PEMEX',
    haceMs: 6 * HORA,
    leida: false,
    accion: 'Ver',
    href: '/qa-qc',
  },
  {
    id: 'n-005',
    categoria: 'almacen',
    prioridad: 'advertencia',
    titulo: 'Material crítico recibido sin certificado de colada',
    descripcion:
      'Ingresó tubería API 5L X52 sin el certificado de colada (heat number) correspondiente.',
    obra: 'Subestación Eléctrica Macuspana 230 kV',
    haceMs: 9 * HORA,
    leida: false,
    accion: 'Revisar',
    href: '/almacen',
  },
  {
    id: 'n-006',
    categoria: 'desviacion',
    prioridad: 'critica',
    titulo: 'Desviación físico-financiera supera umbral',
    descripcion:
      'La obra rebasa -8% entre avance físico y financiero, por encima del umbral del 5%.',
    obra: 'Subestación Eléctrica Macuspana 230 kV',
    haceMs: 22 * HORA,
    leida: true,
    accion: 'Ver',
    href: '/proyectos',
  },
  {
    id: 'n-007',
    categoria: 'maquinaria',
    prioridad: 'advertencia',
    titulo: 'Verificación de grúa vencida',
    descripcion:
      'La grúa Grove RT765E-2 tiene la inspección de izaje y póliza vencidas desde ayer.',
    obra: 'Plataforma Litoral-A Sonda de Campeche',
    haceMs: 26 * HORA,
    leida: true,
    accion: 'Revisar',
    href: '/maquinaria',
  },
  {
    id: 'n-008',
    categoria: 'compras',
    prioridad: 'informativa',
    titulo: 'Orden de compra pendiente de aprobación',
    descripcion:
      'La OC-2025-0612 por $486,200.00 de consumibles de soldadura espera tu visto bueno.',
    obra: 'Rehabilitación Ducto 36" Cactus–Nuevo PEMEX',
    haceMs: 2 * DIA,
    leida: true,
    accion: 'Autorizar',
    href: '/compras',
  },
  {
    id: 'n-009',
    categoria: 'sat',
    prioridad: 'critica',
    titulo: 'Proveedor detectado en lista 69-B del SAT',
    descripcion:
      'Aceros del Golfo S.A. de C.V. aparece como presunto (EFOS). Suspender operaciones y validar.',
    obra: 'General / Administración',
    haceMs: 3 * DIA,
    leida: false,
    accion: 'Revisar',
    href: '/administracion',
  },
  {
    id: 'n-010',
    categoria: 'certificaciones',
    prioridad: 'informativa',
    titulo: 'DC-3 por vencer de 4 trabajadores',
    descripcion:
      'Las constancias DC-3 de competencias laborales vencen este mes para personal de obra.',
    obra: 'Subestación Eléctrica Macuspana 230 kV',
    haceMs: 4 * DIA,
    leida: true,
    accion: 'Ver',
    href: '/rh-nomina',
  },
  {
    id: 'n-011',
    categoria: 'cfdi',
    prioridad: 'advertencia',
    titulo: '5 CFDI pendientes de timbrar',
    descripcion:
      'Hay comprobantes en borrador listos para timbrado del periodo en curso.',
    obra: 'Rehabilitación Ducto 36" Cactus–Nuevo PEMEX',
    haceMs: 5 * DIA,
    leida: true,
    accion: 'Ver',
    href: '/cfdi',
  },
  {
    id: 'n-012',
    categoria: 'compras',
    prioridad: 'informativa',
    titulo: 'Requisición pendiente de aprobación',
    descripcion:
      'La requisición REQ-2025-0331 de EPP y herramienta menor espera autorización.',
    obra: 'Plataforma Litoral-A Sonda de Campeche',
    haceMs: 6 * DIA,
    leida: true,
    accion: 'Autorizar',
    href: '/compras',
  },
]

// Etiquetas y estilos por prioridad (usando tokens del sistema de diseño)
export const prioridadConfig: Record<
  NotifPrioridad,
  { label: string; dot: string; badge: string; iconWrap: string }
> = {
  critica: {
    label: 'Crítica',
    dot: 'bg-destructive',
    badge: 'bg-destructive/10 text-destructive',
    iconWrap: 'bg-destructive/10 text-destructive',
  },
  advertencia: {
    label: 'Advertencia',
    dot: 'bg-warning',
    badge: 'bg-warning/15 text-warning-foreground',
    iconWrap: 'bg-warning/15 text-warning-foreground',
  },
  informativa: {
    label: 'Informativa',
    dot: 'bg-primary',
    badge: 'bg-primary/10 text-primary',
    iconWrap: 'bg-primary/10 text-primary',
  },
}

// Tiempo relativo en español ("hace 2 h")
export function tiempoRelativo(haceMs: number): string {
  const min = Math.round(haceMs / MIN)
  if (min < 1) return 'hace un momento'
  if (min < 60) return `hace ${min} min`
  const horas = Math.round(haceMs / HORA)
  if (horas < 24) return `hace ${horas} h`
  const dias = Math.round(haceMs / DIA)
  if (dias === 1) return 'ayer'
  if (dias < 7) return `hace ${dias} días`
  const semanas = Math.round(dias / 7)
  return `hace ${semanas} sem`
}

// Agrupa por rango de fecha para la página completa
export type GrupoFecha = 'Hoy' | 'Ayer' | 'Esta semana' | 'Anteriores'

export function grupoPorFecha(haceMs: number): GrupoFecha {
  if (haceMs < DIA) return 'Hoy'
  if (haceMs < 2 * DIA) return 'Ayer'
  if (haceMs < 7 * DIA) return 'Esta semana'
  return 'Anteriores'
}

export const ordenGrupos: GrupoFecha[] = [
  'Hoy',
  'Ayer',
  'Esta semana',
  'Anteriores',
]
