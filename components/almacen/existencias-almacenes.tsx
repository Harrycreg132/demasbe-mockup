'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  almacenes,
  materiales,
  formatMXN,
  fmt2,
  type Almacen,
} from '@/lib/almacen-data'
import { Warehouse, Building, MapPin, User, AlertTriangle } from 'lucide-react'

export function ExistenciasAlmacenes() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {almacenes.map((a) => (
        <AlmacenCard key={a.id} almacen={a} />
      ))}
    </div>
  )
}

function AlmacenCard({ almacen: a }: { almacen: Almacen }) {
  const items = materiales.filter((m) => m.almacenId === a.id)
  const valor = items.reduce((s, m) => s + m.stock * m.costoUnitario, 0)
  const bajoMinimo = items.filter((m) => m.stock < m.stockMinimo)
  const esCentral = a.tipo === 'central'

  return (
    <Card>
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-md',
            esCentral
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-primary',
          )}
        >
          {esCentral ? <Building className="size-5" /> : <Warehouse className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base leading-tight">{a.nombre}</CardTitle>
          <p className="text-xs text-muted-foreground">{a.codigo}</p>
        </div>
        <Badge
          variant="outline"
          className={cn(
            esCentral
              ? 'border-primary/20 bg-secondary text-primary'
              : 'border-accent/20 bg-accent/10 text-accent',
          )}
        >
          {esCentral ? 'Central' : 'Obra'}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {a.ubicacion}
          </span>
          <span className="flex items-center gap-1.5">
            <User className="size-3.5" /> {a.responsable}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-3">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Valor existencias
            </p>
            <p className="text-base font-bold tabular-nums">
              {formatMXN(valor, true)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              SKUs
            </p>
            <p className="text-base font-bold tabular-nums">{items.length}</p>
          </div>
        </div>

        {bajoMinimo.length > 0 && (
          <div className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-2.5 text-xs text-warning-foreground">
            <AlertTriangle className="size-4 shrink-0" />
            <span>
              {bajoMinimo.length} material(es) bajo el mínimo:{' '}
              {bajoMinimo.map((m) => m.sku).join(', ')}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          {items.map((m) => {
            const bajo = m.stock < m.stockMinimo
            return (
              <div
                key={m.id}
                className="flex items-center justify-between gap-2 border-b border-border/50 pb-1.5 text-sm last:border-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 truncate font-medium">
                    {m.descripcion}
                    {m.critico && (
                      <Badge
                        variant="outline"
                        className="border-destructive/20 bg-destructive/10 px-1 py-0 text-[10px] text-destructive"
                      >
                        Crítico
                      </Badge>
                    )}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{m.sku}</p>
                </div>
                <span
                  className={cn(
                    'shrink-0 text-right text-sm font-semibold tabular-nums',
                    bajo && 'text-warning-foreground',
                  )}
                >
                  {fmt2(m.stock)} {m.unidad}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
