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
  layoutsBancarios,
  layoutMeta,
  formatMXN,
  fmtFecha,
  type LayoutBancario,
} from '@/lib/tesoreria-data'
import { FileDown, Banknote } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function LayoutsBancarios() {
  const totalDispersar = layoutsBancarios
    .filter((l) => l.estado === 'generado' || l.estado === 'enviado')
    .reduce((s, l) => s + l.importeTotal, 0)

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent className="flex items-center gap-4 p-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            <Banknote className="size-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Pendiente de dispersar
            </p>
            <p className="text-lg font-bold tabular-nums">{formatMXN(totalDispersar, true)}</p>
            <p className="text-[11px] text-muted-foreground">
              Layouts generados o enviados al banco
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Layouts bancarios</CardTitle>
          <CardDescription>
            Archivos de dispersión por banco y formato para carga masiva en banca electrónica.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Layout</TableHead>
                  <TableHead>Banco / Formato</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Pagos</TableHead>
                  <TableHead className="text-right">Importe</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Archivo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {layoutsBancarios.map((l) => (
                  <LayoutRow key={l.id} layout={l} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function LayoutRow({ layout: l }: { layout: LayoutBancario }) {
  const m = layoutMeta[l.estado]
  return (
    <TableRow>
      <TableCell className="text-sm font-medium">{l.nombre}</TableCell>
      <TableCell>
        <p className="text-sm">{l.banco}</p>
        <p className="text-[11px] text-muted-foreground">{l.formato}</p>
      </TableCell>
      <TableCell className="text-sm">{fmtFecha(l.fecha)}</TableCell>
      <TableCell className="text-right text-sm tabular-nums">{l.numPagos}</TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(l.importeTotal)}
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[m.tono])}>
          {m.label}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
          <FileDown className="size-3.5" /> TXT
        </Button>
      </TableCell>
    </TableRow>
  )
}
