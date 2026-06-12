'use client'

import Link from 'next/link'
import { Area, AreaChart } from 'recharts'
import { MapPin, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ChartContainer, type ChartConfig } from '@/components/ui/chart'
import {
  formatMXN,
  desviacion,
  curvaSPorObra,
  type Obra,
} from '@/lib/proyectos-data'
import { cn } from '@/lib/utils'
import { estatusStyles, desvStyles, tipoStyles } from './estilos'

const miniConfig = {
  real: { label: 'Real', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function ObraCard({ obra }: { obra: Obra }) {
  const d = desviacion(obra)
  const curva = curvaSPorObra[obra.id] ?? []

  return (
    <Card className="flex flex-col gap-0 overflow-hidden py-0">
      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="outline" className={cn('text-[11px]', tipoStyles[obra.tipo])}>
              {obra.tipo}
            </Badge>
            <Badge variant="outline" className={cn('text-[11px]', estatusStyles[obra.estatus])}>
              {obra.estatus}
            </Badge>
          </div>
          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
            {obra.clave}
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="text-pretty text-sm font-semibold leading-snug">
            {obra.nombre}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {obra.cliente}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" /> {obra.ubicacion}
          </p>
        </div>

        {/* KPIs avance */}
        <div className="flex flex-col gap-2">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Avance físico</span>
              <span className="font-medium tabular-nums">{obra.avanceFisico}%</span>
            </div>
            <Progress value={obra.avanceFisico} className="h-1.5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Avance financiero</span>
              <span className="font-medium tabular-nums">{obra.avanceFinanciero}%</span>
            </div>
            <Progress value={obra.avanceFinanciero} className="h-1.5" />
          </div>
        </div>

        {/* Monto + semáforo + mini curva */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground">Monto contratado</p>
            <p className="text-sm font-bold tabular-nums">
              {formatMXN(obra.presupuesto, true)}
            </p>
            <Badge
              variant="outline"
              className={cn('mt-1 text-[11px] tabular-nums', desvStyles[d.estado])}
            >
              Desv. {d.valor > 0 ? '+' : ''}
              {d.valor} pts
            </Badge>
          </div>
          {curva.length > 0 && (
            <ChartContainer config={miniConfig} className="h-12 w-24">
              <AreaChart data={curva} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
                <defs>
                  <linearGradient id={`mini-${obra.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-real)" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="var(--color-real)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <Area
                  dataKey="real"
                  type="monotone"
                  stroke="var(--color-real)"
                  strokeWidth={1.5}
                  fill={`url(#mini-${obra.id})`}
                  dot={false}
                />
              </AreaChart>
            </ChartContainer>
          )}
        </div>
      </CardContent>
      <CardFooter className="border-t p-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full gap-1 text-primary"
          render={<Link href={`/proyectos/${obra.id}`} />}
        >
          Ver obra <ArrowUpRight className="size-3.5" />
        </Button>
      </CardFooter>
    </Card>
  )
}
