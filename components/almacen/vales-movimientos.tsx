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
  vales,
  valeTonoTipo,
  almacenDe,
  materialDe,
  proyectoDe,
  conceptoDe,
  frenteDe,
  loteDe,
  formatMXN,
  fmt2,
  fmtFecha,
  type Vale,
  type TipoVale,
} from '@/lib/almacen-data'
import { ArrowDownToLine, ArrowUpFromLine, FileText } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
}

export function ValesMovimientos() {
  const [filtro, setFiltro] = useState<'todos' | TipoVale>('todos')

  const lista = vales
    .filter((v) => filtro === 'todos' || v.tipo === filtro)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))

  const entradas = vales.filter((v) => v.tipo === 'entrada')
  const salidas = vales.filter((v) => v.tipo === 'salida')
  const totalEntradas = entradas.reduce((s, v) => s + v.cantidad * v.costoUnitario, 0)
  const totalSalidas = salidas.reduce((s, v) => s + v.cantidad * v.costoUnitario, 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ResumenCard
          icon={ArrowDownToLine}
          label="Entradas"
          conteo={entradas.length}
          monto={totalEntradas}
          tono="success"
        />
        <ResumenCard
          icon={ArrowUpFromLine}
          label="Salidas"
          conteo={salidas.length}
          monto={totalSalidas}
          tono="accent"
        />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Vales de almacén</CardTitle>
              <CardDescription>
                Cada movimiento se imputa a proyecto, concepto y frente de obra.
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <FiltroBtn activo={filtro === 'todos'} onClick={() => setFiltro('todos')} label="Todos" />
              <FiltroBtn activo={filtro === 'entrada'} onClick={() => setFiltro('entrada')} label="Entradas" />
              <FiltroBtn activo={filtro === 'salida'} onClick={() => setFiltro('salida')} label="Salidas" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vale</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Almacén</TableHead>
                  <TableHead>Imputación</TableHead>
                  <TableHead className="text-right">Cantidad</TableHead>
                  <TableHead className="text-right">Importe</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lista.map((v) => (
                  <ValeRow key={v.id} vale={v} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ValeRow({ vale: v }: { vale: Vale }) {
  const material = materialDe(v.materialId)
  const almacen = almacenDe(v.almacenId)
  const proyecto = proyectoDe(v.proyectoId)
  const concepto = conceptoDe(v.conceptoId)
  const frente = frenteDe(v.frenteId)
  const lote = loteDe(v.loteId)
  const esEntrada = v.tipo === 'entrada'

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex size-7 shrink-0 items-center justify-center rounded-md',
              esEntrada ? tono.success : tono.accent,
            )}
          >
            {esEntrada ? (
              <ArrowDownToLine className="size-3.5" />
            ) : (
              <ArrowUpFromLine className="size-3.5" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{v.folio}</p>
            <p className="text-[11px] text-muted-foreground">{fmtFecha(v.fecha)}</p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <p className="text-sm font-medium">{material?.descripcion}</p>
        <p className="text-[11px] text-muted-foreground">
          {material?.sku}
          {lote && <span> · {lote.folioLote}</span>}
        </p>
      </TableCell>
      <TableCell>
        <p className="text-sm">{almacen?.codigo}</p>
        <p className="text-[11px] text-muted-foreground">{v.referencia}</p>
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          <Badge variant="outline" className="text-[11px]">
            {proyecto?.codigo}
          </Badge>
          <Badge variant="outline" className="text-[11px]">
            {concepto?.clave}
          </Badge>
          {frente && (
            <Badge variant="outline" className="border-accent/20 bg-accent/10 text-[11px] text-accent">
              {frente.nombre}
            </Badge>
          )}
        </div>
      </TableCell>
      <TableCell className="text-right">
        <span className="text-sm font-semibold tabular-nums">
          {fmt2(v.cantidad)}
        </span>
        <span className="ml-1 text-[11px] text-muted-foreground">
          {material?.unidad}
        </span>
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(v.cantidad * v.costoUnitario, true)}
      </TableCell>
    </TableRow>
  )
}

function ResumenCard({
  icon: Icon,
  label,
  conteo,
  monto,
  tono: t,
}: {
  icon: typeof FileText
  label: string
  conteo: number
  monto: number
  tono: 'success' | 'accent'
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{formatMXN(monto, true)}</p>
          <p className="text-[11px] text-muted-foreground">{conteo} vales registrados</p>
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
        activo
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted text-muted-foreground hover:text-foreground',
      )}
    >
      {label}
    </button>
  )
}
