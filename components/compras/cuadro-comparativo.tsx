'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
  proveedorDe,
  mejorCotizacion,
  totalCotizacionProveedor,
  scoreGlobal,
  estatus69BMeta,
  formatMXN,
  fmt2,
  type Requisicion,
} from '@/lib/compras-data'
import { Award, Truck, Clock, FileX2, Trophy } from 'lucide-react'

export function CuadroComparativo({ requisicion }: { requisicion: Requisicion }) {
  const comparativo = requisicion.comparativo

  if (!comparativo) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-2 py-12 text-center">
          <FileX2 className="size-8 text-muted-foreground/50" />
          <p className="text-sm font-medium">Sin cuadro comparativo</p>
          <p className="max-w-sm text-xs text-muted-foreground">
            Esta requisición aún no llega a la etapa de cotización o fue
            adjudicada por excepción.
          </p>
        </CardContent>
      </Card>
    )
  }

  const participantes = comparativo.proveedoresParticipantes
  const totales = participantes.map((id) => ({
    id,
    total: totalCotizacionProveedor(comparativo, id),
  }))
  const totalGanador = totales.reduce(
    (min, t) => (t.total < min.total ? t : min),
    totales[0],
  )

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Cuadro comparativo de cotizaciones
          </CardTitle>
          <CardDescription>
            {participantes.length} proveedores · {comparativo.partidas.length}{' '}
            partidas. El menor precio por partida se resalta.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[220px]">Partida</TableHead>
                <TableHead className="text-right">Cant.</TableHead>
                {participantes.map((id) => {
                  const p = proveedorDe(id)
                  return (
                    <TableHead key={id} className="min-w-[150px] text-right">
                      <span className="block truncate font-semibold text-foreground">
                        {p?.razonSocial}
                      </span>
                      <span className="text-[11px] font-normal text-muted-foreground">
                        Score {p ? scoreGlobal(p) : '—'}/100
                      </span>
                    </TableHead>
                  )
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparativo.partidas.map((partida) => {
                const mejorId = mejorCotizacion(partida)
                return (
                  <TableRow key={partida.id}>
                    <TableCell>
                      <p className="font-medium">{partida.descripcion}</p>
                      <p className="text-xs text-muted-foreground">
                        {partida.unidad}
                      </p>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {fmt2(partida.cantidad)}
                    </TableCell>
                    {participantes.map((id) => {
                      const cot = partida.cotizaciones.find(
                        (c) => c.proveedorId === id,
                      )
                      const esMejor = id === mejorId
                      return (
                        <TableCell
                          key={id}
                          className={cn(
                            'text-right',
                            esMejor && 'bg-success/10',
                          )}
                        >
                          {cot ? (
                            <div className="flex flex-col items-end gap-1">
                              <span
                                className={cn(
                                  'font-semibold tabular-nums',
                                  esMejor && 'text-success',
                                )}
                              >
                                {formatMXN(cot.precioUnitario)}
                              </span>
                              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                                <Clock className="size-3" />
                                {cot.tiempoEntregaDias} d
                                {cot.incluyeFlete && (
                                  <Truck className="size-3 text-accent" />
                                )}
                              </span>
                              <span className="text-[11px] text-muted-foreground">
                                {cot.condicionesPago}
                              </span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })}
              {/* Totales */}
              <TableRow className="border-t-2">
                <TableCell className="font-bold">Total cotizado</TableCell>
                <TableCell />
                {participantes.map((id) => {
                  const t = totales.find((x) => x.id === id)!
                  const ganador = id === totalGanador.id
                  return (
                    <TableCell
                      key={id}
                      className={cn(
                        'text-right',
                        ganador && 'bg-success/10',
                      )}
                    >
                      <span
                        className={cn(
                          'font-bold tabular-nums',
                          ganador && 'text-success',
                        )}
                      >
                        {formatMXN(t.total)}
                      </span>
                    </TableCell>
                  )
                })}
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recomendación y validación fiscal */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {participantes.map((id) => {
          const p = proveedorDe(id)
          if (!p) return null
          const meta69 = estatus69BMeta[p.estatus69B]
          const ganador = id === totalGanador.id
          return (
            <Card
              key={id}
              className={cn(ganador && 'border-success/40 ring-1 ring-success/20')}
            >
              <CardContent className="flex items-start gap-3 p-4">
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-md',
                    ganador
                      ? 'bg-success/15 text-success'
                      : 'bg-secondary text-primary',
                  )}
                >
                  {ganador ? (
                    <Trophy className="size-4" />
                  ) : (
                    <Award className="size-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold">{p.razonSocial}</p>
                    {ganador && (
                      <Badge
                        variant="outline"
                        className="border-success/20 bg-success/10 text-[10px] text-success"
                      >
                        Mejor oferta
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {formatMXN(totalCotizacionProveedor(comparativo, id))} ·
                    Score {scoreGlobal(p)}/100
                  </p>
                  {meta69.alerta && (
                    <Badge
                      variant="outline"
                      className={cn(
                        'mt-2 gap-1 text-[10px]',
                        p.estatus69B === 'definitivo'
                          ? 'border-destructive/20 bg-destructive/10 text-destructive'
                          : 'border-warning/30 bg-warning/15 text-warning-foreground',
                      )}
                    >
                      <FileX2 className="size-3" />
                      Alerta 69-B: {meta69.label}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
