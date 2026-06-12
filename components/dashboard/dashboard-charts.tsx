'use client'

import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { curvaSPorObra, flujoMensual, obras, formatMXN } from '@/lib/mock-data'

const curvaConfig = {
  programado: { label: 'Programado', color: 'var(--chart-5)' },
  real: { label: 'Real', color: 'var(--chart-1)' },
  estimado: { label: 'Estimado', color: 'var(--chart-2)' },
} satisfies ChartConfig

const flujoConfig = {
  ingresos: { label: 'Ingresos', color: 'var(--chart-1)' },
  egresos: { label: 'Egresos', color: 'var(--chart-2)' },
} satisfies ChartConfig

const obrasConCurva = obras.filter((o) => curvaSPorObra[o.id])

export function CurvaSChart() {
  const [obraId, setObraId] = useState(obrasConCurva[0].id)
  const data = curvaSPorObra[obraId]

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-base">Curva S por obra</CardTitle>
          <CardDescription>
            Avance acumulado: programado vs. real vs. estimado (%)
          </CardDescription>
        </div>
        <Select value={obraId} onValueChange={setObraId}>
          <SelectTrigger className="h-8 w-[150px] text-xs" aria-label="Seleccionar obra">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {obrasConCurva.map((o) => (
              <SelectItem key={o.id} value={o.id} className="text-xs">
                {o.nombre.length > 32
                  ? o.nombre.slice(0, 32) + '…'
                  : o.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ChartContainer config={curvaConfig} className="h-[280px] w-full">
          <LineChart data={data} margin={{ left: -16, right: 8, top: 8 }}>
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
                `${value}%`,
                curvaConfig[name as keyof typeof curvaConfig]?.label,
              ]}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              dataKey="programado"
              stroke="var(--color-programado)"
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={false}
            />
            <Line
              dataKey="real"
              stroke="var(--color-real)"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
            <Line
              dataKey="estimado"
              stroke="var(--color-estimado)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function FlujoChart() {
  return (
    <Card className="h-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-base">
          Ingresos y flujo de efectivo
        </CardTitle>
        <CardDescription>Últimos 6 meses · MXN</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={flujoConfig} className="h-[280px] w-full">
          <BarChart data={flujoMensual} margin={{ left: -4, right: 8, top: 8 }}>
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
              tickFormatter={(v) => formatMXN(v, true)}
            />
            <ChartTooltip
              content={<ChartTooltipContent />}
              formatter={(value, name) => [
                formatMXN(value as number),
                flujoConfig[name as keyof typeof flujoConfig]?.label,
              ]}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="ingresos"
              fill="var(--color-ingresos)"
              radius={[3, 3, 0, 0]}
            />
            <Bar
              dataKey="egresos"
              fill="var(--color-egresos)"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
