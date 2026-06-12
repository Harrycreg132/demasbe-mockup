'use client'

import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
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
  catalogoReal,
  importeContratado,
  importeReal,
  totalContratado,
  totalReal,
  fmt2,
  fmtPct,
  formatMXN,
} from '@/lib/contratos-data'
import { cn } from '@/lib/utils'

export function CatalogoVsReal() {
  const tContratado = totalContratado()
  const tReal = totalReal()
  const avance = tContratado ? (tReal / tContratado) * 100 : 0
  const delta = tReal - tContratado

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Importe contratado
            </span>
            <p className="text-2xl font-bold tracking-tight tabular-nums">
              {formatMXN(tContratado, false)}
            </p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-1 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Obra real ejecutada
            </span>
            <p className="text-2xl font-bold tracking-tight tabular-nums">
              {formatMXN(tReal, false)}
            </p>
          </CardContent>
        </Card>
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col gap-2 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              Avance sobre contrato
            </span>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-bold tracking-tight tabular-nums">
                {fmtPct(avance)}
              </p>
              <Delta abs={delta} base={tContratado} />
            </div>
            <Progress value={Math.min(avance, 100)} className="h-1.5" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Catálogo contratado vs. obra real
          </CardTitle>
          <CardDescription>
            Comparación de volúmenes e importes ejecutados respecto a lo
            contratado, valuados a precio unitario de contrato.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px] pl-6">Clave</TableHead>
                  <TableHead className="min-w-[240px]">Concepto</TableHead>
                  <TableHead className="w-[60px]">Un.</TableHead>
                  <TableHead className="text-right">Cant. contrat.</TableHead>
                  <TableHead className="text-right">Cant. real</TableHead>
                  <TableHead className="text-right">Imp. contratado</TableHead>
                  <TableHead className="text-right">Imp. real</TableHead>
                  <TableHead className="pr-6 text-right">Δ Importe</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {catalogoReal.map((p) => {
                  const ic = importeContratado(p)
                  const ir = importeReal(p)
                  const d = ir - ic
                  const sobre = p.realCant > p.contratadaCant
                  return (
                    <TableRow key={p.clave}>
                      <TableCell className="pl-6 font-mono text-sm text-muted-foreground">
                        {p.clave}
                      </TableCell>
                      <TableCell className="text-sm leading-snug">
                        {p.descripcion}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {p.unidad}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {fmt2(p.contratadaCant)}
                      </TableCell>
                      <TableCell
                        className={cn(
                          'text-right text-sm tabular-nums',
                          sobre && 'font-medium text-accent',
                          p.realCant < p.contratadaCant &&
                            'text-muted-foreground',
                        )}
                      >
                        {fmt2(p.realCant)}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {formatMXN(ic, false)}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {formatMXN(ir, false)}
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <Delta abs={d} base={ic} />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
              <TableFooter>
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={5} className="pl-6 text-sm font-semibold">
                    Total
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(tContratado, false)}
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(tReal, false)}
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <Delta abs={delta} base={tContratado} strong />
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
  // Mayor obra ejecutada = sobrecosto respecto a lo contratado (desfavorable)
  const isSobre = abs > 0

  const tone = isCero
    ? 'text-muted-foreground'
    : isSobre
      ? 'text-destructive'
      : 'text-success'

  const Icon = isCero ? Minus : isSobre ? ArrowUpRight : ArrowDownRight

  return (
    <div className={cn('inline-flex flex-col items-end gap-0.5 tabular-nums', tone)}>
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
