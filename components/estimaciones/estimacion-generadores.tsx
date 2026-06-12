'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  estimacionTotalFotos,
  fmt2,
  type Estimacion,
} from '@/lib/estimaciones-data'
import { Camera, FileText, Map, ImageIcon } from 'lucide-react'

export function EstimacionGeneradores({
  estimacion,
}: {
  estimacion: Estimacion
}) {
  const totalFotos = estimacionTotalFotos(estimacion)
  const totalGen = estimacion.generadores.length
  const conCroquis = estimacion.generadores.filter((g) => g.croquis).length

  return (
    <div className="flex flex-col gap-4">
      {/* Resumen */}
      <div className="grid grid-cols-3 gap-3">
        <Resumen icon={FileText} label="Generadores" valor={totalGen} />
        <Resumen icon={Camera} label="Fotografías" valor={totalFotos} />
        <Resumen icon={Map} label="Con croquis" valor={`${conCroquis}/${totalGen}`} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Números generadores y soporte fotográfico
          </CardTitle>
          <CardDescription>
            Cada concepto requiere su número generador y evidencia fotográfica.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {estimacion.generadores.map((g) => (
            <div
              key={g.folio}
              className="flex flex-col gap-3 rounded-lg border bg-card p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">
                    {g.folio}
                  </span>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {g.conceptoClave}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Camera className="size-3.5" />
                    {g.fotos} fotos
                  </span>
                  {g.croquis ? (
                    <span className="inline-flex items-center gap-1 text-success">
                      <Map className="size-3.5" />
                      Croquis
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-muted-foreground/60">
                      <Map className="size-3.5" />
                      Sin croquis
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">{g.descripcion}</p>
                <span className="shrink-0 text-sm font-semibold tabular-nums">
                  {fmt2(g.volumen)} {g.unidad}
                </span>
              </div>
              {/* Galería de soporte fotográfico (miniaturas) */}
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: g.fotos }).map((_, i) => (
                  <div
                    key={i}
                    className="flex size-14 items-center justify-center rounded-md border bg-muted"
                    aria-label={`Fotografía ${i + 1} de ${g.folio}`}
                  >
                    <ImageIcon className="size-5 text-muted-foreground/60" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function Resumen({
  icon: Icon,
  label,
  valor,
}: {
  icon: React.ElementType
  label: string
  valor: number | string
}) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex items-center gap-3 p-4">
        <span
          className={cn(
            'flex size-9 items-center justify-center rounded-md bg-secondary text-primary',
          )}
        >
          <Icon className="size-4" />
        </span>
        <div>
          <p className="text-xl font-bold tabular-nums">{valor}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  )
}
