'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import {
  activos,
  estadoActivoMeta,
  valorEnLibrosContable,
  porcentajeDepreciado,
  totalCostoActivos,
  totalValorLibrosContable,
  totalDepreciacionContable,
  formatMXN,
  fmtPct,
  fmtFecha,
  type ActivoFijo,
} from '@/lib/activos-data'
import { Building2, Wrench, MapPin, Hash } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function RegistroActivos() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ResumenCard label="Costo histórico total" valor={formatMXN(totalCostoActivos(), true)} sub={`${activos.length} activos registrados`} />
        <ResumenCard label="Depreciación acumulada" valor={formatMXN(totalDepreciacionContable(), true)} sub="contable a la fecha" />
        <ResumenCard label="Valor en libros" valor={formatMXN(totalValorLibrosContable(), true)} sub="neto contable" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {activos.map((a) => (
          <ActivoCard key={a.id} activo={a} />
        ))}
      </div>
    </div>
  )
}

function ActivoCard({ activo: a }: { activo: ActivoFijo }) {
  const m = estadoActivoMeta[a.estado]
  const enLibros = valorEnLibrosContable(a)
  const pct = porcentajeDepreciado(a)

  return (
    <Card>
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          {a.estado === 'en_mantenimiento' ? <Wrench className="size-5" /> : <Building2 className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base leading-tight">{a.descripcion}</CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <Hash className="size-3" /> {a.codigo} · {a.categoria}
          </CardDescription>
        </div>
        <Badge variant="outline" className={cn('shrink-0 text-[11px]', tono[m.tono])}>
          {m.label}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {a.ubicacion} · {a.centroCosto}
          </span>
          <span>Adquisición {fmtFecha(a.fechaAdquisicion)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <DatoBox label="Costo de adquisición" valor={formatMXN(a.costoAdquisicion, true)} />
          <DatoBox label="Valor en libros" valor={formatMXN(enLibros, true)} resaltar />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Depreciado (contable)</span>
            <span className="font-semibold tabular-nums">{fmtPct(pct)}</span>
          </div>
          <Progress value={Math.min(100, pct)} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}

function DatoBox({
  label,
  valor,
  resaltar,
}: {
  label: string
  valor: string
  resaltar?: boolean
}) {
  return (
    <div className={cn('rounded-lg border bg-muted/30 p-3', resaltar && 'border-primary/20 bg-secondary')}>
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn('text-sm font-bold tabular-nums', resaltar && 'text-primary')}>{valor}</p>
    </div>
  )
}

function ResumenCard({ label, valor, sub }: { label: string; valor: string; sub: string }) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-4">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <p className="text-2xl font-bold tracking-tight tabular-nums">{valor}</p>
        <span className="text-[11px] text-muted-foreground">{sub}</span>
      </CardContent>
    </Card>
  )
}
