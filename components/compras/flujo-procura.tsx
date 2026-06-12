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
import { cn } from '@/lib/utils'
import {
  pasosProcura,
  faseDePaso,
  indicePaso,
  proyectoDe,
  conceptoDe,
  proveedorDe,
  formatMXN,
  fmtFecha,
  type Requisicion,
  type PasoProcura,
  type FaseEstado,
} from '@/lib/compras-data'
import {
  ClipboardList,
  FileSearch,
  ShoppingCart,
  PackageCheck,
  ReceiptText,
  Banknote,
  Check,
} from 'lucide-react'

const pasoIcono: Record<PasoProcura, typeof ClipboardList> = {
  requisicion: ClipboardList,
  cotizacion: FileSearch,
  orden: ShoppingCart,
  recepcion: PackageCheck,
  factura: ReceiptText,
  pago: Banknote,
}

export function FlujoProcura({ requisicion }: { requisicion: Requisicion }) {
  const proyecto = proyectoDe(requisicion.proyectoId)
  const concepto = conceptoDe(requisicion.conceptoId)
  const proveedor = requisicion.proveedorAdjudicadoId
    ? proveedorDe(requisicion.proveedorAdjudicadoId)
    : undefined

  return (
    <div className="flex flex-col gap-4">
      {/* Stepper */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Flujo de procura</CardTitle>
          <CardDescription>
            Requisición → Cotización → Orden de compra → Recepción → Factura →
            Pago.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="flex flex-col gap-0 lg:flex-row lg:items-start">
            {pasosProcura.map((paso, i) => {
              const fase = faseDePaso(requisicion.pasoActual, paso.key)
              const Icon = pasoIcono[paso.key]
              return (
                <li
                  key={paso.key}
                  className="flex flex-1 gap-3 lg:flex-col lg:items-center lg:text-center"
                >
                  <div className="flex flex-col items-center lg:w-full lg:flex-row">
                    <span
                      className={cn(
                        'hidden h-0.5 flex-1 lg:block',
                        i === 0
                          ? 'opacity-0'
                          : fase === 'pendiente'
                            ? 'bg-border'
                            : 'bg-primary',
                      )}
                    />
                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-full border-2',
                        fase === 'completado' &&
                          'border-success bg-success text-success-foreground',
                        fase === 'activo' &&
                          'border-accent bg-accent/10 text-accent',
                        fase === 'pendiente' &&
                          'border-border bg-muted text-muted-foreground',
                      )}
                    >
                      {fase === 'completado' ? (
                        <Check className="size-5" />
                      ) : (
                        <Icon className="size-5" />
                      )}
                    </span>
                    <span
                      className={cn(
                        'hidden h-0.5 flex-1 lg:block',
                        i === pasosProcura.length - 1
                          ? 'opacity-0'
                          : fase === 'completado'
                            ? 'bg-primary'
                            : 'bg-border',
                      )}
                    />
                    {i < pasosProcura.length - 1 && (
                      <span
                        className={cn(
                          'my-1 h-7 w-0.5 lg:hidden',
                          fase === 'completado' ? 'bg-primary' : 'bg-border',
                        )}
                      />
                    )}
                  </div>
                  <div className="pb-4 lg:mt-2 lg:pb-0">
                    <div className="flex items-center gap-2 lg:justify-center">
                      <p className="text-sm font-semibold">{paso.label}</p>
                      <FaseBadge fase={fase} />
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {paso.descripcion}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Datos de la requisición */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Datos de la requisición</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2.5 text-sm">
            <Dato label="Descripción" valor={requisicion.descripcion} />
            <Separator />
            <Dato label="Proyecto" valor={proyecto?.nombre ?? '—'} />
            <Dato
              label="Concepto"
              valor={
                concepto ? `${concepto.clave} · ${concepto.descripcion}` : '—'
              }
            />
            <Separator />
            <Dato label="Solicitante" valor={requisicion.solicitante} />
            <Dato
              label="Fecha de solicitud"
              valor={fmtFecha(requisicion.fechaSolicitud)}
            />
            <Dato
              label="Monto estimado"
              valor={formatMXN(requisicion.montoEstimado)}
              fuerte
            />
            {requisicion.ocFolio && (
              <>
                <Separator />
                <Dato label="Orden de compra" valor={requisicion.ocFolio} />
                {proveedor && (
                  <Dato label="Proveedor adjudicado" valor={proveedor.razonSocial} />
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Bitácora */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bitácora del proceso</CardTitle>
            <CardDescription>
              Trazabilidad de cada etapa del flujo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="flex flex-col gap-0">
              {requisicion.bitacora.map((b, i) => {
                const paso = pasosProcura.find((p) => p.key === b.paso)!
                const ultimo = i === requisicion.bitacora.length - 1
                return (
                  <li key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-success/30 bg-success/10 text-success">
                        <Check className="size-3.5" />
                      </span>
                      {!ultimo && <span className="my-1 w-0.5 flex-1 bg-border" />}
                    </div>
                    <div className={cn('min-w-0', !ultimo && 'pb-4')}>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium">{paso.label}</p>
                        <span className="text-xs text-muted-foreground">
                          {fmtFecha(b.fecha)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{b.nota}</p>
                      <p className="text-[11px] text-muted-foreground/70">
                        {b.usuario}
                      </p>
                    </div>
                  </li>
                )
              })}
              {/* Paso en curso pendiente de cerrar */}
              {indicePaso(requisicion.pasoActual) >=
                requisicion.bitacora.length && (
                <li className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="size-7 shrink-0 rounded-full border-2 border-dashed border-accent/40 bg-accent/5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-accent">
                      {
                        pasosProcura.find(
                          (p) => p.key === requisicion.pasoActual,
                        )?.label
                      }
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Etapa en curso.
                    </p>
                  </div>
                </li>
              )}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function FaseBadge({ fase }: { fase: FaseEstado }) {
  const map = {
    completado: {
      label: 'Completado',
      cls: 'border-success/20 bg-success/10 text-success',
    },
    activo: { label: 'En curso', cls: 'border-accent/20 bg-accent/10 text-accent' },
    pendiente: {
      label: 'Pendiente',
      cls: 'border-border bg-muted text-muted-foreground',
    },
  }
  const m = map[fase]
  return (
    <Badge variant="outline" className={cn('text-[10px]', m.cls)}>
      {m.label}
    </Badge>
  )
}

function Dato({
  label,
  valor,
  fuerte,
}: {
  label: string
  valor: string
  fuerte?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span
        className={cn(
          'text-right',
          fuerte ? 'font-semibold tabular-nums' : 'font-medium',
        )}
      >
        {valor}
      </span>
    </div>
  )
}
