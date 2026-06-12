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
  cfdisProveedores,
  estado69BMeta,
  validacionMeta,
  formatMXN,
  fmtFecha,
  type CFDIProveedor,
} from '@/lib/cfdi-data'
import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function RecepcionProveedores() {
  const observados = cfdisProveedores.filter((c) => c.validacion !== 'validado')

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ResumenCard
          icon={ShieldCheck}
          label="Validados"
          valor={String(cfdisProveedores.filter((c) => c.validacion === 'validado').length)}
          tonoKey="success"
        />
        <ResumenCard
          icon={AlertTriangle}
          label="Observados 69-B"
          valor={String(cfdisProveedores.filter((c) => c.estado69B === 'presunto').length)}
          tonoKey="warning"
        />
        <ResumenCard
          icon={ShieldAlert}
          label="Rechazados / EFOS"
          valor={String(cfdisProveedores.filter((c) => c.validacion === 'rechazado').length)}
          tonoKey="destructive"
        />
      </div>

      {observados.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-warning-foreground">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          <span>
            {observados.length} comprobante(s) requieren atención por situación fiscal del emisor
            (lista 69-B del SAT). Verifica antes de programar el pago.
          </span>
        </div>
      )}

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">CFDI recibidos de proveedores</CardTitle>
          <CardDescription>
            Validación de estatus en el SAT y cruce contra la lista 69-B (EFOS).
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Proveedor / RFC</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Estatus SAT</TableHead>
                  <TableHead>Lista 69-B</TableHead>
                  <TableHead>Validación</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cfdisProveedores.map((c) => (
                  <ProveedorRow key={c.id} cfdi={c} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ProveedorRow({ cfdi: c }: { cfdi: CFDIProveedor }) {
  const m69 = estado69BMeta[c.estado69B]
  const mVal = validacionMeta[c.validacion]
  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-medium">{c.proveedor}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{c.rfc}</p>
        {c.observacion && (
          <p className="mt-0.5 text-[11px] text-warning-foreground">{c.observacion}</p>
        )}
      </TableCell>
      <TableCell className="text-sm">{fmtFecha(c.fecha)}</TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(c.total)}
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn('text-[11px]', c.estadoSAT === 'vigente' ? tono.success : tono.destructive)}
        >
          {c.estadoSAT === 'vigente' ? 'Vigente' : 'Cancelado'}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[m69.tono])}>
          {m69.label}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[mVal.tono])}>
          {mVal.label}
        </Badge>
      </TableCell>
    </TableRow>
  )
}

function ResumenCard({
  icon: Icon,
  label,
  valor,
  tonoKey,
}: {
  icon: typeof ShieldCheck
  label: string
  valor: string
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
        </div>
      </CardContent>
    </Card>
  )
}
