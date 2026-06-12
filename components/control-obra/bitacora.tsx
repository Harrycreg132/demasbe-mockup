'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  FileSignature,
  Plus,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import {
  bitacora,
  frenteNombre,
  fmtFechaLarga,
  type ClimaTurno,
} from '@/lib/control-obra-data'

const climaMap: Record<
  ClimaTurno,
  { label: string; icon: typeof Sun }
> = {
  despejado: { label: 'Despejado', icon: Sun },
  nublado: { label: 'Nublado', icon: Cloud },
  lluvia: { label: 'Lluvia', icon: CloudRain },
  parcial: { label: 'Parcialmente nublado', icon: CloudSun },
}

export function Bitacora() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Reportes diarios de obra firmados electrónicamente por residencia.
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            toast.info('Nuevo reporte diario', {
              description: 'Abriendo formato RDO en blanco.',
            })
          }
        >
          <Plus className="size-4" /> Nuevo reporte
        </Button>
      </div>

      {bitacora.map((e) => {
        const clima = climaMap[e.clima]
        const ClimaIcon = clima.icon
        return (
          <Card key={e.id}>
            <CardHeader className="gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CardTitle className="font-mono text-sm">{e.folio}</CardTitle>
                  {e.firmado ? (
                    <Badge
                      variant="outline"
                      className="gap-1 border-success/20 bg-success/10 text-[11px] text-success"
                    >
                      <CheckCircle2 className="size-3" /> Firmado
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="gap-1 border-accent/20 bg-accent/10 text-[11px] text-accent"
                    >
                      <FileSignature className="size-3" /> Por firmar
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground capitalize">
                  {fmtFechaLarga(e.fecha)}
                </span>
              </div>
              <CardDescription>{frenteNombre(e.frenteId)}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {/* Métricas del turno */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Metric
                  icon={ClimaIcon}
                  label="Clima"
                  value={clima.label}
                />
                <Metric
                  icon={Sun}
                  label="Temperatura"
                  value={`${e.tempC} °C`}
                />
                <Metric
                  icon={Users}
                  label="Personal"
                  value={`${e.personal}`}
                />
                <Metric
                  icon={Clock}
                  label="Horas efectivas"
                  value={`${e.horasEfectivas} h`}
                />
              </div>

              <Separator />

              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Actividades ejecutadas
                </span>
                <p className="text-sm leading-relaxed">{e.actividades}</p>
              </div>

              {e.incidencias && (
                <div className="flex items-start gap-2 rounded-lg border border-accent/20 bg-accent/5 p-3">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-accent" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-accent">
                      Incidencias
                    </span>
                    <p className="text-sm leading-relaxed">{e.incidencias}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Registró: {e.registradoPor}
                </span>
                {!e.firmado && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 text-primary"
                    onClick={() =>
                      toast.success('Reporte firmado', {
                        description: `${e.folio} firmado electrónicamente.`,
                      })
                    }
                  >
                    <FileSignature className="size-4" /> Firmar
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Sun
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg border bg-card p-2.5">
      <div
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground',
        )}
      >
        <Icon className="size-4.5" />
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold leading-tight">
          {value}
        </span>
        <span className="text-[11px] text-muted-foreground">{label}</span>
      </div>
    </div>
  )
}
