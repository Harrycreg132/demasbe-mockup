'use client'

import {
  Area,
  AreaChart,
  Bar,
  ComposedChart,
  CartesianGrid,
  Line,
  XAxis,
  YAxis,
} from 'recharts'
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
import { curvaS, fmtPct } from '@/lib/planeacion-data'
import { cn } from '@/lib/utils'

const curvaConfig = {
  programado: { label: 'Avance programado', color: 'var(--chart-5)' },
  real: { label: 'Avance real', color: 'var(--chart-1)' },
  avanceMensual: { label: 'Avance mensual', color: 'var(--chart-2)' },
} satisfies ChartConfig

// Último punto con dato real
const ultimoReal = [...curvaS].reverse().find((p) => p.real != null)
const desviacion = ultimoReal
  ? (ultimoReal.real as number) - ultimoReal.programado
  : 0

export function CurvaSPrograma() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Avance programado a la fecha
            </span>
            <p className="text-2xl font-bold tracking-tight tabular-nums">
              {fmtPct(ultimoReal?.programado ?? 0)}
            </p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Avance real a la fecha
            </span>
            <p className="text-2xl font-bold tracking-tight tabular-nums">
              {fmtPct((ultimoReal?.real as number) ?? 0)}
            </p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Desviación
            </span>
            <p
              className={cn(
                'text-2xl font-bold tracking-tight tabular-nums',
                desviacion < 0 ? 'text-destructive' : 'text-success',
              )}
            >
              {desviacion >= 0 ? '+' : ''}
              {fmtPct(desviacion)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">Curva S programada</CardTitle>
          <CardDescription>
            Avance acumulado programado vs. real (%) a lo largo del programa de
            obra.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={curvaConfig} className="h-[320px] w-full">
            <AreaChart data={curvaS} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="fillProg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-programado)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--color-programado)" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="fillReal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-real)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-real)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="mes"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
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
                  curvaConfig[name as keyof typeof curvaConfig]?.label,
                ]}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                dataKey="programado"
                type="monotone"
                stroke="var(--color-programado)"
                strokeWidth={2}
                strokeDasharray="5 4"
                fill="url(#fillProg)"
              />
              <Area
                dataKey="real"
                type="monotone"
                stroke="var(--color-real)"
                strokeWidth={2.5}
                fill="url(#fillReal)"
                connectNulls
                dot={{ r: 3 }}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">
            Avance programado por mes
          </CardTitle>
          <CardDescription>
            Distribución del avance previsto en cada periodo (no acumulado).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={curvaConfig} className="h-[200px] w-full">
            <ComposedChart data={curvaS} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="mes"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={4}
                fontSize={12}
                tickFormatter={(v) => `${v}%`}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name) => [
                  `${value}%`,
                  curvaConfig[name as keyof typeof curvaConfig]?.label ?? name,
                ]}
              />
              <Bar
                dataKey="avanceMensual"
                fill="var(--color-avanceMensual)"
                radius={[3, 3, 0, 0]}
              />
              <Line
                dataKey="programado"
                type="monotone"
                stroke="var(--color-programado)"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
