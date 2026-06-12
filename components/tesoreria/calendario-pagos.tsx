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
import { cn } from '@/lib/utils'
import {
  pagosProgramados,
  obraTesoDe,
  prioridadMeta,
  estadoPagoMeta,
  formatMXN,
  fmtFecha,
  type PagoProgramado,
  type EstadoPago,
} from '@/lib/tesoreria-data'
import { CalendarClock, AlertTriangle, ArrowUpRight } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function CalendarioPagos() {
  const [filtro, setFiltro] = useState<'todos' | EstadoPago>('todos')

  const lista = pagosProgramados
    .filter((p) => filtro === 'todos' || p.estado === filtro)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))

  const porPagar = pagosProgramados.filter((p) => p.estado !== 'pagado')
  const totalPorPagar = porPagar.reduce((s, p) => s + p.monto, 0)
  const vencidos = pagosProgramados.filter((p) => p.estado === 'vencido')
  const totalVencido = vencidos.reduce((s, p) => s + p.monto, 0)

  // Agrupar por fecha
  const grupos = lista.reduce<Record<string, PagoProgramado[]>>((acc, p) => {
    ;(acc[p.fecha] ||= []).push(p)
    return acc
  }, {})

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ResumenCard icon={ArrowUpRight} label="Total por pagar" valor={formatMXN(totalPorPagar, true)} sub={`${porPagar.length} compromisos`} tonoKey="accent" />
        <ResumenCard icon={AlertTriangle} label="Vencido" valor={formatMXN(totalVencido, true)} sub={`${vencidos.length} pagos`} tonoKey="destructive" />
        <ResumenCard icon={CalendarClock} label="Próximo pago" valor={formatMXN(porPagar[0]?.monto ?? 0, true)} sub={porPagar[0] ? fmtFecha(porPagar[0].fecha) : '—'} tonoKey="success" />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Calendario de pagos</CardTitle>
              <CardDescription>
                Compromisos programados por fecha de vencimiento, obra y prioridad.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-1">
              {(['todos', 'programado', 'autorizado', 'vencido', 'pagado'] as const).map((f) => (
                <FiltroBtn
                  key={f}
                  activo={filtro === f}
                  onClick={() => setFiltro(f)}
                  label={f === 'todos' ? 'Todos' : estadoPagoMeta[f].label}
                />
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {Object.entries(grupos).map(([fecha, pagos]) => (
            <div key={fecha} className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <CalendarClock className="size-4 text-muted-foreground" />
                <p className="text-sm font-semibold">{fmtFecha(fecha)}</p>
                <span className="text-xs text-muted-foreground">
                  {formatMXN(pagos.reduce((s, p) => s + p.monto, 0), true)}
                </span>
              </div>
              <div className="flex flex-col gap-2 border-l-2 border-border pl-3">
                {pagos.map((p) => (
                  <PagoItem key={p.id} pago={p} />
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function PagoItem({ pago: p }: { pago: PagoProgramado }) {
  const obra = obraTesoDe(p.obraId)
  const mPri = prioridadMeta[p.prioridad]
  const mEst = estadoPagoMeta[p.estado]
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
      <div className="min-w-0">
        <p className="text-sm font-semibold">{p.beneficiario}</p>
        <p className="text-xs text-muted-foreground">{p.concepto}</p>
        <div className="mt-1 flex flex-wrap items-center gap-1">
          <Badge variant="outline" className="text-[10px]">{obra?.codigo}</Badge>
          <Badge variant="outline" className="text-[10px] text-muted-foreground">{p.cuenta}</Badge>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-end gap-1">
          <Badge variant="outline" className={cn('text-[10px]', tono[mPri.tono])}>
            Prioridad {mPri.label}
          </Badge>
          <Badge variant="outline" className={cn('text-[10px]', tono[mEst.tono])}>
            {mEst.label}
          </Badge>
        </div>
        <p className="w-28 text-right text-sm font-bold tabular-nums">{formatMXN(p.monto)}</p>
      </div>
    </div>
  )
}

function ResumenCard({
  icon: Icon,
  label,
  valor,
  sub,
  tonoKey,
}: {
  icon: typeof CalendarClock
  label: string
  valor: string
  sub: string
  tonoKey: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg', tono[tonoKey])}>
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

function FiltroBtn({
  activo,
  onClick,
  label,
}: {
  activo: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
        activo ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground',
      )}
    >
      {label}
    </button>
  )
}
