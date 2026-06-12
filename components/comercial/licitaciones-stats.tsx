import type { LucideIcon } from 'lucide-react'
import { Trophy, XCircle, Target, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { licitacionesStats, formatMXN } from '@/lib/comercial-data'
import { cn } from '@/lib/utils'

export function LicitacionesStats() {
  const s = licitacionesStats()

  const items: {
    label: string
    value: string
    sub: string
    icon: LucideIcon
    tone: 'success' | 'destructive' | 'accent' | 'primary'
  }[] = [
    {
      label: 'Ganadas',
      value: String(s.ganadas),
      sub: `${formatMXN(s.montoGanado, true)} adjudicado`,
      icon: Trophy,
      tone: 'success',
    },
    {
      label: 'Perdidas',
      value: String(s.perdidas),
      sub: `${formatMXN(s.montoPerdido, true)} no adjudicado`,
      icon: XCircle,
      tone: 'destructive',
    },
    {
      label: 'Tasa de adjudicación',
      value: `${s.tasaAdjudicacion}%`,
      sub: `${s.ganadas} de ${s.ganadas + s.perdidas} resueltas`,
      icon: Target,
      tone: 'accent',
    },
    {
      label: 'En proceso',
      value: String(s.enProceso),
      sub: `${formatMXN(s.montoEnProceso, true)} en juego`,
      icon: Clock,
      tone: 'primary',
    },
  ]

  const toneStyles: Record<(typeof items)[number]['tone'], string> = {
    success: 'bg-success/15 text-success',
    destructive: 'bg-destructive/15 text-destructive',
    accent: 'bg-accent/15 text-accent',
    primary: 'bg-secondary text-primary',
  }

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((it) => (
        <Card key={it.label} className="gap-0 py-0">
          <CardContent className="flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                {it.label}
              </span>
              <span
                className={cn(
                  'flex size-7 items-center justify-center rounded-md',
                  toneStyles[it.tone],
                )}
              >
                <it.icon className="size-4" />
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight tabular-nums">
                {it.value}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{it.sub}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
