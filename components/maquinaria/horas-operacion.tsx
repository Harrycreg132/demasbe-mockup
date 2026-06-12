'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'
import {
  registrosHoras,
  equipoDe,
  utilizacion,
  fmt2,
  fmtPct,
  type RegistroHoras,
} from '@/lib/maquinaria-data'
import { Clock, TrendingUp } from 'lucide-react'

export function HorasOperacion() {
  const totalTrab = registrosHoras.reduce((s, r) => s + r.horasTrabajadas, 0)
  const totalParo = registrosHoras.reduce((s, r) => s + r.horasParada, 0)
  const utilGlobal = (totalTrab / (totalTrab + totalParo)) * 100

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard icon={Clock} label="Horas trabajadas" valor={`${fmt2(totalTrab)} h`} detalle="Semana 23" t="success" />
        <KpiCard icon={Clock} label="Horas en paro" valor={`${fmt2(totalParo)} h`} detalle="Semana 23" t="warning" />
        <KpiCard icon={TrendingUp} label="Utilización global" valor={fmtPct(utilGlobal)} detalle="Trabajadas / total" t="accent" />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Horas trabajadas vs. paradas</CardTitle>
          <CardDescription>
            Disponibilidad por equipo y desglose de causas de paro en la semana.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {registrosHoras.map((r) => (
            <FilaHoras key={r.id} registro={r} />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function FilaHoras({ registro: r }: { registro: RegistroHoras }) {
  const equipo = equipoDe(r.equipoId)
  const util = utilizacion(r)
  const total = r.horasTrabajadas + r.horasParada
  const pctTrab = (r.horasTrabajadas / total) * 100

  const utilColor =
    util >= 75 ? 'text-success' : util >= 45 ? 'text-warning-foreground' : 'text-destructive'

  const causas = [
    { label: 'Mantenimiento', h: r.paroMantenimiento, cls: 'bg-accent' },
    { label: 'Clima', h: r.paroClima, cls: 'bg-primary/60' },
    { label: 'Falla', h: r.paroFalla, cls: 'bg-destructive' },
    { label: 'Sin operador', h: r.paroSinOperador, cls: 'bg-muted-foreground/50' },
  ].filter((c) => c.h > 0)

  return (
    <div className="flex flex-col gap-2 border-b border-border/60 pb-4 last:border-0 last:pb-0">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{equipo?.nombre}</p>
          <p className="text-[11px] text-muted-foreground">{equipo?.codigo}</p>
        </div>
        <div className="text-right">
          <p className={cn('text-sm font-bold tabular-nums', utilColor)}>
            {fmtPct(util)}
          </p>
          <p className="text-[11px] text-muted-foreground">utilización</p>
        </div>
      </div>

      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-success" style={{ width: `${pctTrab}%` }} />
        <div className="h-full bg-warning" style={{ width: `${100 - pctTrab}%` }} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-success" />
          Trabajadas: <span className="font-medium text-foreground">{fmt2(r.horasTrabajadas)} h</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-warning" />
          Paro: <span className="font-medium text-foreground">{fmt2(r.horasParada)} h</span>
        </span>
        {causas.map((c) => (
          <span key={c.label} className="flex items-center gap-1.5">
            <span className={cn('size-2 rounded-full', c.cls)} />
            {c.label}: <span className="font-medium text-foreground">{fmt2(c.h)} h</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function KpiCard({
  icon: Icon,
  label,
  valor,
  detalle,
  t,
}: {
  icon: typeof Clock
  label: string
  valor: string
  detalle: string
  t: string
}) {
  const tono: Record<string, string> = {
    success: 'border-success/20 bg-success/10 text-success',
    warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
    accent: 'border-accent/20 bg-accent/10 text-accent',
  }
  return (
    <Card>
      <CardContent className="flex items-start gap-4 p-4">
        <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{detalle}</p>
        </div>
      </CardContent>
    </Card>
  )
}
