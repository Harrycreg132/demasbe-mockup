'use client'

import { useMemo, useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import {
  estimaciones,
  params,
  formatMXN,
  fmt2,
  fmtPct,
} from '@/lib/estimaciones-data'
import { Check, Calculator } from 'lucide-react'

// Conceptos base disponibles para estimar (tomados de la última estimación)
const conceptosBase = estimaciones[0].conceptos

export function GeneradorEstimacion({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [periodoInicio, setPeriodoInicio] = useState('2025-06-10')
  const [periodoFin, setPeriodoFin] = useState('2025-06-24')
  const [volumenes, setVolumenes] = useState<Record<string, string>>({})

  const importeBruto = useMemo(() => {
    return conceptosBase.reduce((s, c) => {
      const v = Number.parseFloat(volumenes[c.clave] ?? '')
      return s + (Number.isNaN(v) ? 0 : v * c.pu)
    }, 0)
  }, [volumenes])

  const amortizacion = (importeBruto * params.pctAmortizacion) / 100
  const retencion = (importeBruto * params.pctRetencion) / 100
  const subtotal = importeBruto - amortizacion - retencion
  const iva = (subtotal * params.ivaTasa) / 100
  const total = subtotal + iva

  const algunVolumen = importeBruto > 0

  function handleSubmit() {
    if (!algunVolumen) {
      toast.error('Captura al menos un concepto', {
        description: 'Ingresa el volumen ejecutado en el periodo.',
      })
      return
    }
    toast.success('Estimación generada', {
      description: `Estimación 7 · ${formatMXN(total, false)} · enviada a revisión del residente.`,
    })
    setVolumenes({})
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-lg"
      >
        <SheetHeader className="border-b">
          <SheetTitle>Generar estimación periódica</SheetTitle>
          <SheetDescription>
            Captura los volúmenes ejecutados. La carátula calcula amortización,
            retención e IVA automáticamente.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-col gap-4">
            {/* Periodo */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-sm">Inicio del periodo</Label>
                <Input
                  type="date"
                  value={periodoInicio}
                  onChange={(e) => setPeriodoInicio(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-sm">Fin del periodo</Label>
                <Input
                  type="date"
                  value={periodoFin}
                  onChange={(e) => setPeriodoFin(e.target.value)}
                  className="h-11"
                />
              </div>
            </div>

            <Separator />

            {/* Conceptos */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-semibold">
                Conceptos ejecutados × P.U.
              </Label>
              {conceptosBase.map((c) => {
                const v = Number.parseFloat(volumenes[c.clave] ?? '')
                const importe = Number.isNaN(v) ? 0 : v * c.pu
                const disponible = c.contratada - c.estimadoAnterior
                return (
                  <div
                    key={c.clave}
                    className="flex flex-col gap-2 rounded-lg border bg-card p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-mono text-xs text-muted-foreground">
                          {c.clave} · {c.unidad}
                        </span>
                        <p className="text-sm">{c.descripcion}</p>
                      </div>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {formatMXN(c.pu, false)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        inputMode="decimal"
                        type="number"
                        min={0}
                        step="0.01"
                        placeholder={`Vol. (${c.unidad})`}
                        value={volumenes[c.clave] ?? ''}
                        onChange={(e) =>
                          setVolumenes((prev) => ({
                            ...prev,
                            [c.clave]: e.target.value,
                          }))
                        }
                        className="h-10 tabular-nums"
                      />
                      <span className="w-32 shrink-0 text-right text-sm font-semibold tabular-nums">
                        {formatMXN(importe, false)}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Disponible por estimar: {fmt2(disponible)} {c.unidad}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Resumen calculado */}
        <div className="border-t bg-muted/40 px-4 py-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Calculator className="size-3.5" />
            Cálculo automático de carátula
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <Linea label="Importe bruto" valor={importeBruto} />
            <Linea
              label={`Amortización (${fmtPct(params.pctAmortizacion)})`}
              valor={-amortizacion}
              negativo
            />
            <Linea
              label={`Retención (${fmtPct(params.pctRetencion)})`}
              valor={-retencion}
              negativo
            />
            <Linea label={`IVA (${fmtPct(params.ivaTasa)})`} valor={iva} />
            <div className="mt-1 flex items-center justify-between border-t pt-1.5">
              <span className="font-semibold">Total</span>
              <span className="text-base font-bold tabular-nums">
                {formatMXN(total, false)}
              </span>
            </div>
          </div>
        </div>

        <SheetFooter className="flex-row gap-2 border-t">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onOpenChange(false)}
          >
            Cancelar
          </Button>
          <Button className="flex-1" onClick={handleSubmit}>
            <Check className="size-4" /> Enviar a residente
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function Linea({
  label,
  valor,
  negativo,
}: {
  label: string
  valor: number
  negativo?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn('tabular-nums', negativo && 'text-destructive')}>
        {negativo ? '−' : ''}
        {formatMXN(Math.abs(valor), false)}
      </span>
    </div>
  )
}
