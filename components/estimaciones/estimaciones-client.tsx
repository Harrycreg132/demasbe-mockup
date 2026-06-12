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
  estimaciones,
  calcularCaratula,
  estadoFlujoMeta,
  cfdiMeta,
  formatMXN,
  fmtFecha,
  type Estimacion,
} from '@/lib/estimaciones-data'
import { EstimacionCaratula } from '@/components/estimaciones/estimacion-caratula'
import { EstimacionGeneradores } from '@/components/estimaciones/estimacion-generadores'
import { FlujoAutorizacion } from '@/components/estimaciones/flujo-autorizacion'
import { GeneradorEstimacion } from '@/components/estimaciones/generador-estimacion'

const tonoBadge: Record<string, string> = {
  muted: 'bg-muted text-muted-foreground border-border',
  accent: 'bg-accent/10 text-accent border-accent/20',
  primary: 'bg-secondary text-primary border-primary/20',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/15 text-warning-foreground border-warning/30',
  destructive: 'bg-destructive/10 text-destructive border-destructive/20',
}

export function EstimacionesClient() {
  const [seleccionId, setSeleccionId] = useState(estimaciones[0].id)
  const [tab, setTab] = useState('caratula')
  const [generadorOpen, setGeneradorOpen] = useState(false)

  const seleccion =
    estimaciones.find((e) => e.id === seleccionId) ?? estimaciones[0]

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Obra', href: '/proyectos' },
          { label: 'Estimaciones y Facturación' },
        ]}
        title="Estimaciones y Facturación de Obra"
        description={'Gasoducto Ramal Norte 36" · Contrato DEMASBE-2025-014'}
        action={
          <Button size="sm" onClick={() => setGeneradorOpen(true)}>
            <Plus className="size-4" /> Generar estimación
          </Button>
        }
      />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6 lg:flex-row">
        {/* Lista de estimaciones */}
        <aside className="flex w-full shrink-0 flex-col gap-2 lg:w-80">
          <h2 className="px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Estimaciones del periodo
          </h2>
          {estimaciones.map((e) => (
            <EstimacionItem
              key={e.id}
              estimacion={e}
              activo={e.id === seleccionId}
              onSelect={() => {
                setSeleccionId(e.id)
                setTab('caratula')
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
            <EstadoBadge estado={seleccion.estado} />
            <CfdiBadge estimacion={seleccion} />
            <span className="ml-auto text-sm text-muted-foreground">
              {fmtFecha(seleccion.periodoInicio)} — {fmtFecha(seleccion.periodoFin)}
            </span>
          </div>

          <Tabs value={tab} onValueChange={setTab} className="gap-4">
            <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
              <TabsTrigger value="caratula">Carátula</TabsTrigger>
              <TabsTrigger value="generadores">
                Generadores y soporte
              </TabsTrigger>
              <TabsTrigger value="flujo">Autorización y CFDI</TabsTrigger>
            </TabsList>

            <TabsContent value="caratula" className="mt-0">
              <EstimacionCaratula estimacion={seleccion} />
            </TabsContent>
            <TabsContent value="generadores" className="mt-0">
              <EstimacionGeneradores estimacion={seleccion} />
            </TabsContent>
            <TabsContent value="flujo" className="mt-0">
              <FlujoAutorizacion estimacion={seleccion} />
            </TabsContent>
          </Tabs>
        </section>
      </div>

      <GeneradorEstimacion open={generadorOpen} onOpenChange={setGeneradorOpen} />
    </>
  )
}

function EstimacionItem({
  estimacion,
  activo,
  onSelect,
}: {
  estimacion: Estimacion
  activo: boolean
  onSelect: () => void
}) {
  const calc = calcularCaratula(estimacion)
  return (
    <button type="button" onClick={onSelect} className="text-left">
      <Card
        className={cn(
          'gap-0 py-0 transition-colors hover:border-primary/40',
          activo && 'border-primary ring-1 ring-primary/20',
        )}
      >
        <CardContent className="flex items-center gap-3 p-3">
          <span
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-md',
              activo ? 'bg-primary text-primary-foreground' : 'bg-secondary text-primary',
            )}
          >
            <FileText className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-semibold">
                Estimación {estimacion.numero}
              </span>
              <span className="shrink-0 text-sm font-semibold tabular-nums">
                {formatMXN(calc.total, true)}
              </span>
            </div>
            <p className="truncate text-xs text-muted-foreground">
              {fmtFecha(estimacion.periodoFin)} · {estimacion.elaboradaPor}
            </p>
            <div className="mt-1.5">
              <EstadoBadge estado={estimacion.estado} small />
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

function EstadoBadge({
  estado,
  small,
}: {
  estado: Estimacion['estado']
  small?: boolean
}) {
  const meta = estadoFlujoMeta[estado]
  return (
    <Badge
      variant="outline"
      className={cn(tonoBadge[meta.tono], small && 'text-[11px]')}
    >
      {meta.label}
    </Badge>
  )
}

function CfdiBadge({ estimacion }: { estimacion: Estimacion }) {
  if (estimacion.cfdi.estado === 'no_generado') return null
  const meta = cfdiMeta[estimacion.cfdi.estado]
  return (
    <Badge variant="outline" className={tonoBadge[meta.tono]}>
      {meta.label}
    </Badge>
  )
}
