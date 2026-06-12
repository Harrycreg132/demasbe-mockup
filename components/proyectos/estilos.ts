import type { Obra, TipoObra } from '@/lib/proyectos-data'

export const estatusStyles: Record<Obra['estatus'], string> = {
  'En ejecución': 'bg-success/15 text-success border-success/20',
  'Por iniciar': 'bg-secondary text-secondary-foreground',
  Suspendida: 'bg-warning/15 text-warning border-warning/20',
  Cerrada: 'bg-muted text-muted-foreground',
}

export const desvStyles: Record<'success' | 'warning' | 'destructive', string> = {
  success: 'bg-success/15 text-success border-success/20',
  warning: 'bg-warning/15 text-warning border-warning/20',
  destructive: 'bg-destructive/15 text-destructive border-destructive/20',
}

export const tipoStyles: Record<TipoObra, string> = {
  Ducto: 'bg-chart-1/15 text-chart-1 border-chart-1/20',
  'Obra civil': 'bg-chart-2/15 text-chart-2 border-chart-2/20',
  Plataforma: 'bg-chart-3/15 text-chart-3 border-chart-3/20',
  'Estructura metálica': 'bg-chart-4/15 text-chart-4 border-chart-4/20',
}
