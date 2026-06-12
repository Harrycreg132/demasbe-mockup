'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
  recibosNomina,
  liquidaciones,
  empleadoDe,
  calcularRecibo,
  resumenNomina,
  montoLiquidacion,
  liquidacionMeta,
  liqEstadoMeta,
  formatMXN,
  fmtFecha,
} from '@/lib/rh-nomina-data'
import {
  Wallet,
  Receipt,
  Landmark,
  HandCoins,
  FileDown,
  Gift,
} from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function NominaCalculo() {
  const r = resumenNomina()
  const [sel, setSel] = useState<string | null>(null)

  const reciboSel = sel ? recibosNomina.find((x) => x.empleadoId === sel) : null
  const calcSel = reciboSel ? calcularRecibo(reciboSel) : null
  const empSel = sel ? empleadoDe(sel) : null

  return (
    <div className="flex flex-col gap-4">
      {/* KPIs de nómina del periodo */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Wallet} label="Percepciones" valor={formatMXN(r.percepciones, true)} detalle={`${r.empleados} recibos · semana 23`} t="primary" />
        <KpiCard icon={Receipt} label="Retención ISR" valor={formatMXN(r.isr, true)} detalle="Art. 96 LISR" t="accent" />
        <KpiCard icon={Landmark} label="Cuotas IMSS + INFONAVIT" valor={formatMXN(r.imss + r.infonavit, true)} detalle="Retención obrero" t="warning" />
        <KpiCard icon={HandCoins} label="Neto a pagar" valor={formatMXN(r.neto, true)} detalle="Dispersión bancaria" t="success" />
      </div>

      {/* Tabla de cálculo de nómina */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Cálculo de nómina semanal</CardTitle>
          <CardDescription>
            Determinación de ISR, IMSS e INFONAVIT por empleado. Selecciona una fila para ver el recibo CFDI de nómina.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empleado</TableHead>
                  <TableHead className="text-right">Percepciones</TableHead>
                  <TableHead className="text-right">ISR</TableHead>
                  <TableHead className="text-right">IMSS</TableHead>
                  <TableHead className="text-right">INFONAVIT</TableHead>
                  <TableHead className="text-right">Neto</TableHead>
                  <TableHead className="text-right">CFDI</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recibosNomina.map((rec) => {
                  const emp = empleadoDe(rec.empleadoId)
                  const c = calcularRecibo(rec)
                  const activo = sel === rec.empleadoId
                  return (
                    <TableRow
                      key={rec.empleadoId}
                      onClick={() => setSel(activo ? null : rec.empleadoId)}
                      className={cn('cursor-pointer', activo && 'bg-secondary/60')}
                    >
                      <TableCell>
                        <p className="text-sm font-medium">{emp?.nombre}</p>
                        <p className="text-[11px] text-muted-foreground">{emp?.numero} · {emp?.puesto}</p>
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">{formatMXN(c.totalPercepciones, true)}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums text-destructive">−{formatMXN(c.isr, true)}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums text-destructive">−{formatMXN(c.imss, true)}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums text-destructive">{c.infonavit > 0 ? `−${formatMXN(c.infonavit, true)}` : '—'}</TableCell>
                      <TableCell className="text-right text-sm font-semibold tabular-nums">{formatMXN(c.neto, true)}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className={cn('text-[11px]', tono.success)}>Timbrado</Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Recibo CFDI de nómina seleccionado */}
      {reciboSel && calcSel && empSel && (
        <Card className="border-primary/30">
          <CardHeader className="flex-row flex-wrap items-start justify-between gap-3 space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Recibo CFDI de nómina</CardTitle>
              <CardDescription>
                {empSel.nombre} · {empSel.numero} · RFC {empSel.rfc} · {reciboSel.periodo}
              </CardDescription>
            </div>
            <Button size="sm" variant="outline">
              <FileDown className="size-4" /> Descargar PDF / XML
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Percepciones */}
            <div className="rounded-lg border">
              <div className="border-b bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Percepciones
              </div>
              <div className="flex flex-col divide-y">
                <Renglon label="Sueldo" valor={reciboSel.sueldo} />
                <Renglon label="Horas extra" valor={reciboSel.horasExtra} />
                <Renglon label="Total percepciones" valor={calcSel.totalPercepciones} fuerte />
              </div>
            </div>
            {/* Deducciones */}
            <div className="rounded-lg border">
              <div className="border-b bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Deducciones
              </div>
              <div className="flex flex-col divide-y">
                <Renglon label="ISR (Art. 96 LISR)" valor={calcSel.isr} negativo />
                <Renglon label="Cuota IMSS (obrero)" valor={calcSel.imss} negativo />
                <Renglon label="INFONAVIT" valor={calcSel.infonavit} negativo />
                <Renglon label="Total deducciones" valor={calcSel.totalDeducciones} fuerte negativo />
              </div>
            </div>
            <div className="md:col-span-2 flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
              <span className="text-sm font-semibold text-primary">Neto a pagar · SDI {formatMXN(calcSel.sdi, true)}</span>
              <span className="text-xl font-bold tabular-nums text-primary">{formatMXN(calcSel.neto, true)}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Aguinaldo y finiquitos */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <Gift className="size-4 text-muted-foreground" /> Aguinaldo y finiquitos
          </CardTitle>
          <CardDescription>
            Aguinaldo (mínimo 15 días) y finiquitos por conclusión de obra determinada.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Concepto</TableHead>
                  <TableHead>Detalle</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Monto</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {liquidaciones.map((l) => {
                  const emp = empleadoDe(l.empleadoId)
                  const tipoMeta = liquidacionMeta[l.tipo]
                  const estMeta = liqEstadoMeta[l.estado]
                  const detalle =
                    l.tipo === 'aguinaldo'
                      ? `${l.diasAguinaldo} días × SD`
                      : `${l.diasVacacionesPend} días vac. + ${l.primaVacacional}% prima + proporcionales`
                  return (
                    <TableRow key={l.id}>
                      <TableCell>
                        <p className="text-sm font-medium">{emp?.nombre}</p>
                        <p className="text-[11px] text-muted-foreground">{emp?.numero}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[tipoMeta.tono])}>{tipoMeta.label}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[280px] text-sm text-muted-foreground">{detalle}</TableCell>
                      <TableCell className="text-sm tabular-nums">{fmtFecha(l.fecha)}</TableCell>
                      <TableCell className="text-right text-sm font-semibold tabular-nums">{formatMXN(montoLiquidacion(l), true)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[estMeta.tono])}>{estMeta.label}</Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Renglon({
  label,
  valor,
  fuerte,
  negativo,
}: {
  label: string
  valor: number
  fuerte?: boolean
  negativo?: boolean
}) {
  return (
    <div className="flex items-center justify-between px-4 py-2">
      <span className={cn('text-sm', fuerte ? 'font-semibold' : 'text-muted-foreground')}>{label}</span>
      <span className={cn('text-sm tabular-nums', fuerte && 'font-bold', negativo && valor > 0 && 'text-destructive')}>
        {negativo && valor > 0 ? '−' : ''}{formatMXN(valor, true)}
      </span>
    </div>
  )
}

function KpiCard({
  icon: Icon,
  label,
  valor,
  detalle,
  t,
}: {
  icon: typeof Wallet
  label: string
  valor: string
  detalle: string
  t: string
}) {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-4">
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{detalle}</p>
        </div>
      </CardContent>
    </Card>
  )
}
