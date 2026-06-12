'use client'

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
  cfdisEmitidos,
  estadoCFDIMeta,
  formatMXN,
  fmtFecha,
  type CFDIEmitido,
} from '@/lib/cfdi-data'
import { FileText, Download, Receipt, CheckCircle2 } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function EmisionCfdi() {
  const vigentes = cfdisEmitidos.filter((c) => c.estado === 'vigente')
  const totalFacturado = vigentes.reduce((s, c) => s + c.total, 0)
  const totalIva = vigentes.reduce((s, c) => s + c.iva, 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ResumenCard icon={Receipt} label="CFDI vigentes" valor={String(vigentes.length)} sub="comprobantes timbrados" />
        <ResumenCard icon={CheckCircle2} label="Facturado (vigente)" valor={formatMXN(totalFacturado, true)} sub="total con IVA" />
        <ResumenCard icon={FileText} label="IVA trasladado" valor={formatMXN(totalIva, true)} sub="del periodo" />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Comprobantes emitidos · CFDI 4.0</CardTitle>
          <CardDescription>
            Timbrado con RFC receptor, uso de CFDI y método de pago (PUE/PPD).
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Comprobante</TableHead>
                  <TableHead>Cliente / RFC</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead className="text-right">Subtotal</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">XML</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cfdisEmitidos.map((c) => (
                  <CfdiRow key={c.id} cfdi={c} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CfdiRow({ cfdi: c }: { cfdi: CFDIEmitido }) {
  const m = estadoCFDIMeta[c.estado]
  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-semibold">
          {c.serie}-{c.folio}
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">{c.uuid}</p>
        <p className="text-[11px] text-muted-foreground">{fmtFecha(c.fechaTimbrado)} · {c.obra}</p>
      </TableCell>
      <TableCell>
        <p className="text-sm font-medium">{c.cliente}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{c.rfcReceptor}</p>
        <p className="text-[11px] text-muted-foreground">{c.usoCFDI}</p>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn('text-[11px]', c.metodoPago === 'PPD' ? tono.accent : tono.success)}
        >
          {c.metodoPago}
        </Badge>
      </TableCell>
      <TableCell className="text-right text-sm tabular-nums">{formatMXN(c.subtotal)}</TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">{formatMXN(c.total)}</TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[m.tono])}>
          {m.label}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
          <Download className="size-3.5" />
        </Button>
      </TableCell>
    </TableRow>
  )
}

function ResumenCard({
  icon: Icon,
  label,
  valor,
  sub,
}: {
  icon: typeof FileText
  label: string
  valor: string
  sub: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{sub}</p>
        </div>
      </CardContent>
    </Card>
  )
}
