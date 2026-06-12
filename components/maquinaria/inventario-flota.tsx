'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  equipos,
  estadoEquipoMeta,
  tenenciaMeta,
  proyectoMaqDe,
  resumenFlota,
  formatMXN,
  fmt2,
  type Equipo,
} from '@/lib/maquinaria-data'
import {
  Truck,
  MapPin,
  User,
  Gauge,
  Boxes,
  Activity,
  Wrench,
} from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function InventarioFlota() {
  const r = resumenFlota()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Boxes} label="Equipos en flota" valor={`${r.total}`} detalle={`${r.propias} propias · ${r.rentadas} rentadas`} t="primary" />
        <KpiCard icon={Activity} label="Operando" valor={`${r.operando}`} detalle={`de ${r.total} equipos`} t="success" />
        <KpiCard icon={Gauge} label="Costo horario flota" valor={formatMXN(r.costoHorarioFlota, true)} detalle="Suma de tarifas/h" t="accent" />
        <KpiCard icon={Wrench} label="Rentadas" valor={`${r.rentadas}`} detalle="Bajo contrato externo" t="warning" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {equipos.map((e) => (
          <EquipoCard key={e.id} equipo={e} />
        ))}
      </div>
    </div>
  )
}

function EquipoCard({ equipo: e }: { equipo: Equipo }) {
  const est = estadoEquipoMeta[e.estado]
  const ten = tenenciaMeta[e.tenencia]
  const proyecto = proyectoMaqDe(e.proyectoId)

  return (
    <Card>
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <Truck className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base leading-tight">{e.nombre}</CardTitle>
          <p className="text-xs text-muted-foreground">
            {e.codigo} · {e.marca} {e.modelo} · {e.anio}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Badge variant="outline" className={cn(tono[ten.tono])}>
            {ten.label}
          </Badge>
          <Badge variant="outline" className={cn('text-[11px]', tono[est.tono])}>
            {est.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-xs text-muted-foreground">{e.categoria}</p>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border bg-muted/30 p-3">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Costo horario
            </p>
            <p className="text-base font-bold tabular-nums">
              {formatMXN(e.costoHorario, true)}
              <span className="text-xs font-normal text-muted-foreground">/h</span>
            </p>
          </div>
          <div className="rounded-lg border bg-muted/30 p-3">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Horómetro
            </p>
            <p className="text-base font-bold tabular-nums">
              {fmt2(e.horometro)}
              <span className="text-xs font-normal text-muted-foreground"> h</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          {proyecto ? (
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {proyecto.codigo} · {e.frente}
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" /> Sin asignación · en patio
            </span>
          )}
          {e.operador && (
            <span className="flex items-center gap-1.5">
              <User className="size-3.5" /> {e.operador}
            </span>
          )}
          {e.arrendadora && (
            <span className="flex items-center gap-1.5">
              <Wrench className="size-3.5" /> {e.arrendadora}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function KpiCard({
  icon: Icon,
  label,
  valor,
  detalle,
  t,
}: {
  icon: typeof Boxes
  label: string
  valor: string
  detalle: string
  t: string
}) {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-4">
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{detalle}</p>
        </div>
      </CardContent>
    </Card>
  )
}
