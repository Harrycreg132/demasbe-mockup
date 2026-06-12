'use client'

import { useMemo, useState } from 'react'
import { AlertTriangle, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  conceptos,
  getInsumo,
  calcularAPU,
  fmt2,
  fmtPU,
  fmtPct,
  type Concepto,
  type ConceptoAPU,
  type SobrecostosAPU,
  type TipoInsumo,
} from '@/lib/apu-data'
import { cn } from '@/lib/utils'

const categoriaLabels: Record<TipoInsumo, string> = {
  Material: 'Materiales',
  'Mano de obra': 'Mano de obra',
  Maquinaria: 'Maquinaria',
  Herramienta: 'Herramienta',
}

const categoriaTone: Record<TipoInsumo, string> = {
  Material: 'bg-chart-1/15 text-chart-1',
  'Mano de obra': 'bg-success/15 text-success',
  Maquinaria: 'bg-accent/15 text-accent',
  Herramienta: 'bg-chart-4/15 text-chart-4',
}

const sobrecostoLabels: { key: keyof SobrecostosAPU; label: string }[] = [
  { key: 'indirectos', label: 'Indirectos' },
  { key: 'financiamiento', label: 'Financiamiento' },
  { key: 'utilidad', label: 'Utilidad' },
  { key: 'cargosAdicionales', label: 'Cargos adicionales' },
]

