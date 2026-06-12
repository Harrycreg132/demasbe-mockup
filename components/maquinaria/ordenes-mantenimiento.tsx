'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import {
  ordenesMtto,
  equipoDe,
  tipoMttoMeta,
  estadoMttoMeta,
  formatMXN,
  fmt2,
  fmtFecha,
  type OrdenMtto,
} from '@/lib/maquinaria-data'
import { Wrench, FolderClock, CircleDollarSign } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function OrdenesMantenimiento() {
  const abiertas = ordenesMtto.filter(
    (o) => o.estado === 'abierta' || o.estado === 'en_proceso',
  ).length
  const programadas = ordenesMtto.filter((o) => o.estado === 'programada').length
  const costoTotal = ordenesMtto.reduce((s, o) => s + o.costo, 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard icon={Wrench} label="Órdenes activas" valor={`${abiertas}`} detalle="Abiertas / en proceso" t="warning" />
        <KpiCard icon={FolderClock} label="Programadas" valor={`${programadas}`} detalle="Mantenimiento preventivo" t="accent" />
        <KpiCard icon={CircleDollarSign} label="Costo acumulado" valor={formatMXN(costoTotal, true)} detalle="Periodo en curso" t="destructive" />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Órdenes de mantenimiento e historial</CardTitle>
          <CardDescription>
            Mantenimiento preventivo y correctivo por equipo, con horómetro de
            servicio y costo.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Folio / Equipo</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Apertura</TableHead>
                  <TableHead>Cierre</TableHead>
                  <TableHead className="text-right">Horómetro</TableHead>
                  <TableHead className="text-right">Costo</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ordenesMtto.map((o) => (
                  <OrdenRow key={o.id} orden={o} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function OrdenRow({ orden: o }: { orden: OrdenMtto }) {
  const equipo = equipoDe(o.equipoId)
  const tipo = tipoMttoMeta[o.tipo]
  const estado = estadoMttoMeta[o.estado]

  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-medium">{o.folio}</p>
        <p className="text-[11px] text-muted-foreground">
          {equipo?.codigo} · {equipo?.nombre}
        </p>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[tipo.tono])}>
          {tipo.label}
        </Badge>
      </TableCell>
      <TableCell className="max-w-[260px]">
        <p className="text-sm">{o.descripcion}</p>
        <p className="text-[11px] text-muted-foreground">{o.responsable}</p>
      </TableCell>
      <TableCell className="text-sm tabular-nums">{fmtFecha(o.fechaApertura)}</TableCell>
      <TableCell className="text-sm tabular-nums">
        {o.fechaCierre ? (
          fmtFecha(o.fechaCierre)
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell className="text-right text-sm tabular-nums">
        {fmt2(o.horometroServicio)} h
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(o.costo, true)}
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[estado.tono])}>
          {estado.label}
        </Badge>
      </TableCell>
    </TableRow>
  )
}

function KpiCard({
  icon: Icon,
  label,
  valor,
  detalle,
  t,
}: {
  icon: typeof Wrench
  label: string
  valor: string
  detalle: string
  t: string
}) {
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
