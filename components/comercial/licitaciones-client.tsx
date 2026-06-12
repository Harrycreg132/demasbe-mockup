'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink, Plus, Search } from 'lucide-react'
import { toast } from 'sonner'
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import { PageHeader } from '@/components/page-header'
import { LicitacionesStats } from '@/components/comercial/licitaciones-stats'
import {
  clientes,
  licitaciones,
  formatMXN,
  type EstatusLicitacion,
} from '@/lib/comercial-data'
import { cn } from '@/lib/utils'

export const estatusStyles: Record<EstatusLicitacion, string> = {
  'En proceso': 'bg-accent/15 text-accent border-accent/20',
  Ganada: 'bg-success/15 text-success border-success/20',
  Perdida: 'bg-destructive/15 text-destructive border-destructive/20',
}

export function fmtFecha(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const estatusFiltros: ('Todas' | EstatusLicitacion)[] = [
  'Todas',
  'En proceso',
  'Ganada',
  'Perdida',
]

export function LicitacionesClient() {
  const [query, setQuery] = useState('')
  const [estatus, setEstatus] = useState<(typeof estatusFiltros)[number]>(
    'Todas',
  )
  const [cliente, setCliente] = useState('todos')
  const [tab, setTab] = useState('concursos')

  const list = licitaciones.filter((l) => {
    const matchEstatus = estatus === 'Todas' || l.estatus === estatus
    const matchCliente = cliente === 'todos' || l.clienteId === cliente
    const q = query.toLowerCase()
    const matchQuery =
      !q ||
      l.obra.toLowerCase().includes(q) ||
      l.numero.toLowerCase().includes(q) ||
      l.cliente.toLowerCase().includes(q)
    return matchEstatus && matchCliente && matchQuery
  })

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Comercial', href: '/crm' }, { label: 'Licitaciones' }]}
        title="Licitaciones"
        description="Seguimiento de concursos, propuestas y adjudicaciones."
        action={<NuevaLicitacionDialog />}
      />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList>
            <TabsTrigger value="concursos">Concursos</TabsTrigger>
            <TabsTrigger value="estadisticas">Estadísticas</TabsTrigger>
          </TabsList>

          <TabsContent value="estadisticas" className="mt-4">
            <LicitacionesStats />
          </TabsContent>

          <TabsContent value="concursos" className="mt-0">
        <Card>
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-base">Concursos</CardTitle>
              <CardDescription>
                {list.length} de {licitaciones.length} licitaciones
              </CardDescription>
            </div>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-xs">
                <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por obra, número o cliente"
                  className="pl-8"
                />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Select value={cliente} onValueChange={setCliente}>
                  <SelectTrigger className="w-full sm:w-56">
                    <SelectValue placeholder="Cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos los clientes</SelectItem>
                    {clientes.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.razonSocial}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex flex-wrap items-center gap-1.5">
                  {estatusFiltros.map((f) => (
                    <Button
                      key={f}
                      size="sm"
                      variant={estatus === f ? 'default' : 'outline'}
                      onClick={() => setEstatus(f)}
                      className="h-8"
                    >
                      {f}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="min-w-[280px] pl-6">
                      Obra / Concurso
                    </TableHead>
                    <TableHead className="min-w-[180px]">Cliente</TableHead>
                    <TableHead>Publicación</TableHead>
                    <TableHead>Presentación</TableHead>
                    <TableHead>Fallo</TableHead>
                    <TableHead>Estatus</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                    <TableHead className="pr-6 text-right">Acción</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((l) => (
                    <TableRow key={l.id}>
                      <TableCell className="pl-6">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium leading-snug">
                            {l.obra}
                          </span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {l.numero} · {l.modalidad}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{l.cliente}</TableCell>
                      <TableCell className="text-sm tabular-nums">
                        {fmtFecha(l.publicacion)}
                      </TableCell>
                      <TableCell className="text-sm tabular-nums">
                        {fmtFecha(l.presentacion)}
                      </TableCell>
                      <TableCell className="text-sm tabular-nums">
                        {fmtFecha(l.fallo)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(estatusStyles[l.estatus])}
                        >
                          {l.estatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm font-medium tabular-nums">
                        {formatMXN(l.monto, true)}
                      </TableCell>
                      <TableCell className="pr-6 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 gap-1 text-primary"
                          render={<Link href={`/licitaciones/${l.id}`} />}
                        >
                          Ver <ExternalLink className="size-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {list.length === 0 && (
                    <TableRow className="hover:bg-transparent">
                      <TableCell
                        colSpan={8}
                        className="py-12 text-center text-sm text-muted-foreground"
                      >
                        No se encontraron licitaciones con los criterios
                        actuales.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}

function NuevaLicitacionDialog() {
  const [open, setOpen] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setOpen(false)
    toast.success('Licitación creada', {
      description: 'El concurso se agregó con estatus "En proceso".',
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm">
            <Plus className="size-4" /> Nueva licitación
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nueva licitación</DialogTitle>
            <DialogDescription>
              Registra los datos generales del concurso.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="obra">Obra / objeto del concurso</Label>
              <Input id="obra" placeholder="Descripción de la obra" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="num">Número de concurso</Label>
                <Input id="num" placeholder="LPN-2025-000" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cli">Cliente</Label>
                <Select>
                  <SelectTrigger id="cli">
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    {clientes.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.razonSocial}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="pub">Publicación</Label>
                <Input id="pub" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="pres">Presentación</Label>
                <Input id="pres" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="fallo">Fallo</Label>
                <Input id="fallo" type="date" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="monto">Monto estimado (MXN)</Label>
              <Input id="monto" type="number" placeholder="0" />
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
            <Button type="submit">Crear licitación</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
