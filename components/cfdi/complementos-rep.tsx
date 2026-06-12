'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  complementosPago,
  estadoCFDIMeta,
  formatMXN,
  fmtFecha,
  type ComplementoPago,
} from '@/lib/cfdi-data'
import { Wallet, Link2 } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function ComplementosRep() {
  const total = complementosPago.reduce((s, r) => s + r.monto, 0)

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent className="flex items-center gap-4 p-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            <Wallet className="size-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Pagos recibidos (REP)
            </p>
            <p className="text-lg font-bold tabular-nums">{formatMXN(total, true)}</p>
            <p className="text-[11px] text-muted-foreground">
              {complementosPago.length} complementos de pago emitidos
            </p>
          </div>
        </CardContent>
      </Card>

      {complementosPago.map((r) => (
        <RepCard key={r.id} rep={r} />
      ))}
    </div>
  )
}

function RepCard({ rep: r }: { rep: ComplementoPago }) {
  const m = estadoCFDIMeta[r.estado]
  return (
    <Card>
      <CardHeader className="gap-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">{r.cliente}</CardTitle>
            <CardDescription className="font-mono text-[11px]">{r.uuid}</CardDescription>
          </div>
          <Badge variant="outline" className={cn('text-[11px]', tono[m.tono])}>
            {m.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <DatoBox label="Fecha de pago" valor={fmtFecha(r.fechaPago)} />
          <DatoBox label="Forma de pago" valor={r.formaPago} />
          <DatoBox label="Monto del pago" valor={formatMXN(r.monto)} resaltar />
        </div>

        <div className="rounded-lg border">
          <div className="flex items-center gap-2 border-b bg-muted/30 px-3 py-2 text-xs font-medium text-muted-foreground">
            <Link2 className="size-3.5" /> Documentos relacionados
          </div>
          <div className="flex flex-col">
            {r.facturasRelacionadas.map((f, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 last:border-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{f.folio}</p>
                  <p className="font-mono text-[10px] text-muted-foreground">{f.uuidRelacionado}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <span className="text-muted-foreground">
                    Parc. <span className="font-semibold text-foreground">{f.parcialidad}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Ant. <span className="font-semibold tabular-nums text-foreground">{formatMXN(f.saldoAnterior, true)}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Insoluto{' '}
                    <span
                      className={cn(
                        'font-semibold tabular-nums',
                        f.saldoInsoluto === 0 ? 'text-success' : 'text-warning-foreground',
                      )}
                    >
                      {formatMXN(f.saldoInsoluto, true)}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DatoBox({
  label,
  valor,
  resaltar,
}: {
  label: string
  valor: string
  resaltar?: boolean
}) {
  return (
    <div className="rounded-lg border bg-muted/30 p-3">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn('text-sm font-semibold', resaltar && 'tabular-nums')}>{valor}</p>
    </div>
  )
}
