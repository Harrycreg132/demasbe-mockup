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
  polizas,
  centroDe,
  tipoPolizaMeta,
  estadoPolizaMeta,
  totalCargos,
  totalAbonos,
  formatMXN,
  fmtFecha,
  type Poliza,
  type TipoPoliza,
} from '@/lib/contabilidad-data'
import { ChevronDown, ScrollText, Building2 } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function PolizasObra() {
  const [filtro, setFiltro] = useState<'todas' | TipoPoliza>('todas')
  const lista = polizas
    .filter((p) => filtro === 'todas' || p.tipo === filtro)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Pólizas contables</CardTitle>
              <CardDescription>
                Cada asiento se imputa a un centro de costo por obra.
              </CardDescription>
            </div>
            <div className="flex gap-1">
              {(['todas', 'ingreso', 'egreso', 'diario'] as const).map((f) => (
                <FiltroBtn
                  key={f}
                  activo={filtro === f}
                  onClick={() => setFiltro(f)}
                  label={f === 'todas' ? 'Todas' : tipoPolizaMeta[f].label}
                />
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2.5">
          {lista.map((p) => (
            <PolizaItem key={p.id} poliza={p} />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function PolizaItem({ poliza: p }: { poliza: Poliza }) {
  const [abierto, setAbierto] = useState(false)
  const cargos = totalCargos(p)
  const abonos = totalAbonos(p)
  const tipoM = tipoPolizaMeta[p.tipo]
  const estadoM = estadoPolizaMeta[p.estado]

  return (
    <div className="rounded-lg border">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        className="flex w-full items-center gap-3 p-3 text-left"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <ScrollText className="size-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-sm font-semibold">
            {p.folio}
            <Badge variant="outline" className={cn('px-1.5 py-0 text-[10px]', tono[tipoM.tono])}>
              {tipoM.label}
            </Badge>
          </p>
          <p className="truncate text-xs text-muted-foreground">{p.concepto}</p>
        </div>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-bold tabular-nums">{formatMXN(cargos, true)}</p>
          <p className="text-[11px] text-muted-foreground">{fmtFecha(p.fecha)}</p>
        </div>
        <Badge variant="outline" className={cn('shrink-0 text-[11px]', tono[estadoM.tono])}>
          {estadoM.label}
        </Badge>
        <ChevronDown
          className={cn('size-4 shrink-0 text-muted-foreground transition-transform', abierto && 'rotate-180')}
        />
      </button>

      {abierto && (
        <div className="border-t px-3 pb-3 pt-2">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cuenta</TableHead>
                  <TableHead>Centro de costo</TableHead>
                  <TableHead className="text-right">Cargo</TableHead>
                  <TableHead className="text-right">Abono</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {p.asientos.map((a, i) => {
                  const cc = centroDe(a.centroId)
                  return (
                    <TableRow key={i}>
                      <TableCell>
                        <p className="text-sm font-medium">{a.cuenta}</p>
                        <p className="text-[11px] text-muted-foreground">{a.nombre}</p>
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1.5 text-sm">
                          <Building2 className="size-3.5 text-muted-foreground" />
                          {cc?.codigo}
                          <span className="hidden text-muted-foreground md:inline">· {cc?.nombre}</span>
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {a.cargo > 0 ? formatMXN(a.cargo) : '—'}
                      </TableCell>
                      <TableCell className="text-right text-sm tabular-nums">
                        {a.abono > 0 ? formatMXN(a.abono) : '—'}
                      </TableCell>
                    </TableRow>
                  )
                })}
                <TableRow className="border-t-2">
                  <TableCell colSpan={2} className="text-sm font-semibold">
                    Sumas iguales
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(cargos)}
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(abonos)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </div>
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
