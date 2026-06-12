'use client'

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ComposedChart,
  XAxis,
  YAxis,
} from 'recharts'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  curvaSReal,
  totales,
  desviacionCosto,
  fmtPct,
  formatMXN,
} from '@/lib/control-obra-data'
import { cn } from '@/lib/utils'

const fisicaConfig = {
  programado: { label: 'Físico programado', color: 'var(--chart-5)' },
  real: { label: 'Físico real', color: 'var(--chart-1)' },
} satisfies ChartConfig

const finConfig = {
  costoPresup: { label: 'Costo presupuestado', color: 'var(--chart-5)' },
  costoReal: { label: 'Costo real', color: 'var(--chart-2)' },
} satisfies ChartConfig

const ultimoReal = [...curvaSReal].reverse().find((p) => p.real != null)
const desvFisica = ultimoReal
  ? (ultimoReal.real as number) - ultimoReal.programado
  : 0

export function Desviacion() {
  const t = totales()
  const dc = desviacionCosto()
  const sobrecosto = dc.abs > 0

  return (
    <div className="flex flex-col gap-4">
      {/* KPIs de desviación de costo */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Costo presupuestado (ejecutado)"
          value={formatMXN(t.costoPresupEjec, false)}
        />
        <KpiCard label="Costo real incurrido" value={formatMXN(t.costoReal, false)} />
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Desviación de costo
            </span>
            <div className="flex items-center gap-2">
              <p
                className={cn(
                  'text-2xl font-bold tracking-tight tabular-nums',
                  sobrecosto ? 'text-destructive' : 'text-success',
                )}
              >
                {sobrecosto ? '+' : '−'}
                {formatMXN(Math.abs(dc.abs), false)}
              </p>
              {sobrecosto ? (
                <ArrowUpRight className="size-5 text-destructive" />
              ) : (
                <ArrowDownRight className="size-5 text-success" />
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Desviación (%)
            </span>
            <p
              className={cn(
                'text-2xl font-bold tracking-tight tabular-nums',
                sobrecosto ? 'text-destructive' : 'text-success',
              )}
            >
              {sobrecosto ? '+' : '−'}
              {fmtPct(Math.abs(dc.pct))}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Curva S física */}
      <Card>
        <CardHeader className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">Curva S real · avance físico</CardTitle>
            <span
              className={cn(
                'text-sm font-medium tabular-nums',
                desvFisica < 0 ? 'text-destructive' : 'text-success',
              )}
            >
              {desvFisica >= 0 ? '+' : ''}
              {fmtPct(desvFisica)} vs. programa
            </span>
          </div>
          <CardDescription>
            Avance físico acumulado programado vs. ejecutado real (%).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={fisicaConfig} className="h-[300px] w-full">
            <AreaChart data={curvaSReal} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="fillFisProg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-programado)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--color-programado)" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="fillFisReal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-real)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-real)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={4}
                fontSize={12}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name) => [
                  value == null ? '—' : `${value}%`,
                  fisicaConfig[name as keyof typeof fisicaConfig]?.label,
                ]}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                dataKey="programado"
                type="monotone"
                stroke="var(--color-programado)"
                strokeWidth={2}
                strokeDasharray="5 4"
                fill="url(#fillFisProg)"
              />
              <Area
                dataKey="real"
                type="monotone"
                stroke="var(--color-real)"
                strokeWidth={2.5}
                fill="url(#fillFisReal)"
                connectNulls
                dot={{ r: 3 }}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Curva S financiera */}
      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">
            Curva S real · costo acumulado
          </CardTitle>
          <CardDescription>
            Costo presupuestado vs. costo real incurrido (millones MXN
            acumulados).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={finConfig} className="h-[280px] w-full">
            <ComposedChart data={curvaSReal} margin={{ left: -8, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={4}
                fontSize={12}
                tickFormatter={(v) => `$${v}M`}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name) => [
                  value == null ? '—' : `$${value} M`,
                  finConfig[name as keyof typeof finConfig]?.label,
                ]}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                dataKey="costoPresup"
                type="monotone"
                stroke="var(--color-costoPresup)"
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
              />
              <Line
                dataKey="costoReal"
                type="monotone"
                stroke="var(--color-costoReal)"
                strokeWidth={2.5}
                connectNulls
                dot={{ r: 3 }}
              />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-4">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <p className="text-2xl font-bold tracking-tight tabular-nums">{value}</p>
      </CardContent>
    </Card>
  )
}
