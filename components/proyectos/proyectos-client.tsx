'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Download,
  ExternalLink,
  LayoutGrid,
  List,
  MapPin,
  Pencil,
  Plus,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PageHeader } from '@/components/page-header'
import { ObraCard } from './obra-card'
import {
  ListaSkeleton,
  ProyectosEmpty,
  ProyectosError,
} from './proyectos-states'
import { estatusStyles, desvStyles, tipoStyles } from './estilos'
import {
  obras,
  empresas,
  clientes,
  tiposObra,
  estatusObra,
  periodos,
  formatMXN,
  desviacion,
  empresaNombre,
} from '@/lib/proyectos-data'
import { cn } from '@/lib/utils'

type ViewState = 'ok' | 'loading' | 'error' | 'empty'

export function ProyectosClient() {
  const [view, setView] = useState<ViewState>('loading')
  const [vista, setVista] = useState<'lista' | 'tarjetas'>('lista')
  const [busqueda, setBusqueda] = useState('')
  const [empresa, setEmpresa] = useState('todas')
  const [cliente, setCliente] = useState('todos')
  const [tipo, setTipo] = useState('todos')
  const [estatus, setEstatus] = useState('todos')
  const [periodo, setPeriodo] = useState('Año en curso')

  useEffect(() => {
    const t = setTimeout(() => setView('ok'), 900)
    return () => clearTimeout(t)
  }, [])

  function reload() {
    setView('loading')
    setTimeout(() => setView('ok'), 900)
  }

  const filtradas = useMemo(() => {
    return obras.filter((o) => {
      const q = busqueda.trim().toLowerCase()
      const matchQ =
        !q ||
        o.nombre.toLowerCase().includes(q) ||
        o.clave.toLowerCase().includes(q) ||
        o.cliente.toLowerCase().includes(q)
      const matchEmp = empresa === 'todas' || o.empresaId === empresa
      const matchCli = cliente === 'todos' || o.cliente === cliente
      const matchTipo = tipo === 'todos' || o.tipo === tipo
      const matchEst = estatus === 'todos' || o.estatus === estatus
      return matchQ && matchEmp && matchCli && matchTipo && matchEst
    })
  }, [busqueda, empresa, cliente, tipo, estatus])

  const isEmpty = view === 'empty' || (view === 'ok' && filtradas.length === 0)

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Obra', href: '/proyectos' }, { label: 'Proyectos' }]}
        title="Proyectos / Obras"
        description="Entidad central del sistema: presupuesto, contrato, avance, costos y más por obra."
        action={
          <>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
                Estado: vista
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Demostrar estado</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={view}
                  onValueChange={(v) => setView(v as ViewState)}
                >
                  <DropdownMenuRadioItem value="ok">Con datos</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="loading">Cargando</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="error">Error</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="empty">Vacío</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Download className="size-4" /> Exportar
            </Button>
            <Button size="sm" render={<Link href="/proyectos/nueva" />}>
              <Plus className="size-4" /> Nueva obra
            </Button>
          </>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        {view === 'loading' ? (
          <ListaSkeleton vista={vista} />
        ) : view === 'error' ? (
          <ProyectosError onRetry={reload} />
        ) : (
          <div className="flex flex-col gap-4">
            {/* Filtros */}
            <Card>
              <CardContent className="flex flex-col gap-3 p-3 sm:p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="search"
                      value={busqueda}
                      onChange={(e) => setBusqueda(e.target.value)}
                      placeholder="Buscar por nombre, clave o cliente…"
                      className="h-9 bg-background pl-8.5"
                      aria-label="Buscar obras"
                    />
                  </div>
                  <div className="flex items-center gap-1 rounded-md border bg-background p-0.5">
                    <Button
                      variant={vista === 'lista' ? 'secondary' : 'ghost'}
                      size="sm"
                      className="h-8 gap-1.5"
                      onClick={() => setVista('lista')}
                      aria-pressed={vista === 'lista'}
                    >
                      <List className="size-4" /> Lista
                    </Button>
                    <Button
                      variant={vista === 'tarjetas' ? 'secondary' : 'ghost'}
                      size="sm"
                      className="h-8 gap-1.5"
                      onClick={() => setVista('tarjetas')}
                      aria-pressed={vista === 'tarjetas'}
                    >
                      <LayoutGrid className="size-4" /> Tarjetas
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  <Select value={empresa} onValueChange={setEmpresa}>
                    <SelectTrigger className="h-9 bg-background" aria-label="Empresa">
                      <SelectValue placeholder="Empresa" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todas">Todas las empresas</SelectItem>
                      {empresas.map((e) => (
                        <SelectItem key={e.id} value={e.id}>
                          {e.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={cliente} onValueChange={setCliente}>
                    <SelectTrigger className="h-9 bg-background" aria-label="Cliente">
                      <SelectValue placeholder="Cliente" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos los clientes</SelectItem>
                      {clientes.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={tipo} onValueChange={setTipo}>
                    <SelectTrigger className="h-9 bg-background" aria-label="Tipo de obra">
                      <SelectValue placeholder="Tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos los tipos</SelectItem>
                      {tiposObra.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={estatus} onValueChange={setEstatus}>
                    <SelectTrigger className="h-9 bg-background" aria-label="Estatus">
                      <SelectValue placeholder="Estatus" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos los estatus</SelectItem>
                      {estatusObra.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={periodo} onValueChange={setPeriodo}>
                    <SelectTrigger className="h-9 bg-background" aria-label="Periodo">
                      <SelectValue placeholder="Periodo" />
                    </SelectTrigger>
                    <SelectContent>
                      {periodos.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {isEmpty ? (
              <ProyectosEmpty />
            ) : (
              <>
                <p className="text-sm text-muted-foreground">
                  {filtradas.length}{' '}
                  {filtradas.length === 1 ? 'obra encontrada' : 'obras encontradas'}
                </p>

                {vista === 'tarjetas' ? (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filtradas.map((o) => (
                      <ObraCard key={o.id} obra={o} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="px-0">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="hover:bg-transparent">
                              <TableHead className="min-w-[260px] pl-6">Obra</TableHead>
                              <TableHead>Tipo</TableHead>
                              <TableHead>Estatus</TableHead>
                              <TableHead className="min-w-[150px]">Físico</TableHead>
                              <TableHead className="min-w-[150px]">Financiero</TableHead>
                              <TableHead className="text-right">Contratado</TableHead>
                              <TableHead className="min-w-[140px]">Programa</TableHead>
                              <TableHead className="pr-6 text-right">Acciones</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filtradas.map((o) => {
                              const d = desviacion(o)
                              return (
                                <TableRow key={o.id}>
                                  <TableCell className="pl-6">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="font-medium leading-snug">
                                        {o.nombre}
                                      </span>
                                      <span className="font-mono text-[11px] text-muted-foreground">
                                        {o.clave} · {o.cliente}
                                      </span>
                                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                                        <MapPin className="size-3" /> {o.ubicacion}
                                      </span>
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={cn('text-[11px]', tipoStyles[o.tipo])}
                                    >
                                      {o.tipo}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={cn('text-[11px]', estatusStyles[o.estatus])}
                                    >
                                      {o.estatus}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>
                                    <div className="flex items-center gap-2">
                                      <Progress value={o.avanceFisico} className="h-2 w-16" />
                                      <span className="text-sm tabular-nums">
                                        {o.avanceFisico}%
                                      </span>
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <div className="flex items-center gap-2">
                                      <Progress value={o.avanceFinanciero} className="h-2 w-16" />
                                      <span className="text-sm tabular-nums">
                                        {o.avanceFinanciero}%
                                      </span>
                                      <Badge
                                        variant="outline"
                                        className={cn(
                                          'text-[10px] tabular-nums',
                                          desvStyles[d.estado],
                                        )}
                                      >
                                        {d.valor > 0 ? '+' : ''}
                                        {d.valor}
                                      </Badge>
                                    </div>
                                  </TableCell>
                                  <TableCell className="text-right text-sm tabular-nums">
                                    {formatMXN(o.presupuesto, true)}
                                  </TableCell>
                                  <TableCell className="text-xs tabular-nums text-muted-foreground">
                                    {o.inicio} <br /> {o.fin}
                                  </TableCell>
                                  <TableCell className="pr-6">
                                    <div className="flex items-center justify-end gap-1">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 gap-1 text-primary"
                                        render={<Link href={`/proyectos/${o.id}`} />}
                                      >
                                        Ver <ExternalLink className="size-3.5" />
                                      </Button>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8"
                                        render={<Link href={`/proyectos/${o.id}/editar`} />}
                                      >
                                        <Pencil className="size-3.5" />
                                        <span className="sr-only">Editar {o.nombre}</span>
                                      </Button>
                                    </div>
                                  </TableCell>
                                </TableRow>
                              )
                            })}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </>
  )
}
