'use client'

import { useState } from 'react'
import { Mail, MoreHorizontal, Phone, Plus, Search, UserPlus } from 'lucide-react'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
import {
  clientes,
  type ClasificacionCliente,
  type Cliente,
} from '@/lib/comercial-data'
import { cn } from '@/lib/utils'

const clasifStyles: Record<ClasificacionCliente, string> = {
  Cliente: 'bg-success/15 text-success border-success/20',
  Prospecto: 'bg-accent/15 text-accent border-accent/20',
  Inactivo: 'bg-muted text-muted-foreground',
}

const filtros: ('Todos' | ClasificacionCliente)[] = [
  'Todos',
  'Cliente',
  'Prospecto',
  'Inactivo',
]

function initials(name: string) {
  return name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export function CrmClient() {
  const [query, setQuery] = useState('')
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>('Todos')

  const list = clientes.filter((c) => {
    const matchFiltro = filtro === 'Todos' || c.clasificacion === filtro
    const q = query.toLowerCase()
    const matchQuery =
      !q ||
      c.razonSocial.toLowerCase().includes(q) ||
      c.rfc.toLowerCase().includes(q) ||
      c.contacto.toLowerCase().includes(q)
    return matchFiltro && matchQuery
  })

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Comercial', href: '/crm' },
          { label: 'CRM' },
        ]}
        title="Clientes y Prospectos"
        description="Directorio comercial de dependencias, contratantes y prospectos."
        action={<NuevoClienteDialog />}
      />

      <div className="flex-1 p-4 sm:p-6">
        <Card>
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-base">Directorio</CardTitle>
              <CardDescription>
                {list.length} de {clientes.length} registros
              </CardDescription>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por razón social, RFC o contacto"
                  className="pl-8"
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {filtros.map((f) => (
                  <Button
                    key={f}
                    size="sm"
                    variant={filtro === f ? 'default' : 'outline'}
                    onClick={() => setFiltro(f)}
                    className="h-8"
                  >
                    {f}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="min-w-[260px] pl-6">
                      Razón social
                    </TableHead>
                    <TableHead className="min-w-[140px]">RFC</TableHead>
                    <TableHead className="min-w-[200px]">Contacto</TableHead>
                    <TableHead>Clasificación</TableHead>
                    <TableHead className="text-center">Licitaciones</TableHead>
                    <TableHead className="pr-6 text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((c) => (
                    <ClienteRow key={c.id} c={c} />
                  ))}
                  {list.length === 0 && (
                    <TableRow className="hover:bg-transparent">
                      <TableCell
                        colSpan={6}
                        className="py-12 text-center text-sm text-muted-foreground"
                      >
                        No se encontraron clientes con los criterios actuales.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

function ClienteRow({ c }: { c: Cliente }) {
  return (
    <TableRow>
      <TableCell className="pl-6">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-xs font-semibold text-primary">
            {initials(c.razonSocial)}
          </span>
          <div className="flex flex-col">
            <span className="font-medium leading-snug">{c.razonSocial}</span>
            <span className="text-xs text-muted-foreground">{c.sector}</span>
          </div>
        </div>
      </TableCell>
      <TableCell className="font-mono text-xs tabular-nums">{c.rfc}</TableCell>
      <TableCell>
        <div className="flex flex-col">
          <span className="text-sm font-medium">{c.contacto}</span>
          <span className="text-xs text-muted-foreground">{c.cargo}</span>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className={cn(clasifStyles[c.clasificacion])}>
          {c.clasificacion}
        </Badge>
      </TableCell>
      <TableCell className="text-center text-sm font-medium tabular-nums">
        {c.licitaciones}
      </TableCell>
      <TableCell className="pr-6 text-right">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontal className="size-4" />
                <span className="sr-only">Acciones de {c.razonSocial}</span>
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Ver ficha</DropdownMenuItem>
            <DropdownMenuItem>Editar cliente</DropdownMenuItem>
            <DropdownMenuItem>Nueva licitación</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Mail className="size-4" /> {c.email}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Phone className="size-4" /> {c.telefono}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
}

function NuevoClienteDialog() {
  const [open, setOpen] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setOpen(false)
    toast.success('Cliente registrado', {
      description: 'El nuevo registro se agregó al directorio comercial.',
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm">
            <Plus className="size-4" /> Nuevo cliente
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="size-5 text-primary" /> Nuevo cliente o
              prospecto
            </DialogTitle>
            <DialogDescription>
              Captura los datos generales del contratante.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="razon">Razón social</Label>
              <Input id="razon" placeholder="Nombre o dependencia" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="rfc">RFC</Label>
                <Input id="rfc" placeholder="XXX-000000-XX0" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="clasif">Clasificación</Label>
                <Select defaultValue="Prospecto">
                  <SelectTrigger id="clasif">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cliente">Cliente</SelectItem>
                    <SelectItem value="Prospecto">Prospecto</SelectItem>
                    <SelectItem value="Inactivo">Inactivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="contacto">Contacto</Label>
                <Input id="contacto" placeholder="Nombre del contacto" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cargo">Cargo</Label>
                <Input id="cargo" placeholder="Puesto" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="email">Correo</Label>
                <Input id="email" type="email" placeholder="correo@dominio.mx" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tel">Teléfono</Label>
                <Input id="tel" placeholder="000 000 0000" />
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
            <Button type="submit">Guardar cliente</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