export function ApuEditor({
  conceptoId,
  onChangeConcepto,
  conceptos: opciones,
}: {
  conceptoId: string
  onChangeConcepto: (id: string) => void
  conceptos: Concepto[]
}) {
  const base = conceptos.find((c) => c.id === conceptoId) ?? opciones[0]

  // Estado editable local del APU del concepto seleccionado
  const [draft, setDraft] = useState<ConceptoAPU>(
    () => clone(base.apu!),
  )
  const [activeId, setActiveId] = useState(base.id)

  // Si cambia el concepto seleccionado, recargar el draft
  if (activeId !== conceptoId) {
    setActiveId(conceptoId)
    setDraft(clone((conceptos.find((c) => c.id === conceptoId) ?? base).apu!))
  }

  const calc = useMemo(() => calcularAPU(draft), [draft])

  function setCantidad(insumoId: string, value: number) {
    setDraft((d) => ({
      ...d,
      partidas: d.partidas.map((p) =>
        p.insumoId === insumoId ? { ...p, cantidad: Math.max(0, value) } : p,
      ),
    }))
  }

  function setSobrecosto(key: keyof SobrecostosAPU, value: number) {
    setDraft((d) => ({
      ...d,
      sobrecostos: { ...d.sobrecostos, [key]: Math.max(0, value) },
    }))
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-4 lg:col-span-2">
        {/* Selector de concepto */}
        <Card>
          <CardHeader className="gap-3">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-base">
                Análisis de Precio Unitario
              </CardTitle>
              <CardDescription>
                Edita rendimientos y sobrecostos; el P.U. se recalcula en tiempo
                real.
              </CardDescription>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="concepto">Concepto</Label>
              <Select value={conceptoId} onValueChange={onChangeConcepto}>
                <SelectTrigger id="concepto" className="h-auto min-h-9 py-1.5">
                  <SelectValue>
                    {(value: string) => {
                      const c = opciones.find((o) => o.id === value)
                      return c ? `${c.clave} · ${c.descripcion}` : ''
                    }}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {opciones.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.clave} · {c.descripcion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="font-mono">
                {base.clave}
              </Badge>
              <span>
                Unidad:{' '}
                <span className="font-medium text-foreground">
                  {base.unidad}
                </span>
              </span>
              <span>·</span>
              <span>
                Cantidad de obra:{' '}
                <span className="font-medium text-foreground tabular-nums">
                  {fmt2(base.cantidad)}
                </span>
              </span>
            </div>
          </CardHeader>
        </Card>

        {/* Desglose por categoría */}
        {calc.categorias.map((cat) => (
          <Card key={cat.tipo} className="gap-0 py-0">
            <CardHeader className="flex-row items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'flex size-6 items-center justify-center rounded text-[10px] font-bold uppercase',
                    categoriaTone[cat.tipo],
                  )}
                >
                  {cat.tipo.charAt(0)}
                </span>
                <CardTitle className="text-sm">
                  {categoriaLabels[cat.tipo]}
                </CardTitle>
              </div>
              <span className="text-sm font-semibold tabular-nums">
                {fmtPU(cat.subtotal)}
              </span>
            </CardHeader>
            <CardContent className="px-0 py-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="min-w-[260px] pl-4 sm:pl-5">
                        Insumo
                      </TableHead>
                      <TableHead className="w-[64px]">Unidad</TableHead>
                      <TableHead className="w-[120px] text-right">
                        {cat.tipo === 'Mano de obra' || cat.tipo === 'Maquinaria'
                          ? 'Costo hora'
                          : 'Costo'}
                      </TableHead>
                      <TableHead className="w-[120px] text-right">
                        Rendimiento
                      </TableHead>
                      <TableHead className="w-[120px] pr-4 text-right sm:pr-5">
                        Importe
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cat.renglones.map((r) => (
                      <TableRow key={r.insumo.id}>
                        <TableCell className="pl-4 align-top sm:pl-5">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm leading-snug">
                              {r.insumo.descripcion}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                              {r.insumo.codigo}
                            </span>
                            {r.advertencia && (
                              <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded bg-warning/15 px-1.5 py-0.5 text-[11px] font-medium text-warning-foreground">
                                <AlertTriangle className="size-3" />
                                {r.advertencia}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {r.insumo.unidad}
                        </TableCell>
                        <TableCell className="align-top text-right text-sm tabular-nums">
                          {fmtPU(r.costoUnitario)}
                          {r.insumo.tipo === 'Mano de obra' &&
                            r.insumo.fsr && (
                              <span className="block text-[11px] text-muted-foreground">
                                FSR {fmt2(r.insumo.fsr)}
                              </span>
                            )}
                        </TableCell>
                        <TableCell className="align-top text-right">
                          {r.insumo.unidad === '%' ? (
                            <span className="text-sm tabular-nums text-muted-foreground">
                              {fmt2(r.costoUnitario)}%
                            </span>
                          ) : (
                            <Input
                              type="number"
                              min={0}
                              step="0.001"
                              value={r.cantidad}
                              onChange={(e) =>
                                setCantidad(
                                  r.insumo.id,
                                  Number.parseFloat(e.target.value) || 0,
                                )
                              }
                              className="ml-auto h-8 w-24 text-right tabular-nums"
                            />
                          )}
                        </TableCell>
                        <TableCell className="align-top pr-4 text-right text-sm font-medium tabular-nums sm:pr-5">
                          {fmtPU(r.importe)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Panel de resultado en tiempo real */}
      <div className="lg:col-span-1">
        <div className="flex flex-col gap-4 lg:sticky lg:top-20">
          {calc.advertencias.length > 0 && (
            <Alert className="border-warning/40 bg-warning/10">
              <AlertTriangle className="size-4 text-warning-foreground" />
              <AlertTitle className="text-warning-foreground">
                {calc.advertencias.length} advertencia
                {calc.advertencias.length > 1 ? 's' : ''}
              </AlertTitle>
              <AlertDescription className="text-warning-foreground/90">
                <ul className="list-disc pl-4">
                  {calc.advertencias.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <Card className="gap-0 py-0">
            <CardHeader className="border-b px-5 py-4">
              <CardTitle className="text-sm">Integración del P.U.</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 p-5">
              <Renglon
                label="Costo directo"
                value={fmtPU(calc.costoDirecto)}
                strong
              />
              <Separator />
              {sobrecostoLabels.map((s) => (
                <div key={s.key} className="flex items-center justify-between gap-2">
                  <Label
                    htmlFor={`sc-${s.key}`}
                    className="text-sm text-muted-foreground"
                  >
                    {s.label}
                  </Label>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Input
                        id={`sc-${s.key}`}
                        type="number"
                        min={0}
                        step="0.1"
                        value={draft.sobrecostos[s.key]}
                        onChange={(e) =>
                          setSobrecosto(
                            s.key,
                            Number.parseFloat(e.target.value) || 0,
                          )
                        }
                        className="h-8 w-20 pr-6 text-right tabular-nums"
                      />
                      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                        %
                      </span>
                    </div>
                    <span className="w-24 text-right text-sm tabular-nums">
                      {fmtPU(importeSobrecosto(calc, s.key))}
                    </span>
                  </div>
                </div>
              ))}
              <Separator />
              <div className="flex items-end justify-between gap-2 rounded-md bg-primary px-4 py-3 text-primary-foreground">
                <div>
                  <p className="text-xs font-medium opacity-80">
                    Precio Unitario
                  </p>
                  <p className="text-[11px] opacity-70">por {base.unidad}</p>
                </div>
                <p className="text-2xl font-bold tabular-nums">
                  {fmtPU(calc.precioUnitario)}
                </p>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Importe ({fmt2(base.cantidad)} {base.unidad})
                </span>
                <span className="font-semibold tabular-nums">
                  {fmtPU(calc.precioUnitario * base.cantidad)}
                </span>
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full" disabled>
            <Plus className="size-4" /> Agregar insumo al APU
          </Button>
        </div>
      </div>
    </div>
  )
}

function Renglon({
  label,
  value,
  strong,
}: {
  label: string
  value: string
  strong?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span
        className={cn(
          'text-sm',
          strong ? 'font-medium' : 'text-muted-foreground',
        )}
      >
        {label}
      </span>
      <span className={cn('text-sm tabular-nums', strong && 'font-semibold')}>
        {value}
      </span>
    </div>
  )
}

function importeSobrecosto(
  calc: ReturnType<typeof calcularAPU>,
  key: keyof SobrecostosAPU,
): number {
  switch (key) {
    case 'indirectos':
      return calc.importeIndirectos
    case 'financiamiento':
      return calc.importeFinanciamiento
    case 'utilidad':
      return calc.importeUtilidad
    case 'cargosAdicionales':
      return calc.importeCargos
  }
}

function clone(apu: ConceptoAPU): ConceptoAPU {
  return {
    partidas: apu.partidas.map((p) => ({ ...p })),
    sobrecostos: { ...apu.sobrecostos },
  }
}
