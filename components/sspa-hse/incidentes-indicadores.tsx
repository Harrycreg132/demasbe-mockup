'use client'

import { Bar, BarChart, CartesianGrid, Line, ComposedChart, XAxis, YAxis, ReferenceLine } from 'recharts'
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { cn } from '@/lib/utils'
import {
  incidentes,
  claseIncidenteMeta,
  severidadMeta,
  calcularIndicadores,
  tendenciaTRIR,
  proyectoHSEDe,
  fmt2,
  fmtFecha,
} from '@/lib/sspa-hse-data'
import { ShieldAlert, Activity, CalendarClock, TrendingDown, Clock } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

const estadoInvMeta: Record<string, { label: string; tono: string }> = {
  abierta: { label: 'Abierta', tono: 'warning' },
  en_proceso: { label: 'En proceso', tono: 'accent' },
  cerrada: { label: 'Cerrada', tono: 'success' },
}

const trirConfig = {
  trir: { label: 'TRIR', color: 'var(--chart-2)' },
  registrables: { label: 'Registrables', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function IncidentesIndicadores() {
  const ind = calcularIndicadores()

  return (
    <div className="flex flex-col gap-4">
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Activity} label="TRIR (12 meses)" valor={fmt2(ind.trir)} detalle="Base 200,000 h-h" t="primary" />
        <KpiCard icon={TrendingDown} label="LTIFR" valor={fmt2(ind.ltifr)} detalle={`${ind.ltis} LTI · ${ind.diasPerdidos} días perdidos`} t="warning" />
        <KpiCard icon={Clock} label="Horas sin accidente" valor={ind.horasSinAccidente.toLocaleString('es-MX')} detalle="Acumulado del proyecto" t="success" />
        <KpiCard icon={ShieldAlert} label="Casi-accidentes" valor={`${ind.casiAccidentes}`} detalle="Reportados (leading)" t="accent" />
      </div>

      {/* Tendencia TRIR */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Tendencia TRIR · 12 meses móviles</CardTitle>
          <CardDescription>
            Total Recordable Incident Rate y número de incidentes registrables por mes. Meta corporativa: TRIR ≤ 1.5.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={trirConfig} className="h-[280px] w-full">
            <ComposedChart data={tendenciaTRIR} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} tickMargin={4} fontSize={12} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ReferenceLine y={1.5} stroke="var(--destructive)" strokeDasharray="4 4" strokeWidth={1.5} />
              <Bar dataKey="registrables" fill="var(--color-registrables)" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Line dataKey="trir" type="monotone" stroke="var(--color-trir)" strokeWidth={2.5} dot={{ r: 3 }} />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Registro de incidentes */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Registro de incidentes y casi-accidentes</CardTitle>
          <CardDescription>
            Clasificación, severidad, investigación de causa raíz y acción correctiva.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Folio / fecha</TableHead>
                  <TableHead>Clase</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Obra / frente</TableHead>
                  <TableHead className="text-right">Días perd.</TableHead>
                  <TableHead>Severidad</TableHead>
                  <TableHead>Investigación</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incidentes.map((i) => {
                  const cm = claseIncidenteMeta[i.clase]
                  const sm = severidadMeta[i.severidad]
                  const im = estadoInvMeta[i.estadoInvestigacion]
                  return (
                    <TableRow key={i.id}>
                      <TableCell>
                        <p className="text-sm font-medium tabular-nums">{i.folio}</p>
                        <p className="text-[11px] text-muted-foreground tabular-nums">{fmtFecha(i.fecha)}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[cm.tono])}>{cm.label}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[260px]">
                        <p className="text-sm">{i.descripcion}</p>
                        {i.causaRaiz && (
                          <p className="text-[11px] text-muted-foreground">Causa raíz: {i.causaRaiz}</p>
                        )}
                        {i.accionCorrectiva && (
                          <p className="text-[11px] text-muted-foreground">Acción: {i.accionCorrectiva}</p>
                        )}
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">{proyectoHSEDe(i.proyectoId)?.codigo}</p>
                        <p className="text-[11px] text-muted-foreground">{i.frente}</p>
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {i.diasPerdidos > 0 ? i.diasPerdidos : '—'}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[sm.tono])}>{sm.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[im.tono])}>{im.label}</Badge>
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
  icon: typeof ShieldAlert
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
