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
  cuentasPorCobrar,
  cuentasPorPagar,
  centroDe,
  saldoMeta,
  formatMXN,
  fmtFecha,
  type DocumentoCartera,
} from '@/lib/contabilidad-data'
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function CarteraCxcCxp() {
  const [vista, setVista] = useState<'cxc' | 'cxp'>('cxc')
  const docs = vista === 'cxc' ? cuentasPorCobrar : cuentasPorPagar

  const totalSaldo = docs.reduce((s, d) => s + d.saldo, 0)
  const totalVencido = docs
    .filter((d) => d.estado === 'vencido')
    .reduce((s, d) => s + d.saldo, 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ResumenCard
          icon={ArrowDownLeft}
          label="Por cobrar (CxC)"
          monto={cuentasPorCobrar.reduce((s, d) => s + d.saldo, 0)}
          tono="success"
          activo={vista === 'cxc'}
          onClick={() => setVista('cxc')}
        />
        <ResumenCard
          icon={ArrowUpRight}
          label="Por pagar (CxP)"
          monto={cuentasPorPagar.reduce((s, d) => s + d.saldo, 0)}
          tono="destructive"
          activo={vista === 'cxp'}
          onClick={() => setVista('cxp')}
        />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">
                {vista === 'cxc' ? 'Cuentas por cobrar' : 'Cuentas por pagar'}
              </CardTitle>
              <CardDescription>
                Saldo pendiente {formatMXN(totalSaldo, true)} · vencido {formatMXN(totalVencido, true)}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Documento</TableHead>
                  <TableHead>{vista === 'cxc' ? 'Cliente' : 'Proveedor'}</TableHead>
                  <TableHead>Centro</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead className="text-right">Saldo</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {docs.map((d) => (
                  <CarteraRow key={d.id} doc={d} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CarteraRow({ doc: d }: { doc: DocumentoCartera }) {
  const cc = centroDe(d.centroId)
  const m = saldoMeta[d.estado]
  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-semibold">{d.folio}</p>
        <p className="text-[11px] text-muted-foreground">Emisión {fmtFecha(d.emision)}</p>
      </TableCell>
      <TableCell className="text-sm">{d.contraparte}</TableCell>
      <TableCell>
        <Badge variant="outline" className="text-[11px]">
          {cc?.codigo}
        </Badge>
      </TableCell>
      <TableCell>
        <p className="text-sm">{fmtFecha(d.vencimiento)}</p>
        {d.diasVencido > 0 && (
          <p className="text-[11px] text-destructive">{d.diasVencido} días vencido</p>
        )}
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(d.saldo)}
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[m.tono])}>
          {m.label}
        </Badge>
      </TableCell>
    </TableRow>
  )
}

function ResumenCard({
  icon: Icon,
  label,
  monto,
  tono: t,
  activo,
  onClick,
}: {
  icon: typeof ArrowDownLeft
  label: string
  monto: number
  tono: 'success' | 'destructive'
  activo: boolean
  onClick: () => void
}) {
  return (
    <button type="button" onClick={onClick} className="text-left">
      <Card className={cn('transition-colors', activo && 'ring-2 ring-primary')}>
        <CardContent className="flex items-center gap-4 p-4">
          <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg', tono[t])}>
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="text-lg font-bold tabular-nums">{formatMXN(monto, true)}</p>
          </div>
        </CardContent>
      </Card>
    </button>
  )
}
