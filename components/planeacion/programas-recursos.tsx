'use client'

import { useMemo, useState } from 'react'
import { Package, Truck, Users } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import {
  programasRecursos,
  actividadPorId,
  MESES,
  fmt2,
  fmtFecha,
  tipoRecursoLabel,
  type TipoRecurso,
} from '@/lib/planeacion-data'
import { cn } from '@/lib/utils'

const iconos: Record<TipoRecurso, typeof Package> = {
  suministro: Package,
  maquinaria: Truck,
  personal: Users,
}

type Filtro = TipoRecurso | 'todos'

export function ProgramasRecursos() {
  const [filtro, setFiltro] = useState<Filtro>('suministro')

  const filtrados = useMemo(
    () =>
      filtro === 'todos'
        ? programasRecursos
        : programasRecursos.filter((r) => r.tipo === filtro),
    [filtro],
  )

  // máximo para escalar el heatmap
  const maxMensual = useMemo(() => {
    let max = 0
    for (const r of filtrados)
      for (const v of r.mensual) if (v > max) max = v
    return max || 1
  }, [filtrados])

  // totales por mes (histograma)
  const totalesMes = useMemo(() => {
    const t = new Array(12).fill(0)
    for (const r of filtrados)
      r.mensual.forEach((v, i) => {
        t[i] += v
      })
    return t
  }, [filtrados])

  return (
    <div className="flex flex-col gap-4">
      <Tabs value={filtro} onValueChange={(v) => setFiltro(v as Filtro)}>
        <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
          <TabsTrigger value="suministro">Suministros</TabsTrigger>
          <TabsTrigger value="maquinaria">Maquinaria</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="todos">Todos</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">
            Programa de{' '}
            {filtro === 'todos' ? 'recursos' : tipoRecursoLabel[filtro].toLowerCase()}{' '}
            asociado a actividades
          </CardTitle>
          <CardDescription>
            Cada recurso está ligado a una actividad del programa; la matriz
            muestra la distribución mensual prevista.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="min-w-[220px] pl-6">Recurso</TableHead>
                  <TableHead className="min-w-[180px]">Actividad (EDT)</TableHead>
                  <TableHead className="text-right">Cant.</TableHead>
                  <TableHead className="w-[56px]">Un.</TableHead>
                  {MESES.map((m) => (
                    <TableHead key={m} className="px-1 text-center text-[11px]">
                      {m}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtrados.map((r) => {
                  const act = actividadPorId(r.actividadId)
                  const Icon = iconos[r.tipo]
                  return (
                    <TableRow key={r.id}>
                      <TableCell className="pl-6">
                        <div className="flex items-center gap-2">
                          <Icon className="size-4 shrink-0 text-muted-foreground" />
                          <div className="flex flex-col">
                            <span className="text-sm font-medium leading-tight">
                              {r.recurso}
                            </span>
                            <span className="text-[11px] text-muted-foreground">
                              {fmtFecha(r.inicio)} → {fmtFecha(r.fin)}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-mono text-xs text-muted-foreground">
                            {act?.wbs}
                          </span>
                          <span className="text-xs leading-tight">
                            {act?.nombre}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {fmt2(r.cantidad)}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {r.unidad}
                      </TableCell>
                      {r.mensual.map((v, i) => (
                        <TableCell key={i} className="p-0.5 text-center">
                          <Celda valor={v} max={maxMensual} />
                        </TableCell>
                      ))}
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Histograma de carga mensual */}
      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">Carga mensual agregada</CardTitle>
          <CardDescription>
            Suma de{' '}
            {filtro === 'todos'
              ? 'todos los recursos'
              : tipoRecursoLabel[filtro].toLowerCase()}{' '}
            por mes (unidades mixtas).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2" style={{ height: 140 }}>
            {totalesMes.map((t, i) => {
              const max = Math.max(...totalesMes) || 1
              const h = (t / max) * 100
              return (
                <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className={cn(
                        'w-full rounded-t-sm transition-all',
                        t > 0 ? 'bg-accent' : 'bg-transparent',
                      )}
                      style={{ height: `${h}%` }}
                      title={`${MESES[i]}: ${fmt2(t)}`}
                    />
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {MESES[i]}
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Celda({ valor, max }: { valor: number; max: number }) {
  if (valor === 0)
    return <span className="block h-7 w-full rounded-sm bg-muted/30" />
  const intensidad = 0.2 + (valor / max) * 0.8
  return (
    <span
      className="flex h-7 w-full items-center justify-center rounded-sm text-[10px] font-medium tabular-nums text-accent-foreground"
      style={{ backgroundColor: `color-mix(in oklab, var(--accent) ${intensidad * 100}%, transparent)` }}
      title={`${valor}`}
    >
      {valor >= 1000 ? `${Math.round(valor / 100) / 10}k` : valor}
    </span>
  )
}
