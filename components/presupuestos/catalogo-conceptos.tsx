'use client'

import { useState } from 'react'
import { ChevronRight, Plus, Calculator, Search } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  conceptos,
  precioUnitario,
  importeConcepto,
  totalPresupuesto,
  fmt2,
  fmtPU,
  formatMXN,
} from '@/lib/apu-data'
import { cn } from '@/lib/utils'

export function CatalogoConceptos({
  onEditApu,
}: {
  onEditApu: (id: string) => void
}) {
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const list = conceptos.filter(
    (c) =>
      !q ||
      c.descripcion.toLowerCase().includes(q) ||
      c.clave.toLowerCase().includes(q),
  )

  const total = totalPresupuesto()
  const numConceptos = conceptos.filter((c) => !c.esTitulo).length

  return (
    <Card>
      <CardHeader className="gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-base">Catálogo de conceptos</CardTitle>
            <CardDescription>
              {numConceptos} conceptos · Importe total{' '}
              <span className="font-medium text-foreground tabular-nums">
                {formatMXN(total, false)}
              </span>
            </CardDescription>
          </div>
          <AgregarConceptoDialog />
        </div>
        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por clave o descripción"
            className="pl-8"
          />
        </div>
      </CardHeader>
      <CardContent className="px-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[90px] pl-6">Clave</TableHead>
                <TableHead className="min-w-[320px]">Descripción</TableHead>
                <TableHead className="w-[70px]">Unidad</TableHead>
                <TableHead className="w-[110px] text-right">Cantidad</TableHead>
                <TableHead className="w-[130px] text-right">P.U.</TableHead>
                <TableHead className="w-[150px] text-right">Importe</TableHead>
                <TableHead className="w-[80px] pr-6 text-right">APU</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((c) => {
                if (c.esTitulo) {
                  return (
                    <TableRow
                      key={c.id}
                      className="bg-secondary/60 hover:bg-secondary/60"
                    >
                      <TableCell className="pl-6 font-mono text-sm font-semibold">
                        {c.clave}
                      </TableCell>
                      <TableCell
                        colSpan={4}
                        className="text-sm font-semibold uppercase tracking-wide text-primary"
                      >
                        {c.descripcion}
                      </TableCell>
                      <TableCell className="text-right text-sm font-semibold tabular-nums">
                        {formatMXN(importeConcepto(c), false)}
                      </TableCell>
                      <TableCell className="pr-6" />
                    </TableRow>
                  )
                }
                return (
                  <TableRow key={c.id}>
                    <TableCell className="pl-6 align-top font-mono text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <ChevronRight className="size-3 text-muted-foreground/50" />
                        {c.clave}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm leading-snug">
                      {c.descripcion}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {c.unidad}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {fmt2(c.cantidad)}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {fmtPU(precioUnitario(c))}
                    </TableCell>
                    <TableCell className="text-right text-sm font-medium tabular-nums">
                      {formatMXN(importeConcepto(c), false)}
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-primary"
                        onClick={() => onEditApu(c.id)}
                        title="Editar análisis de precio unitario"
                      >
                        <Calculator className="size-4" />
                        <span className="sr-only">Editar APU de {c.clave}</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
              {list.length === 0 && (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={7}
                    className="py-12 text-center text-sm text-muted-foreground"
                  >
                    No se encontraron conceptos con ese criterio.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

function AgregarConceptoDialog() {
  const [open, setOpen] = useState(false)
  const titulos = conceptos.filter((c) => c.esTitulo)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setOpen(false)
    toast.success('Concepto agregado', {
      description: 'El concepto se añadió al catálogo. Define su APU.',
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm">
            <Plus className="size-4" /> Agregar concepto
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Agregar concepto</DialogTitle>
            <DialogDescription>
              Registra un nuevo concepto del presupuesto.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="partida">Partida</Label>
              <Select>
                <SelectTrigger id="partida">
                  <SelectValue placeholder="Selecciona la partida" />
                </SelectTrigger>
                <SelectContent>
                  {titulos.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.clave} · {t.descripcion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="desc">Descripción del concepto</Label>
              <Input
                id="desc"
                placeholder="Descripción detallada del concepto"
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="unidad">Unidad</Label>
                <Input id="unidad" placeholder="m³, m, jta, pza…" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cant">Cantidad</Label>
                <Input
                  id="cant"
                  type="number"
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              }
            />
            <Button type="submit">Agregar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
