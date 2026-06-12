'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  insumos,
  costoEfectivo,
  explosionInsumos,
  fmt2,
  fmtPU,
  formatMXN,
  type TipoInsumo,
} from '@/lib/apu-data'
import { cn } from '@/lib/utils'

const tipoStyles: Record<TipoInsumo, string> = {
  Material: 'bg-chart-1/15 text-chart-1 border-chart-1/20',
  'Mano de obra': 'bg-success/15 text-success border-success/20',
  Maquinaria: 'bg-accent/15 text-accent border-accent/20',
  Herramienta: 'bg-chart-4/15 text-chart-4 border-chart-4/20',
}

const tipoFiltros: ('Todos' | TipoInsumo)[] = [
  'Todos',
  'Material',
  'Mano de obra',
  'Maquinaria',
  'Herramienta',
]

export function InsumosMatriz() {
  const [query, setQuery] = useState('')
  const [tipo, setTipo] = useState<(typeof tipoFiltros)[number]>('Todos')

  const q = query.trim().toLowerCase()
  const listaInsumos = insumos.filter((i) => {
    const matchTipo = tipo === 'Todos' || i.tipo === tipo
    const matchQuery =
      !q ||
      i.descripcion.toLowerCase().includes(q) ||
      i.codigo.toLowerCase().includes(q)
    return matchTipo && matchQuery
  })

  const explosion = explosionInsumos()
  const totalExplosion = explosion.reduce((a, r) => a + r.importe, 0)

  return (
    <div className="flex flex-col gap-4">
      {/* Catálogo de insumos básicos */}
      <Card>
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-base">Insumos básicos</CardTitle>
            <CardDescription>
              {listaInsumos.length} de {insumos.length} insumos del catálogo
            </CardDescription>
          </div>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por código o descripción"
                className="pl-8"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {tipoFiltros.map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={tipo === f ? 'default' : 'outline'}
                  onClick={() => setTipo(f)}
                  className="h-8"
                >
                  {f}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[130px] pl-6">Código</TableHead>
                  <TableHead className="min-w-[280px]">Descripción</TableHead>
                  <TableHead className="w-[80px]">Unidad</TableHead>
                  <TableHead className="w-[150px]">Tipo</TableHead>
                  <TableHead className="w-[110px] text-right">FSR</TableHead>
                  <TableHead className="w-[140px] pr-6 text-right">
                    Costo
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {listaInsumos.map((i) => {
                  const faltaFsr = i.tipo === 'Mano de obra' && !i.fsr
                  const faltaCH =
                    i.tipo === 'Maquinaria' && i.costoHorario === false
                  return (
                    <TableRow key={i.id}>
                      <TableCell className="pl-6 font-mono text-xs text-muted-foreground">
                        {i.codigo}
                      </TableCell>
                      <TableCell className="text-sm leading-snug">
                        {i.descripcion}
                        {faltaCH && (
                          <span className="ml-2 inline-flex items-center rounded bg-warning/15 px-1.5 py-0.5 text-[11px] font-medium text-warning-foreground">
                            sin costo horario
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {i.unidad}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn('font-normal', tipoStyles[i.tipo])}
                        >
                          {i.tipo}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {i.tipo === 'Mano de obra' ? (
                          faltaFsr ? (
                            <span className="text-xs font-medium text-warning-foreground">
                              falta FSR
                            </span>
                          ) : (
                            fmt2(i.fsr!)
                          )
                        ) : (
                          <span className="text-muted-foreground/50">—</span>
                        )}
                      </TableCell>
                      <TableCell className="pr-6 text-right text-sm font-medium tabular-nums">
                        {i.unidad === '%'
                          ? `${fmt2(i.costo)}%`
                          : fmtPU(costoEfectivo(i))}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Matriz de explosión de insumos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Matriz de explosión de insumos
          </CardTitle>
          <CardDescription>
            Consumo total de insumos por todo el presupuesto, ordenado por
            importe.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[130px] pl-6">Código</TableHead>
                  <TableHead className="min-w-[260px]">Insumo</TableHead>
                  <TableHead className="w-[80px]">Unidad</TableHead>
                  <TableHead className="w-[140px] text-right">
                    Cantidad total
                  </TableHead>
                  <TableHead className="w-[130px] text-right">
                    Costo unitario
                  </TableHead>
                  <TableHead className="w-[150px] text-right">Importe</TableHead>
                  <TableHead className="w-[90px] pr-6 text-right">
                    % del total
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {explosion.map((r) => (
                  <TableRow key={r.insumo.id}>
                    <TableCell className="pl-6 font-mono text-xs text-muted-foreground">
                      {r.insumo.codigo}
                    </TableCell>
                    <TableCell className="text-sm leading-snug">
                      {r.insumo.descripcion}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {r.insumo.unidad}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {fmt2(r.cantidadTotal)}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {fmtPU(r.costoUnitario)}
                    </TableCell>
                    <TableCell className="text-right text-sm font-medium tabular-nums">
                      {formatMXN(r.importe, false)}
                    </TableCell>
                    <TableCell className="pr-6 text-right text-sm tabular-nums text-muted-foreground">
                      {totalExplosion
                        ? `${((r.importe / totalExplosion) * 100).toFixed(1)}%`
                        : '0%'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={5} className="pl-6 text-sm font-semibold">
                    Total de insumos
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(totalExplosion, false)}
                  </TableCell>
                  <TableCell className="pr-6 text-right text-sm font-semibold tabular-nums">
                    100%
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
