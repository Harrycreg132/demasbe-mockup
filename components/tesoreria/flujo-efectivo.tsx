'use client'

import { useState } from 'react'
import {
  Bar,
  ComposedChart,
  CartesianGrid,
  Line,
  XAxis,
  YAxis,
  ReferenceLine,
} from 'recharts'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { cn } from '@/lib/utils'
import {
  flujoConsolidado,
  flujosPorObra,
  obrasTeso,
  flujoDeObra,
  obraTesoDe,
  formatMXN,
} from '@/lib/tesoreria-data'

const flujoConfig = {
  ingresos: { label: 'Ingresos', color: 'var(--chart-3)' },
  egresos: { label: 'Egresos', color: 'var(--chart-2)' },
  saldoAcumulado: { label: 'Saldo acumulado', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function FlujoEfectivo() {
  const [vista, setVista] = useState<string>('consolidado')

  const obraSel = vista !== 'consolidado' ? flujoDeObra(vista) : null
  const data = obraSel ? obraSel.series : flujoConsolidado

  const ingresos = obraSel
    ? obraSel.ingresosPeriodo
    : flujoConsolidado.reduce((s, f) => s + f.ingresos, 0)
  const egresos = obraSel
    ? obraSel.egresosPeriodo
    : flujoConsolidado.reduce((s, f) => s + f.egresos, 0)
  const neto = ingresos - egresos

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1">
        <FiltroBtn activo={vista === 'consolidado'} onClick={() => setVista('consolidado')} label="Consolidado" />
        {obrasTeso.map((o) => (
          <FiltroBtn
            key={o.id}
            activo={vista === o.id}
            onClick={() => setVista(o.id)}
            label={o.codigo}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ResumenCard label="Ingresos del periodo" valor={formatMXN(ingresos, true)} tono="text-success" />
        <ResumenCard label="Egresos del periodo" valor={formatMXN(egresos, true)} tono="text-accent" />
        <ResumenCard
          label="Flujo neto"
          valor={`${neto >= 0 ? '+' : ''}${formatMXN(neto, true)}`}
          tono={neto >= 0 ? 'text-success' : 'text-destructive'}
        />
      </div>

      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">
            Flujo de efectivo ·{' '}
            {obraSel ? obraTesoDe(vista)?.nombre : 'Consolidado (todas las obras)'}
          </CardTitle>
          <CardDescription>
            Ingresos y egresos semanales con saldo acumulado proyectado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={flujoConfig} className="h-[320px] w-full">
            <ComposedChart data={data} margin={{ left: 4, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="semana" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={4}
                fontSize={12}
                width={64}
                tickFormatter={(v) => formatMXN(v, true)}
              />
              <ReferenceLine y={0} stroke="var(--border)" />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name) => [
                  formatMXN(Number(value), true),
                  flujoConfig[name as keyof typeof flujoConfig]?.label ?? name,
                ]}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="ingresos" fill="var(--color-ingresos)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="egresos" fill="var(--color-egresos)" radius={[3, 3, 0, 0]} />
              <Line
                dataKey="saldoAcumulado"
                type="monotone"
                stroke="var(--color-saldoAcumulado)"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            </ComposedChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Resumen por obra</CardTitle>
          <CardDescription>Saldo proyectado al cierre del periodo.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {flujosPorObra.map((f) => {
            const obra = obraTesoDe(f.obraId)
            const positivo = f.saldoProyectado >= 0
            return (
              <button
                key={f.obraId}
                type="button"
                onClick={() => setVista(f.obraId)}
                className="rounded-lg border p-3 text-left transition-colors hover:bg-muted/40"
              >
                <p className="text-sm font-semibold">{obra?.codigo}</p>
                <p className="truncate text-[11px] text-muted-foreground">{obra?.nombre}</p>
                <p
                  className={cn(
                    'mt-2 text-base font-bold tabular-nums',
                    positivo ? 'text-success' : 'text-destructive',
                  )}
                >
                  {positivo ? '+' : ''}
                  {formatMXN(f.saldoProyectado, true)}
                </p>
              </button>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}

function ResumenCard({ label, valor, tono }: { label: string; valor: string; tono: string }) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-4">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <p className={cn('text-2xl font-bold tracking-tight tabular-nums', tono)}>{valor}</p>
      </CardContent>
    </Card>
  )
}

function FiltroBtn({
  activo,
  onClick,
  label,
}: {
  activo: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
        activo ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground',
      )}
    >
      {label}
    </button>
  )
}
