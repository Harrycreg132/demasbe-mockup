'use client'

import { useMemo, useState } from 'react'
import { ChevronRight, Layers, Flag, CircleDot } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  actividades,
  actividadPorId,
  duracionProyectoDias,
  offsetDias,
  fmtFecha,
  fmtPct,
  formatMXN,
  totalImporteProyecto,
  avancePonderado,
  type Actividad,
} from '@/lib/planeacion-data'
import { cn } from '@/lib/utils'

// Ancho por día en px para la escala del Gantt
const PX_DIA = 3.0

export function WbsGantt() {
  const [colapsadas, setColapsadas] = useState<Set<string>>(new Set())
  const [seleccion, setSeleccion] = useState<string | null>(null)

  // visibilidad según colapso de padres (por prefijo WBS)
  const visibles = useMemo(() => {
    return actividades.filter((a) => {
      const padresColapsados = Array.from(colapsadas).some(
        (wbs) => a.wbs !== wbs && a.wbs.startsWith(wbs + '.'),
      )
      return !padresColapsados
    })
  }, [colapsadas])

  function toggle(wbs: string) {
    setColapsadas((prev) => {
      const next = new Set(prev)
      if (next.has(wbs)) next.delete(wbs)
      else next.add(wbs)
      return next
    })
  }

  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  const totalWidth = duracionProyectoDias * PX_DIA

  return (
    <div className="flex flex-col gap-4">
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Importe del programa" valor={formatMXN(totalImporteProyecto(), false)} />
        <KpiCard label="Avance ponderado" valor={fmtPct(avancePonderado())} />
        <KpiCard
          label="Actividades en ruta crítica"
          valor={`${actividades.filter((a) => a.critica && a.tipo === 'concepto').length}`}
          tono="critica"
        />
        <KpiCard
          label="Duración total"
          valor={`${duracionProyectoDias} días`}
        />
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
          <div className="space-y-1">
            <CardTitle className="text-base">
              Estructura WBS/EDT y diagrama de Gantt
            </CardTitle>
            <CardDescription>
              Etapas → frentes → conceptos, con dependencias y ruta crítica
              resaltada.
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-3 pt-1">
            <Leyenda color="bg-accent" label="Ruta crítica" />
            <Leyenda color="bg-chart-1" label="Holgura" />
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <div className="min-w-[920px]">
              {/* Encabezado: columnas + escala de meses */}
              <div className="flex border-y bg-muted/40 text-xs font-medium text-muted-foreground">
                <div className="flex w-[420px] shrink-0 items-center">
                  <span className="w-[70px] shrink-0 pl-6">EDT</span>
                  <span className="flex-1">Actividad</span>
                  <span className="w-[64px] shrink-0 text-right">Días</span>
                  <span className="w-[56px] shrink-0 pr-3 text-right">%</span>
                </div>
                <div className="relative flex-1" style={{ minWidth: totalWidth }}>
                  <div className="flex h-full">
                    {meses.map((m) => (
                      <div
                        key={m}
                        className="flex-1 border-l py-2 pl-2 first:border-l-0"
                      >
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Filas */}
              {visibles.map((a) => {
                const tieneHijos = actividades.some(
                  (x) => x.wbs !== a.wbs && x.wbs.startsWith(a.wbs + '.'),
                )
                const isColapsada = colapsadas.has(a.wbs)
                const left = offsetDias(a.inicio) * PX_DIA
                const width = Math.max(a.duracion * PX_DIA, 6)
                const sel = seleccion === a.id

                return (
                  <div
                    key={a.id}
                    className={cn(
                      'flex items-stretch border-b transition-colors hover:bg-muted/40',
                      sel && 'bg-accent/5',
                    )}
                  >
                    {/* columna izquierda: árbol */}
                    <div className="flex w-[420px] shrink-0 items-center py-1.5">
                      <span className="w-[70px] shrink-0 pl-6 font-mono text-xs text-muted-foreground">
                        {a.wbs}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (tieneHijos) toggle(a.wbs)
                          setSeleccion(a.id)
                        }}
                        className="flex flex-1 items-center gap-1.5 pr-2 text-left"
                        style={{ paddingLeft: a.nivel * 14 }}
                      >
                        {tieneHijos ? (
                          <ChevronRight
                            className={cn(
                              'size-3.5 shrink-0 text-muted-foreground transition-transform',
                              !isColapsada && 'rotate-90',
                            )}
                          />
                        ) : (
                          <CircleDot className="size-3 shrink-0 text-muted-foreground/40" />
                        )}
                        <NodoIcono a={a} />
                        <span
                          className={cn(
                            'truncate text-sm',
                            a.tipo === 'etapa' && 'font-semibold',
                            a.tipo === 'frente' && 'font-medium',
                            a.tipo === 'concepto' && 'text-muted-foreground',
                          )}
                        >
                          {a.nombre}
                        </span>
                        {a.critica && a.tipo === 'concepto' && (
                          <Flag className="size-3 shrink-0 text-accent" />
                        )}
                      </button>
                      <span className="w-[64px] shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                        {a.duracion}
                      </span>
                      <span className="w-[56px] shrink-0 pr-3 text-right text-xs tabular-nums">
                        {a.avance}%
                      </span>
                    </div>

                    {/* área del Gantt */}
                    <div
                      className="relative flex-1 py-1.5"
                      style={{ minWidth: totalWidth }}
                    >
                      {/* rejilla de meses */}
                      <div className="absolute inset-0 flex">
                        {meses.map((m) => (
                          <div
                            key={m}
                            className="flex-1 border-l border-border/40 first:border-l-0"
                          />
                        ))}
                      </div>

                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <div
                              className="absolute top-1/2 h-4 -translate-y-1/2 cursor-pointer rounded-sm"
                              style={{ left, width }}
                              onClick={() => setSeleccion(a.id)}
                            />
                          }
                        >
                          <div
                            className={cn(
                              'relative h-full overflow-hidden rounded-sm',
                              a.tipo === 'etapa'
                                ? a.critica
                                  ? 'bg-accent/30 ring-1 ring-accent'
                                  : 'bg-chart-1/30 ring-1 ring-chart-1'
                                : a.critica
                                  ? 'bg-accent/25'
                                  : 'bg-chart-1/25',
                            )}
                          >
                            <div
                              className={cn(
                                'h-full',
                                a.critica ? 'bg-accent' : 'bg-chart-1',
                              )}
                              style={{ width: `${a.avance}%` }}
                            />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-[260px]">
                          <p className="font-medium">{a.wbs} · {a.nombre}</p>
                          <p className="text-xs">
                            {fmtFecha(a.inicio)} → {fmtFecha(a.fin)} ·{' '}
                            {a.duracion} días
                          </p>
                          <p className="text-xs">Avance: {a.avance}%</p>
                          {a.predecesoras.length > 0 && (
                            <p className="text-xs">
                              Predecesoras:{' '}
                              {a.predecesoras
                                .map((p) => actividadPorId(p)?.wbs)
                                .join(', ')}
                            </p>
                          )}
                          {a.critica && (
                            <p className="text-xs font-medium text-accent-foreground">
                              En ruta crítica
                            </p>
                          )}
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {seleccion && <DetalleActividad id={seleccion} />}
    </div>
  )
}

function NodoIcono({ a }: { a: Actividad }) {
  if (a.tipo === 'etapa')
    return <Layers className="size-3.5 shrink-0 text-foreground" />
  if (a.tipo === 'frente')
    return <CircleDot className="size-3 shrink-0 text-chart-1" />
  return null
}

function Leyenda({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className={cn('inline-block size-3 rounded-sm', color)} />
      {label}
    </span>
  )
}

function KpiCard({
  label,
  valor,
  tono,
}: {
  label: string
  valor: string
  tono?: 'critica'
}) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-4">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        <p
          className={cn(
            'text-2xl font-bold tracking-tight tabular-nums',
            tono === 'critica' && 'text-accent',
          )}
        >
          {valor}
        </p>
      </CardContent>
    </Card>
  )
}

function DetalleActividad({ id }: { id: string }) {
  const a = actividadPorId(id)
  if (!a) return null
  const preds = a.predecesoras.map((p) => actividadPorId(p)).filter(Boolean)
  const sucesoras = actividades.filter((x) => x.predecesoras.includes(a.id))

  return (
    <Card>
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base">
            {a.wbs} · {a.nombre}
          </CardTitle>
          {a.critica ? (
            <Badge className="bg-accent text-accent-foreground hover:bg-accent">
              Ruta crítica
            </Badge>
          ) : (
            <Badge variant="secondary">Con holgura</Badge>
          )}
        </div>
        <CardDescription>
          {fmtFecha(a.inicio)} → {fmtFecha(a.fin)} · {a.duracion} días naturales
          {a.responsable ? ` · Responsable: ${a.responsable}` : ''}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Dato label="Avance" valor={`${a.avance}%`} />
        <Dato
          label="Importe"
          valor={a.importe ? formatMXN(a.importe, false) : '—'}
        />
        <Dato
          label="Predecesoras"
          valor={preds.length ? preds.map((p) => p!.wbs).join(', ') : 'Ninguna'}
        />
        <Dato
          label="Sucesoras"
          valor={
            sucesoras.length ? sucesoras.map((s) => s.wbs).join(', ') : 'Ninguna'
          }
        />
      </CardContent>
    </Card>
  )
}

function Dato({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium tabular-nums">{valor}</span>
    </div>
  )
}
