'use client'

import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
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
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  comparativoVersiones,
  totalesVersiones,
  fmtPct,
  formatMXN,
} from '@/lib/apu-data'
import { cn } from '@/lib/utils'

export function ComparativoVersiones() {
  const totales = totalesVersiones()

  const resumen: {
    label: string
    valor: number
    tono: 'primary' | 'accent' | 'success'
    nota: string
  }[] = [
    {
      label: 'Base',
      valor: totales.base,
      tono: 'primary',
      nota: 'Presupuesto contratado',
    },
    {
      label: 'Propuesta',
      valor: totales.propuesta,
      tono: 'accent',
      nota: `${signo(totales.propuesta - totales.base)} vs. base`,
    },
    {
      label: 'Objetivo',
      valor: totales.objetivo,
      tono: 'success',
      nota: `${signo(totales.objetivo - totales.base)} vs. base`,
    },
  ]

  const toneStyles = {
    primary: 'bg-secondary text-primary',
    accent: 'bg-accent/15 text-accent',
    success: 'bg-success/15 text-success',
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {resumen.map((r) => (
          <Card key={r.label} className="gap-0 py-0">
            <CardContent className="flex flex-col gap-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {r.label}
                </span>
                <span
                  className={cn(
                    'rounded-md px-2 py-0.5 text-[11px] font-semibold',
                    toneStyles[r.tono],
                  )}
                >
                  {r.label}
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight tabular-nums">
                  {formatMXN(r.valor, false)}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{r.nota}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Comparativo de versiones por concepto
          </CardTitle>
          <CardDescription>
            Diferencias de importe y porcentaje de la propuesta y el objetivo
            respecto a la base.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px] pl-6">Clave</TableHead>
                  <TableHead className="min-w-[220px]">Concepto</TableHead>
                  <TableHead className="text-right">Base</TableHead>
                  <TableHead className="text-right">Propuesta</TableHead>
                  <TableHead className="text-right">Objetivo</TableHead>
                  <TableHead className="text-right">Δ Prop. vs Base</TableHead>
                  <TableHead className="pr-6 text-right">
                    Δ Obj. vs Base
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparativoVersiones.map((v) => {
                  const dProp = v.propuesta - v.base
                  const dObj = v.objetivo - v.base
                  return (
                    <TableRow key={v.clave}>
                      <TableCell className="pl-6 font-mono text-sm text-muted-foreground">
                        {v.clave}
                      </TableCell>
                      <TableCell className="text-sm leading-snug">
                        {v.descripcion}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {formatMXN(v.base, false)}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {formatMXN(v.propuesta, false)}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {formatMXN(v.objetivo, false)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Delta abs={dProp} base={v.base} />
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <Delta abs={dObj} base={v.base} />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
              <TableFooter>
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={2}
                    className="pl-6 text-sm font-semibold"
                  >
                    Total
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(totales.base, false)}
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(totales.propuesta, false)}
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(totales.objetivo, false)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Delta
                      abs={totales.propuesta - totales.base}
                      base={totales.base}
                      strong
                    />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <Delta
                      abs={totales.objetivo - totales.base}
                      base={totales.base}
                      strong
                    />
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

function Delta({
  abs,
  base,
  strong,
}: {
  abs: number
  base: number
  strong?: boolean
}) {
  const pct = base ? (abs / base) * 100 : 0
  const isCero = Math.abs(abs) < 0.005
  const isAhorro = abs < 0 // reducción de costo = favorable

  const tone = isCero
    ? 'text-muted-foreground'
    : isAhorro
      ? 'text-success'
      : 'text-destructive'

  const Icon = isCero ? Minus : isAhorro ? ArrowDownRight : ArrowUpRight

  return (
    <div
      className={cn(
        'inline-flex flex-col items-end gap-0.5 tabular-nums',
        tone,
      )}
    >
      <span
        className={cn(
          'inline-flex items-center gap-1 text-sm',
          strong && 'font-semibold',
        )}
      >
        <Icon className="size-3.5" />
        {formatMXN(Math.abs(abs), false)}
      </span>
      <span className="text-[11px]">{fmtPct(Math.abs(pct))}</span>
    </div>
  )
}

function signo(diff: number): string {
  if (Math.abs(diff) < 0.005) return 'Sin cambio'
  return `${diff < 0 ? '−' : '+'}${formatMXN(Math.abs(diff), true)}`
}
