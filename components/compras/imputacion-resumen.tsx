'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  proyectoDe,
  conceptoDe,
  proveedorDe,
  formatMXN,
  type Requisicion,
} from '@/lib/compras-data'
import { FolderKanban, Tag, Building2, Hash, Info } from 'lucide-react'

export function ImputacionResumen({
  requisicion,
}: {
  requisicion: Requisicion
}) {
  const proyecto = proyectoDe(requisicion.proyectoId)
  const concepto = conceptoDe(requisicion.conceptoId)
  const proveedor = requisicion.proveedorAdjudicadoId
    ? proveedorDe(requisicion.proveedorAdjudicadoId)
    : undefined

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Imputación contable de la compra
          </CardTitle>
          <CardDescription>
            Toda compra se imputa obligatoriamente a un Proyecto y un Concepto de
            obra para control de costos.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ImputCard
            icon={FolderKanban}
            label="Proyecto"
            principal={proyecto?.nombre ?? '—'}
            secundario={proyecto?.codigo}
          />
          <ImputCard
            icon={Tag}
            label="Concepto de obra"
            principal={concepto?.descripcion ?? '—'}
            secundario={concepto?.clave}
          />
          <ImputCard
            icon={Hash}
            label="Folio de requisición"
            principal={requisicion.folio}
            secundario={requisicion.ocFolio ?? 'Sin OC aún'}
          />
          <ImputCard
            icon={Building2}
            label="Proveedor"
            principal={proveedor?.razonSocial ?? 'Sin adjudicar'}
            secundario={proveedor?.rfc}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Distribución del importe</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Monto estimado</span>
            <span className="font-semibold tabular-nums">
              {formatMXN(requisicion.montoEstimado)}
            </span>
          </div>
          <Separator />
          <div className="flex items-start gap-2 rounded-lg border bg-muted/30 p-3">
            <Info className="mt-0.5 size-4 shrink-0 text-accent" />
            <p className="text-xs text-muted-foreground">
              El importe se afectará en su totalidad a{' '}
              <span className="font-medium text-foreground">
                {concepto?.clave}
              </span>{' '}
              del proyecto{' '}
              <span className="font-medium text-foreground">
                {proyecto?.codigo}
              </span>
              . La recepción en almacén genera la afectación real al costo del
              concepto; la factura concilia contra la orden de compra.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="gap-1">
              <FolderKanban className="size-3" /> {proyecto?.codigo}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Tag className="size-3" /> {concepto?.clave}
            </Badge>
            <Badge
              variant="outline"
              className="gap-1 border-success/20 bg-success/10 text-success"
            >
              Centro de costo activo
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ImputCard({
  icon: Icon,
  label,
  principal,
  secundario,
}: {
  icon: typeof FolderKanban
  label: string
  principal: string
  secundario?: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="truncate text-sm font-semibold">{principal}</p>
        {secundario && (
          <p className="truncate text-xs text-muted-foreground">{secundario}</p>
        )}
      </div>
    </div>
  )
}
