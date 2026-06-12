'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Plus, FileText, ChevronRight } from 'lucide-react'
import {
  requisiciones,
  proyectoDe,
  conceptoDe,
  pasosProcura,
  indicePaso,
  formatMXN,
  fmtFecha,
  type Requisicion,
} from '@/lib/compras-data'
import { FlujoProcura } from '@/components/compras/flujo-procura'
import { CuadroComparativo } from '@/components/compras/cuadro-comparativo'
import { ImputacionResumen } from '@/components/compras/imputacion-resumen'
import { CatalogoProveedores } from '@/components/compras/catalogo-proveedores'

const tonoBadge: Record<string, string> = {
  muted: 'bg-muted text-muted-foreground border-border',
  accent: 'bg-accent/10 text-accent border-accent/20',
  primary: 'bg-secondary text-primary border-primary/20',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/15 text-warning-foreground border-warning/30',
  destructive: 'bg-destructive/10 text-destructive border-destructive/20',
}

export function ComprasClient() {
  const [vista, setVista] = useState<'flujo' | 'proveedores'>('flujo')
  const [seleccionId, setSeleccionId] = useState(requisiciones[0].id)
  const [tab, setTab] = useState('flujo')

  const seleccion =
    requisiciones.find((r) => r.id === seleccionId) ?? requisiciones[0]

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Suministro', href: '/compras' },
          { label: 'Compras / Procura' },
        ]}
        title="Compras / Procura"
        description="Flujo requisición → cotización → OC → recepción → factura → pago"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nueva requisición
          </Button>
        }
      />

      <div className="border-b px-4 sm:px-6">
        <div className="flex gap-1">
          <ViewTab
            active={vista === 'flujo'}
            onClick={() => setVista('flujo')}
            label="Procura"
          />
          <ViewTab
            active={vista === 'proveedores'}
            onClick={() => setVista('proveedores')}
            label="Catálogo de proveedores"
          />
        </div>
      </div>

      {vista === 'proveedores' ? (
        <div className="flex-1 p-4 sm:p-6">
          <CatalogoProveedores />
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6 lg:flex-row">
          {/* Lista de requisiciones */}
          <aside className="flex w-full shrink-0 flex-col gap-2 lg:w-80">
            <h2 className="px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Requisiciones activas
            </h2>
            {requisiciones.map((r) => (
              <RequisicionItem
                key={r.id}
                requisicion={r}
                activo={r.id === seleccionId}
                onSelect={() => {
                  setSeleccionId(r.id)
                  setTab('flujo')
                }}
              />
            ))}
          </aside>

          {/* Detalle */}
          <section className="min-w-0 flex-1">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold tracking-tight">
                {seleccion.folio}
              </h2>
              <PasoBadge requisicion={seleccion} />
              <span className="ml-auto text-sm text-muted-foreground">
                {fmtFecha(seleccion.fechaSolicitud)} · {seleccion.solicitante}
              </span>
            </div>

            <Tabs value={tab} onValueChange={setTab} className="gap-4">
              <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
                <TabsTrigger value="flujo">Flujo de procura</TabsTrigger>
                <TabsTrigger value="comparativo">
                  Cuadro comparativo
                </TabsTrigger>
                <TabsTrigger value="imputacion">Imputación</TabsTrigger>
              </TabsList>

              <TabsContent value="flujo" className="mt-0">
                <FlujoProcura requisicion={seleccion} />
              </TabsContent>
              <TabsContent value="comparativo" className="mt-0">
                <CuadroComparativo requisicion={seleccion} />
              </TabsContent>
              <TabsContent value="imputacion" className="mt-0">
                <ImputacionResumen requisicion={seleccion} />
              </TabsContent>
            </Tabs>
          </section>
        </div>
      )}
    </>
  )
}

function ViewTab({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        '-mb-px border-b-2 px-3 py-3 text-sm font-medium transition-colors',
        active
          ? 'border-primary text-primary'
          : 'border-transparent text-muted-foreground hover:text-foreground',
      )}
    >
      {label}
    </button>
  )
}

function RequisicionItem({
  requisicion,
  activo,
  onSelect,
}: {
  requisicion: Requisicion
  activo: boolean
  onSelect: () => void
}) {
  const proyecto = proyectoDe(requisicion.proyectoId)
  return (
    <button type="button" onClick={onSelect} className="text-left">
      <Card
        className={cn(
          'gap-0 py-0 transition-colors hover:border-primary/40',
          activo && 'border-primary ring-1 ring-primary/20',
        )}
      >
        <CardContent className="flex items-start gap-3 p-3">
          <span
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-md',
              activo
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-primary',
            )}
          >
            <FileText className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-semibold">
                {requisicion.folio}
              </span>
              <span className="shrink-0 text-sm font-semibold tabular-nums">
                {formatMXN(requisicion.montoEstimado, true)}
              </span>
            </div>
            <p className="line-clamp-1 text-xs text-muted-foreground">
              {requisicion.descripcion}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              {proyecto?.nombre}
            </p>
            <div className="mt-1.5">
              <PasoBadge requisicion={requisicion} small />
            </div>
          </div>
          <ChevronRight
            className={cn(
              'size-4 shrink-0 text-muted-foreground',
              activo && 'text-primary',
            )}
          />
        </CardContent>
      </Card>
    </button>
  )
}

function PasoBadge({
  requisicion,
  small,
}: {
  requisicion: Requisicion
  small?: boolean
}) {
  const paso = pasosProcura.find((p) => p.key === requisicion.pasoActual)!
  const idx = indicePaso(requisicion.pasoActual)
  const tono =
    requisicion.pasoActual === 'pago'
      ? 'success'
      : requisicion.pasoActual === 'requisicion'
        ? 'muted'
        : 'accent'
  return (
    <Badge
      variant="outline"
      className={cn(tonoBadge[tono], small && 'text-[11px]')}
    >
      {idx + 1}/{pasosProcura.length} · {paso.label}
    </Badge>
  )
}
