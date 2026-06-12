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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Camera,
  FileText,
  Plus,
  Check,
  Clock,
  X,
  AlertCircle,
  ImagePlus,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import {
  registrosAvance,
  conceptosControl,
  frentes,
  frenteNombre,
  fmt2,
  fmtFecha,
  type EstadoCaptura,
} from '@/lib/control-obra-data'

const estadoMap: Record<
  EstadoCaptura,
  { label: string; icon: typeof Check; cls: string }
> = {
  aprobado: {
    label: 'Aprobado',
    icon: Check,
    cls: 'bg-success/10 text-success border-success/20',
  },
  pendiente: {
    label: 'Pendiente',
    icon: Clock,
    cls: 'bg-accent/10 text-accent border-accent/20',
  },
  rechazado: {
    label: 'Rechazado',
    icon: X,
    cls: 'bg-destructive/10 text-destructive border-destructive/20',
  },
}

export function CapturaAvance({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
          <div className="space-y-1">
            <CardTitle className="text-base">Avances capturados</CardTitle>
            <CardDescription>
              Registros recientes de volumen ejecutado por concepto y frente.
            </CardDescription>
          </div>
          <Button size="sm" onClick={() => onOpenChange(true)}>
            <Plus className="size-4" /> Capturar
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {registrosAvance.map((r) => {
            const est = estadoMap[r.estado]
            const Icon = est.icon
            return (
              <div
                key={r.id}
                className="flex flex-col gap-3 rounded-lg border bg-card p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {r.conceptoClave}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn('gap-1 text-[11px]', est.cls)}
                    >
                      <Icon className="size-3" />
                      {est.label}
                    </Badge>
                  </div>
                  <p className="truncate text-sm font-medium">
                    {r.conceptoDescripcion}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {frenteNombre(r.frenteId)} · {fmtFecha(r.fecha)} ·{' '}
                    {r.capturadoPor}
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-sm font-semibold tabular-nums">
                      {fmt2(r.volumen)} {r.unidad}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      volumen
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="size-3.5" />
                      {r.generador}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Camera className="size-3.5" />
                      {r.fotos}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      <CapturaForm open={open} onOpenChange={onOpenChange} />
    </div>
  )
}

function CapturaForm({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [frenteId, setFrenteId] = useState('')
  const [conceptoClave, setConceptoClave] = useState('')
  const [volumen, setVolumen] = useState('')
  const [periodo, setPeriodo] = useState('2025-06-09')
  const [generador, setGenerador] = useState('')
  const [fotos, setFotos] = useState<string[]>([])
  const [notas, setNotas] = useState('')
  const [intentoEnvio, setIntentoEnvio] = useState(false)

  const conceptosFrente = useMemo(
    () => conceptosControl.filter((c) => !frenteId || c.frenteId === frenteId),
    [frenteId],
  )
  const concepto = conceptosControl.find((c) => c.clave === conceptoClave)

  const volNum = Number.parseFloat(volumen)
  const errVolumen = !volumen || Number.isNaN(volNum) || volNum <= 0
  const errGenerador = generador.trim().length < 4
  const errFotos = fotos.length === 0
  const errFrente = !frenteId
  const errConcepto = !conceptoClave

  const sobreEjecucion =
    concepto && !Number.isNaN(volNum)
      ? concepto.ejecutadaCant + volNum > concepto.contratadaCant
      : false

  const hayErrores =
    errVolumen || errGenerador || errFotos || errFrente || errConcepto

  function reset() {
    setFrenteId('')
    setConceptoClave('')
    setVolumen('')
    setGenerador('')
    setFotos([])
    setNotas('')
    setIntentoEnvio(false)
  }

  function handleSubmit() {
    setIntentoEnvio(true)
    if (hayErrores) {
      toast.error('Faltan datos obligatorios', {
        description:
          'Revisa volumen, número generador y al menos una fotografía.',
      })
      return
    }
    toast.success('Avance capturado', {
      description: `${conceptoClave} · ${fmt2(volNum)} ${concepto?.unidad ?? ''} · ${generador}`,
    })
    reset()
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b">
          <SheetTitle>Captura de avance</SheetTitle>
          <SheetDescription>
            Registra el volumen ejecutado en campo. Número generador y fotos son
            obligatorios.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-col gap-4">
            {/* Frente */}
            <Field label="Frente de obra" required error={intentoEnvio && errFrente}>
              <Select
                value={frenteId}
                onValueChange={(v) => {
                  setFrenteId(v)
                  setConceptoClave('')
                }}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Selecciona el frente">
                    {(v: string) => frentes.find((f) => f.id === v)?.nombre ?? ''}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {frentes.map((f) => (
                    <SelectItem key={f.id} value={f.id}>
                      {f.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            {/* Concepto */}
            <Field label="Concepto" required error={intentoEnvio && errConcepto}>
              <Select
                value={conceptoClave}
                onValueChange={setConceptoClave}
                disabled={!frenteId}
              >
                <SelectTrigger className="h-auto min-h-11 py-2">
                  <SelectValue placeholder="Selecciona el concepto">
                    {(v: string) => {
                      const c = conceptosControl.find((x) => x.clave === v)
                      return c ? `${c.clave} · ${c.descripcion}` : ''
                    }}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {conceptosFrente.map((c) => (
                    <SelectItem key={c.clave} value={c.clave}>
                      <span className="flex flex-col">
                        <span className="font-mono text-xs text-muted-foreground">
                          {c.clave} · {c.unidad}
                        </span>
                        <span className="text-sm">{c.descripcion}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            {/* Volumen + periodo */}
            <div className="grid grid-cols-2 gap-3">
              <Field
                label={`Volumen ejecutado${concepto ? ` (${concepto.unidad})` : ''}`}
                required
                error={intentoEnvio && errVolumen}
              >
                <Input
                  inputMode="decimal"
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  value={volumen}
                  onChange={(e) => setVolumen(e.target.value)}
                  className="h-11 tabular-nums"
                />
              </Field>
              <Field label="Periodo" required>
                <Input
                  type="date"
                  value={periodo}
                  onChange={(e) => setPeriodo(e.target.value)}
                  className="h-11"
                />
              </Field>
            </div>

            {/* Resumen contra contrato */}
            {concepto && (
              <div className="rounded-lg border bg-muted/40 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    Ejecutado acumulado
                  </span>
                  <span className="font-medium tabular-nums">
                    {fmt2(concepto.ejecutadaCant)} / {fmt2(concepto.contratadaCant)}{' '}
                    {concepto.unidad}
                  </span>
                </div>
                {sobreEjecucion && (
                  <div className="mt-2 flex items-start gap-2 rounded-md bg-destructive/10 p-2 text-destructive">
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                    <span>
                      Este volumen supera la cantidad contratada. Requiere
                      convenio aditivo antes de estimar.
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Número generador */}
            <Field
              label="Número generador"
              required
              error={intentoEnvio && errGenerador}
              hint="Folio del documento de cuantificación (obligatorio)."
            >
              <Input
                placeholder="GEN-2025-0000"
                value={generador}
                onChange={(e) => setGenerador(e.target.value)}
                className="h-11"
              />
            </Field>

            {/* Fotos */}
            <Field
              label="Evidencia fotográfica"
              required
              error={intentoEnvio && errFotos}
              hint="Adjunta al menos una fotografía del frente."
            >
              <div className="flex flex-wrap gap-2">
                {fotos.map((f, i) => (
                  <div
                    key={i}
                    className="relative flex size-16 items-center justify-center rounded-md border bg-muted"
                  >
                    <Camera className="size-5 text-muted-foreground" />
                    <button
                      type="button"
                      onClick={() => setFotos(fotos.filter((_, j) => j !== i))}
                      className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                      aria-label={`Quitar foto ${i + 1}`}
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setFotos([...fotos, `IMG_${Date.now()}.jpg`])
                  }
                  className="flex size-16 flex-col items-center justify-center gap-1 rounded-md border border-dashed text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <ImagePlus className="size-5" />
                  <span className="text-[10px]">Agregar</span>
                </button>
              </div>
            </Field>

            {/* Notas */}
            <Field label="Notas (opcional)">
              <Textarea
                placeholder="Observaciones del frente, condiciones, etc."
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                rows={3}
              />
            </Field>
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
            <Check className="size-4" /> Guardar avance
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function Field({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string
  required?: boolean
  error?: boolean
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="flex items-center gap-1 text-sm">
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
      {error ? (
        <span className="text-xs text-destructive">Este campo es obligatorio.</span>
      ) : hint ? (
        <span className="text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </div>
  )
}
