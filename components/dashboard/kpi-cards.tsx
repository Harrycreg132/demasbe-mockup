import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  Gauge,
  TrendingUp,
  FileCheck2,
  Percent,
  Wallet,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { kpis, formatMXN } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

type Kpi = {
  label: string
  value: string
  delta: string
  trend: 'up' | 'down'
  icon: LucideIcon
  accent?: boolean
}

const items: Kpi[] = [
  {
    label: 'Obras activas',
    value: String(kpis.obrasActivas),
    delta: '+1 vs. mes ant.',
    trend: 'up',
    icon: Building2,
  },
  {
    label: 'Avance físico prom.',
    value: `${kpis.avanceFisicoPromedio}%`,
    delta: '+3.2 pts',
    trend: 'up',
    icon: Gauge,
  },
  {
    label: 'Monto contratado',
    value: formatMXN(kpis.montoContratado, true),
    delta: '7 contratos',
    trend: 'up',
    icon: Wallet,
  },
  {
    label: 'Estimado / facturado',
    value: formatMXN(kpis.montoFacturado, true),
    delta: `${formatMXN(kpis.montoEstimado, true)} estimado`,
    trend: 'up',
    icon: FileCheck2,
  },
  {
    label: 'Margen estimado',
    value: `${kpis.margenEstimado}%`,
    delta: '-0.8 pts',
    trend: 'down',
    icon: Percent,
  },
  {
    label: 'Flujo del mes',
    value: formatMXN(kpis.flujoMes, true),
    delta: '+18.4%',
    trend: 'up',
    icon: TrendingUp,
    accent: true,
  },
]

export function KpiCards() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {items.map((k) => (
        <Card key={k.label} className="gap-0 py-0">
          <CardContent className="flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                {k.label}
              </span>
              <span
                className={cn(
                  'flex size-7 items-center justify-center rounded-md',
                  k.accent
                    ? 'bg-accent/15 text-accent'
                    : 'bg-secondary text-primary',
                )}
              >
                <k.icon className="size-4" />
              </span>
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight tabular-nums">
                {k.value}
              </p>
              <p
                className={cn(
                  'mt-0.5 text-xs font-medium',
                  k.trend === 'up' ? 'text-success' : 'text-destructive',
                )}
              >
                {k.delta}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
