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
  consumos,
  equipoDe,
  rendimientoReal,
  desviacionRendimiento,
  costoCombustible,
  alertasVigencia,
  vigenciaMeta,
  tipoDocumentoMeta,
  diasParaVencer,
  formatMXN,
  fmt2,
  fmtPct,
  fmtFecha,
  type ConsumoCombustible,
} from '@/lib/maquinaria-data'
import { Fuel, TrendingDown, TrendingUp, AlertTriangle, ShieldAlert } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
}

export function CombustibleRendimiento() {
  const totalLitros = consumos.reduce((s, c) => s + c.litros, 0)
  const totalCosto = consumos.reduce((s, c) => s + costoCombustible(c), 0)
  const alertas = alertasVigencia()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard icon={Fuel} label="Diésel consumido" valor={`${fmt2(totalLitros)} L`} detalle="Mayo 2026" t="accent" />
        <KpiCard icon={Fuel} label="Costo de combustible" valor={formatMXN(totalCosto, true)} detalle="Mayo 2026" t="destructive" />
        <KpiCard icon={ShieldAlert} label="Alertas de vigencia" valor={`${alertas.length}`} detalle="Pólizas / verificaciones" t="warning" />
      </div>

      {alertas.length > 0 && (
        <Card className="border-warning/40">
          <CardHeader className="flex-row items-center gap-2 space-y-0">
            <AlertTriangle className="size-5 text-warning-foreground" />
            <div>
              <CardTitle className="text-base">Pólizas y verificaciones por vencer / vencidas</CardTitle>
              <CardDescription>
                Documentos que requieren renovación antes de seguir operando.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {alertas.map(({ doc, estado }) => {
              const equipo = equipoDe(doc.equipoId)
              const dias = diasParaVencer(doc.vencimiento)
              const meta = vigenciaMeta[estado]
              return (
                <div
                  key={doc.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      {tipoDocumentoMeta[doc.tipo]} · {equipo?.codigo}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {doc.folio} · {doc.emisor} · {equipo?.nombre}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-semibold tabular-nums">
                        {fmtFecha(doc.vencimiento)}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {dias < 0 ? `Vencido hace ${Math.abs(dias)} d` : `En ${dias} d`}
                      </p>
                    </div>
                    <Badge variant="outline" className={cn('text-[11px]', tono[meta.tono])}>
                      {meta.label}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Control de combustible y rendimiento</CardTitle>
          <CardDescription>
            Consumo real vs. rendimiento esperado por equipo (litros por hora).
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipo</TableHead>
                  <TableHead className="text-right">Litros</TableHead>
                  <TableHead className="text-right">Horas op.</TableHead>
                  <TableHead className="text-right">Real (L/h)</TableHead>
                  <TableHead className="text-right">Esperado (L/h)</TableHead>
                  <TableHead className="text-right">Desviación</TableHead>
                  <TableHead className="text-right">Costo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {consumos.map((c) => (
                  <ConsumoRow key={c.id} consumo={c} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ConsumoRow({ consumo: c }: { consumo: ConsumoCombustible }) {
  const equipo = equipoDe(c.equipoId)
  const real = rendimientoReal(c)
  const desv = desviacionRendimiento(c)
  // Más consumo del esperado = desviación positiva = malo
  const malo = desv > 8
  const bueno = desv < -3
  const DesvIcon = desv > 0 ? TrendingUp : TrendingDown
  const desvColor = malo ? 'text-destructive' : bueno ? 'text-success' : 'text-muted-foreground'

  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-medium">{equipo?.nombre}</p>
        <p className="text-[11px] text-muted-foreground">
          {equipo?.codigo} · {c.periodo}
        </p>
      </TableCell>
      <TableCell className="text-right text-sm tabular-nums">{fmt2(c.litros)}</TableCell>
      <TableCell className="text-right text-sm tabular-nums">{fmt2(c.horasOperadas)}</TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">{fmt2(real)}</TableCell>
      <TableCell className="text-right text-sm tabular-nums text-muted-foreground">
        {fmt2(c.rendimientoEsperado)}
      </TableCell>
      <TableCell className="text-right">
        <span className={cn('inline-flex items-center justify-end gap-0.5 text-sm font-semibold tabular-nums', desvColor)}>
          <DesvIcon className="size-3" />
          {fmtPct(Math.abs(desv))}
        </span>
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(costoCombustible(c), true)}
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
  icon: typeof Fuel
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
