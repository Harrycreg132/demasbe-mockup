'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import {
  proveedores,
  scoreGlobal,
  opinion32DMeta,
  estatus69BMeta,
  formatMXN,
  fmtFecha,
  type Proveedor,
} from '@/lib/compras-data'
import {
  Building2,
  ShieldCheck,
  ShieldAlert,
  FileCheck2,
  Star,
  Package,
  TriangleAlert,
} from 'lucide-react'

const tono: Record<string, string> = {
  muted: 'border-border bg-muted text-muted-foreground',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function CatalogoProveedores() {
  const conAlerta = proveedores.filter(
    (p) => estatus69BMeta[p.estatus69B].alerta,
  )

  return (
    <div className="flex flex-col gap-4">
      {/* Resumen / alertas 69-B */}
      {conAlerta.length > 0 && (
        <Card className="border-warning/30 bg-warning/5">
          <CardContent className="flex items-start gap-3 p-4">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warning-foreground" />
            <div>
              <p className="text-sm font-semibold text-warning-foreground">
                {conAlerta.length} proveedor(es) con coincidencia en lista 69-B
                del SAT
              </p>
              <p className="text-xs text-muted-foreground">
                Revisa antes de adjudicar: operaciones con EFOS (Empresas que
                Facturan Operaciones Simuladas) pueden no ser deducibles.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {proveedores.map((p) => (
          <ProveedorCard key={p.id} proveedor={p} />
        ))}
      </div>
    </div>
  )
}

function ProveedorCard({ proveedor: p }: { proveedor: Proveedor }) {
  const [abierto, setAbierto] = useState(false)
  const global = scoreGlobal(p)
  const meta32 = opinion32DMeta[p.opinion32D]
  const meta69 = estatus69BMeta[p.estatus69B]

  const scoreColor =
    global >= 85
      ? 'text-success'
      : global >= 70
        ? 'text-accent'
        : 'text-warning-foreground'

  return (
    <Card className={cn(meta69.alerta && p.estatus69B === 'definitivo' && 'border-destructive/30')}>
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <Building2 className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base leading-tight">
            {p.razonSocial}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {p.rfc} · {p.giro}
          </p>
        </div>
        <div className="text-right">
          <div className={cn('flex items-center gap-1 text-xl font-bold', scoreColor)}>
            <Star className="size-4 fill-current" />
            {global}
          </div>
          <p className="text-[11px] text-muted-foreground">Score global</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Cumplimiento fiscal */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className={cn('gap-1', tono[meta32.tono])}>
            <FileCheck2 className="size-3" /> 32-D: {meta32.label}
          </Badge>
          <Badge
            variant="outline"
            className={cn(
              'gap-1',
              tono[meta69.tono],
            )}
          >
            {meta69.alerta ? (
              <ShieldAlert className="size-3" />
            ) : (
              <ShieldCheck className="size-3" />
            )}
            {meta69.label}
          </Badge>
        </div>

        {/* Scorecard */}
        <div className="flex flex-col gap-2.5">
          <ScoreLinea label="Calidad" valor={p.scoreCalidad} />
          <ScoreLinea label="Entrega a tiempo" valor={p.scoreEntrega} />
          <ScoreLinea label="Precio" valor={p.scorePrecio} />
          <ScoreLinea label="Documental" valor={p.scoreDocumental} />
        </div>

        <Separator />

        {/* Métricas */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Package className="size-4 text-muted-foreground" />
            <div>
              <p className="font-semibold tabular-nums">{p.ordenesTotales}</p>
              <p className="text-[11px] text-muted-foreground">Órdenes</p>
            </div>
          </div>
          <div>
            <p className="font-semibold tabular-nums">
              {formatMXN(p.montoAcumulado, true)}
            </p>
            <p className="text-[11px] text-muted-foreground">Monto acumulado</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          className="text-left text-xs font-medium text-primary hover:underline"
        >
          {abierto ? 'Ocultar' : 'Ver'} detalle de opinión 32-D
        </button>
        {abierto && (
          <div className="rounded-lg border bg-muted/30 p-3 text-xs">
            <p>
              <span className="text-muted-foreground">
                Última consulta de opinión de cumplimiento (32-D):
              </span>{' '}
              <span className="font-medium">{fmtFecha(p.fecha32D)}</span>
            </p>
            <p className="mt-1 text-muted-foreground">
              {p.opinion32D === 'positiva' &&
                'El proveedor está al corriente en sus obligaciones fiscales.'}
              {p.opinion32D === 'sin_obligaciones' &&
                'Sin obligaciones pendientes en el periodo consultado.'}
              {p.opinion32D === 'negativa' &&
                'Existen créditos fiscales firmes o no garantizados. Requiere revisión de tesorería.'}
              {p.opinion32D === 'no_localizado' &&
                'El RFC no fue localizado o el domicilio es no localizado ante el SAT.'}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ScoreLinea({ label, valor }: { label: string; valor: number }) {
  const indicador =
    valor >= 85
      ? 'bg-success'
      : valor >= 70
        ? 'bg-accent'
        : valor >= 50
          ? 'bg-warning'
          : 'bg-destructive'
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 shrink-0 text-xs text-muted-foreground">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn('h-full rounded-full transition-all', indicador)}
          style={{ width: `${valor}%` }}
        />
      </div>
      <span className="w-8 shrink-0 text-right text-xs font-semibold tabular-nums">
        {valor}
      </span>
    </div>
  )
}
