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
  certificaciones,
  empleadoDe,
  vigenciaMeta,
  estadoVigencia,
  diasParaVencer,
  resumenCertificaciones,
  fmtFecha,
} from '@/lib/rh-nomina-data'
import { GraduationCap, BadgeCheck, AlertTriangle, CalendarClock } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function Capacitaciones() {
  const r = resumenCertificaciones()

  // Ordenar por proximidad de vencimiento
  const ordenadas = [...certificaciones].sort(
    (a, b) => diasParaVencer(a.fechaVigencia) - diasParaVencer(b.fechaVigencia),
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={GraduationCap} label="Certificaciones" valor={`${r.total}`} detalle="DC-3, WPQ, NOM-STPS" t="primary" />
        <KpiCard icon={BadgeCheck} label="Vigentes" valor={`${r.vigentes}`} detalle="Sin acción requerida" t="success" />
        <KpiCard icon={CalendarClock} label="Por vencer" valor={`${r.porVencer}`} detalle="≤ 45 días" t="warning" />
        <KpiCard icon={AlertTriangle} label="Vencidas" valor={`${r.vencidas}`} detalle="Renovación urgente" t="destructive" />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Capacitaciones y certificaciones con vigencia</CardTitle>
          <CardDescription>
            Constancias DC-3 (STPS), calificaciones de soldador (WPQ/ASME IX) y NOM-STPS. Ordenadas por proximidad de vencimiento.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Folio / Emisor</TableHead>
                  <TableHead>Emisión</TableHead>
                  <TableHead>Vigencia</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ordenadas.map((c) => {
                  const emp = empleadoDe(c.empleadoId)
                  const estado = estadoVigencia(c.fechaVigencia)
                  const meta = vigenciaMeta[estado]
                  const dias = diasParaVencer(c.fechaVigencia)
                  return (
                    <TableRow key={c.id}>
                      <TableCell>
                        <p className="text-sm font-medium">{emp?.nombre}</p>
                        <p className="text-[11px] text-muted-foreground">{emp?.numero} · {emp?.puesto}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono.accent)}>{c.tipo}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[260px]">
                        <p className="text-sm">{c.descripcion}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm tabular-nums">{c.folio}</p>
                        <p className="text-[11px] text-muted-foreground">{c.emisor}</p>
                      </TableCell>
                      <TableCell className="text-sm tabular-nums">{fmtFecha(c.fechaEmision)}</TableCell>
                      <TableCell>
                        <p className="text-sm tabular-nums">{fmtFecha(c.fechaVigencia)}</p>
                        <p className={cn(
                          'text-[11px] tabular-nums',
                          dias < 0 ? 'text-destructive' : dias <= 45 ? 'text-warning-foreground' : 'text-muted-foreground',
                        )}>
                          {dias < 0 ? `Venció hace ${Math.abs(dias)} d` : `Faltan ${dias} d`}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[meta.tono])}>{meta.label}</Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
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
  icon: typeof GraduationCap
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
