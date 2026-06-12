'use client'

import { AlertTriangle } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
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
  conceptosControl,
  frenteNombre,
  importeContratado,
  importePresupuestado,
  importeEjecutadoVenta,
  esSobreEjecucion,
  avanceFisico,
  totales,
  fmt2,
  fmtPct,
  formatMXN,
} from '@/lib/control-obra-data'
import { cn } from '@/lib/utils'

export function Volumetria() {
  const t = totales()
  const sobreEjecutados = conceptosControl.filter(esSobreEjecucion)

  return (
    <div className="flex flex-col gap-4">
      {sobreEjecutados.length > 0 && (
        <div className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-destructive">
              {sobreEjecutados.length} concepto(s) con sobre-ejecución
            </span>
            <span className="text-xs text-muted-foreground">
              El volumen ejecutado supera lo contratado en:{' '}
              {sobreEjecutados.map((c) => c.clave).join(', ')}. Requieren
              convenio aditivo antes de estimar el excedente.
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <KpiCard label="Importe contratado" value={formatMXN(t.contratado, false)} />
        <KpiCard
          label="Importe presupuestado"
          value={formatMXN(t.presupuestado, false)}
        />
        <KpiCard
          label="Ejecutado (a precio venta)"
          value={formatMXN(t.ejecutadoVenta, false)}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Volumetría comparativa</CardTitle>
          <CardDescription>
            Volumen ejecutado vs. contratado vs. presupuestado por concepto. Las
            filas marcadas exceden la cantidad contratada.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[78px] pl-6">Clave</TableHead>
                  <TableHead className="min-w-[230px]">Concepto</TableHead>
                  <TableHead className="w-[56px]">Un.</TableHead>
                  <TableHead className="text-right">Contratado</TableHead>
                  <TableHead className="text-right">Presupuest.</TableHead>
                  <TableHead className="text-right">Ejecutado</TableHead>
                  <TableHead className="min-w-[130px]">Avance físico</TableHead>
                  <TableHead className="pr-6 text-right">Imp. ejecutado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {conceptosControl.map((c) => {
                  const sobre = esSobreEjecucion(c)
                  const av = avanceFisico(c)
                  return (
                    <TableRow
                      key={c.clave}
                      className={cn(sobre && 'bg-destructive/5')}
                    >
                      <TableCell className="pl-6 font-mono text-sm text-muted-foreground">
                        {c.clave}
                      </TableCell>
                      <TableCell className="text-sm leading-snug">
                        <span className="flex flex-col">
                          <span>{c.descripcion}</span>
                          <span className="text-xs text-muted-foreground">
                            {frenteNombre(c.frenteId)}
                          </span>
                        </span>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {c.unidad}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {fmt2(c.contratadaCant)}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums text-muted-foreground">
                        {fmt2(c.presupuestadaCant)}
                      </TableCell>
                      <TableCell
                        className={cn(
                          'text-right text-sm font-medium tabular-nums',
                          sobre && 'text-destructive',
                        )}
                      >
                        <span className="inline-flex items-center justify-end gap-1">
                          {sobre && <AlertTriangle className="size-3.5" />}
                          {fmt2(c.ejecutadaCant)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={Math.min(av, 100)}
                            className={cn('h-1.5', sobre && '[&>div]:bg-destructive')}
                          />
                          <span
                            className={cn(
                              'w-12 text-right text-xs tabular-nums',
                              sobre
                                ? 'font-medium text-destructive'
                                : 'text-muted-foreground',
                            )}
                          >
                            {fmtPct(av)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="pr-6 text-right text-sm tabular-nums">
                        {formatMXN(importeEjecutadoVenta(c), false)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
              <TableFooter>
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={7} className="pl-6 text-sm font-semibold">
                    Total ejecutado a precio de venta
                  </TableCell>
                  <TableCell className="pr-6 text-right text-sm font-bold tabular-nums">
                    {formatMXN(t.ejecutadoVenta, false)}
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
