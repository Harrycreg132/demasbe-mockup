'use client'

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
  cuentasBancarias,
  difConciliacion,
  formatMXN,
  fmtFecha,
  type CuentaBancaria,
} from '@/lib/contabilidad-data'
import { Landmark, CheckCircle2, AlertCircle } from 'lucide-react'

export function ConciliacionBancaria() {
  return (
    <div className="flex flex-col gap-4">
      {cuentasBancarias.map((c) => (
        <CuentaCard key={c.id} cuenta={c} />
      ))}
    </div>
  )
}

function CuentaCard({ cuenta: c }: { cuenta: CuentaBancaria }) {
  const dif = difConciliacion(c)
  const conciliado = dif === 0
  const noConciliados = c.movimientos.filter((m) => m.estado === 'no_conciliado')

  return (
    <Card>
      <CardHeader className="gap-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
              <Landmark className="size-5" />
            </span>
            <div>
              <CardTitle className="text-base">{c.banco}</CardTitle>
              <CardDescription className="font-mono">{c.numero}</CardDescription>
            </div>
          </div>
          <Badge
            variant="outline"
            className={cn(
              'gap-1 text-[11px]',
              conciliado
                ? 'border-success/20 bg-success/10 text-success'
                : 'border-warning/30 bg-warning/10 text-warning-foreground',
            )}
          >
            {conciliado ? <CheckCircle2 className="size-3.5" /> : <AlertCircle className="size-3.5" />}
            {conciliado ? 'Conciliado' : `Diferencia ${formatMXN(Math.abs(dif), true)}`}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          <SaldoBox label="Saldo banco" valor={c.saldoBanco} />
          <SaldoBox label="Saldo libros" valor={c.saldoLibros} />
          <SaldoBox label="Diferencia" valor={dif} resaltar={!conciliado} />
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead className="text-right">Cargo</TableHead>
                <TableHead className="text-right">Abono</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {c.movimientos.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="text-sm">{fmtFecha(m.fecha)}</TableCell>
                  <TableCell>
                    <p className="text-sm font-medium">{m.descripcion}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {m.referencia}
                      {m.polizaFolio && <span> · Póliza {m.polizaFolio}</span>}
                    </p>
                  </TableCell>
                  <TableCell className="text-right text-sm tabular-nums">
                    {m.cargo > 0 ? formatMXN(m.cargo) : '—'}
                  </TableCell>
                  <TableCell className="text-right text-sm tabular-nums">
                    {m.abono > 0 ? formatMXN(m.abono) : '—'}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-[11px]',
                        m.estado === 'conciliado'
                          ? 'border-success/20 bg-success/10 text-success'
                          : 'border-warning/30 bg-warning/10 text-warning-foreground',
                      )}
                    >
                      {m.estado === 'conciliado' ? 'Conciliado' : 'Pendiente'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {noConciliados.length > 0 && (
          <div className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-2.5 text-xs text-warning-foreground">
            <AlertCircle className="size-4 shrink-0" />
            <span>
              {noConciliados.length} movimiento(s) sin partida en libros: requieren registro o
              aclaración bancaria.
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function SaldoBox({
  label,
  valor,
  resaltar,
}: {
  label: string
  valor: number
  resaltar?: boolean
}) {
  return (
    <div
      className={cn(
        'rounded-lg border bg-muted/30 p-3',
        resaltar && 'border-warning/30 bg-warning/10',
      )}
    >
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn('text-sm font-bold tabular-nums', resaltar && 'text-warning-foreground')}>
        {formatMXN(valor, true)}
      </p>
    </div>
  )
}
