'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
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
  calcularCaratula,
  importePeriodo,
  importeAcumulado,
  avanceConcepto,
  params,
  formatMXN,
  fmt2,
  fmtPct,
  type Estimacion,
} from '@/lib/estimaciones-data'
import {
  Banknote,
  MinusCircle,
  Percent,
  Receipt,
  Building2,
  User,
} from 'lucide-react'

export function EstimacionCaratula({ estimacion }: { estimacion: Estimacion }) {
  const calc = calcularCaratula(estimacion)

  return (
    <div className="flex flex-col gap-4">
      {/* Datos de carátula */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Carátula de estimación</CardTitle>
          <CardDescription>
            Datos generales y conceptos ejecutados en el periodo.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Dato icon={Building2} label="Cliente" valor={params.cliente} />
          <Dato icon={Receipt} label="Contrato" valor={params.contrato} />
          <Dato icon={User} label="Residente" valor={params.residente} />
          <Dato
            icon={Banknote}
            label="Elaboró"
            valor={estimacion.elaboradaPor}
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Conceptos */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">
              Conceptos ejecutados · P.U.
            </CardTitle>
            <CardDescription>
              Volumen del periodo × precio unitario de contrato.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-44">Concepto</TableHead>
                    <TableHead className="text-right">P.U.</TableHead>
                    <TableHead className="text-right">Periodo</TableHead>
                    <TableHead className="text-right">Importe</TableHead>
                    <TableHead className="text-right">Avance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {estimacion.conceptos.map((c) => {
                    const avance = avanceConcepto(c)
                    return (
                      <TableRow key={c.clave}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-mono text-xs text-muted-foreground">
                              {c.clave} · {c.unidad}
                            </span>
                            <span className="text-sm">{c.descripcion}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMXN(c.pu, false)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {fmt2(c.esteperiodo)}
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">
                          {formatMXN(importePeriodo(c), false)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant="outline"
                            className={cn(
                              'tabular-nums',
                              avance >= 99
                                ? 'border-success/20 bg-success/10 text-success'
                                : 'border-border bg-muted text-muted-foreground',
                            )}
                          >
                            {fmtPct(avance)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
            <Separator className="my-3" />
            <div className="flex items-center justify-between px-1 text-sm">
              <span className="text-muted-foreground">
                Acumulado del contrato a la fecha
              </span>
              <span className="font-semibold tabular-nums">
                {formatMXN(
                  estimacion.conceptos.reduce(
                    (s, c) => s + importeAcumulado(c),
                    0,
                  ),
                  false,
                )}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Resumen financiero */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Resumen de estimación</CardTitle>
            <CardDescription>Cálculo automático</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-1 text-sm">
            <LineaCalculo label="Importe bruto ejecutado" valor={calc.importeBruto} />
            <LineaCalculo
              label={`Amortización de anticipo (${fmtPct(params.pctAmortizacion)})`}
              valor={-calc.amortizacion}
              icon={MinusCircle}
              negativo
            />
            <LineaCalculo
              label={`Retención · fondo de garantía (${fmtPct(params.pctRetencion)})`}
              valor={-calc.retencion}
              icon={Percent}
              negativo
            />
            {calc.penalizacionesTotal > 0 && (
              <LineaCalculo
                label="Penalizaciones"
                valor={-calc.penalizacionesTotal}
                icon={MinusCircle}
                negativo
              />
            )}
            {calc.deductivasTotal > 0 && (
              <LineaCalculo
                label="Deductivas"
                valor={-calc.deductivasTotal}
                icon={MinusCircle}
                negativo
              />
            )}
            <Separator className="my-1.5" />
            <LineaCalculo label="Subtotal" valor={calc.subtotal} strong />
            <LineaCalculo
              label={`IVA (${fmtPct(params.ivaTasa)})`}
              valor={calc.iva}
            />
            <Separator className="my-1.5" />
            <div className="flex items-center justify-between rounded-md bg-secondary px-3 py-2.5">
              <span className="font-semibold text-primary">Total a cobrar</span>
              <span className="text-lg font-bold tabular-nums text-primary">
                {formatMXN(calc.total, false)}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deductivas y penalizaciones detalladas */}
      {estimacion.deductivas.length > 0 && (
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MinusCircle className="size-4 text-destructive" />
              Penalizaciones y deductivas aplicadas
            </CardTitle>
            <CardDescription>
              Importes descontados del bruto del periodo.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {estimacion.deductivas.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 p-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      'shrink-0',
                      d.tipo === 'Penalización'
                        ? 'border-destructive/20 bg-destructive/10 text-destructive'
                        : 'border-accent/20 bg-accent/10 text-accent',
                    )}
                  >
                    {d.tipo}
                  </Badge>
                  <span className="truncate text-sm">{d.concepto}</span>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-destructive">
                  −{formatMXN(d.importe, false)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function Dato({
  icon: Icon,
  label,
  valor,
}: {
  icon: React.ElementType
  label: string
  valor: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </span>
      <span className="text-sm font-medium">{valor}</span>
    </div>
  )
}

function LineaCalculo({
  label,
  valor,
  icon: Icon,
  negativo,
  strong,
}: {
  label: string
  valor: number
  icon?: React.ElementType
  negativo?: boolean
  strong?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-2 py-0.5">
      <span
        className={cn(
          'flex items-center gap-1.5 text-muted-foreground',
          strong && 'font-medium text-foreground',
        )}
      >
        {Icon && <Icon className="size-3.5" />}
        {label}
      </span>
      <span
        className={cn(
          'tabular-nums',
          strong && 'font-semibold',
          negativo && 'text-destructive',
        )}
      >
        {negativo ? '−' : ''}
        {formatMXN(Math.abs(valor), false)}
      </span>
    </div>
  )
}
