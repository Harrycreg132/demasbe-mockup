'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  Receipt,
  ShieldCheck,
  Trophy,
  User,
} from 'lucide-react'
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
import { Separator } from '@/components/ui/separator'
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
import { PageHeader } from '@/components/page-header'
import {
  estatusStyles,
  fmtFecha,
} from '@/components/comercial/licitaciones-client'
import { formatMXN, type Licitacion, type Garantia } from '@/lib/comercial-data'
import { cn } from '@/lib/utils'

const garantiaStyles: Record<Garantia['estatus'], string> = {
  Vigente: 'bg-success/15 text-success border-success/20',
  'Por emitir': 'bg-accent/15 text-accent border-accent/20',
  Vencida: 'bg-destructive/15 text-destructive border-destructive/20',
}

const docTipoStyles: Record<Licitacion['documentos'][number]['tipo'], string> = {
  Técnica: 'bg-secondary text-primary',
  Económica: 'bg-accent/15 text-accent',
  Legal: 'bg-muted text-muted-foreground',
}

export function LicitacionDetail({ lic }: { lic: Licitacion }) {
  const router = useRouter()
  const [estatus, setEstatus] = useState(lic.estatus)
  const total = lic.partidas.reduce((a, p) => a + p.importe, 0)

  function convertirEnObra() {
    setEstatus('Ganada')
    toast.success('Licitación marcada como ganada', {
      description: 'Se generó una nueva obra a partir del concurso adjudicado.',
      action: {
        label: 'Ir a Proyectos',
        onClick: () => router.push('/'),
      },
    })
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Comercial', href: '/crm' },
          { label: 'Licitaciones', href: '/licitaciones' },
          { label: lic.numero },
        ]}
        title={lic.obra}
        description={`${lic.numero} · ${lic.modalidad}`}
        action={
          <>
            <Button
              variant="outline"
              size="sm"
              render={<Link href="/licitaciones" />}
            >
              <ArrowLeft className="size-4" /> Volver
            </Button>
            {estatus === 'Ganada' ? (
              <Badge
                variant="outline"
                className={cn('h-8 gap-1 px-3', estatusStyles.Ganada)}
              >
                <Trophy className="size-3.5" /> Ganada
              </Badge>
            ) : (
              <MarcarGanadaDialog
                obra={lic.obra}
                onConfirm={convertirEnObra}
                disabled={estatus === 'Perdida'}
              />
            )}
          </>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs defaultValue="datos" className="gap-4">
          <TabsList className="flex-wrap">
            <TabsTrigger value="datos">Datos</TabsTrigger>
            <TabsTrigger value="propuesta">
              Propuesta técnica y económica
            </TabsTrigger>
            <TabsTrigger value="garantias">Garantías / Fianzas</TabsTrigger>
          </TabsList>

          {/* DATOS */}
          <TabsContent value="datos" className="mt-0">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">
                    Datos generales del concurso
                  </CardTitle>
                  <CardDescription>
                    Información de la convocatoria y fechas clave.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-5 sm:grid-cols-2">
                  <DatoItem icon={Building2} label="Cliente" value={lic.cliente} />
                  <DatoItem
                    icon={MapPin}
                    label="Ubicación"
                    value={lic.ubicacion}
                  />
                  <DatoItem
                    icon={FileText}
                    label="Modalidad"
                    value={lic.modalidad}
                  />
                  <DatoItem
                    icon={User}
                    label="Responsable"
                    value={lic.responsable}
                  />
                  <DatoItem
                    icon={CalendarDays}
                    label="Publicación"
                    value={fmtFecha(lic.publicacion)}
                  />
                  <DatoItem
                    icon={CalendarDays}
                    label="Presentación"
                    value={fmtFecha(lic.presentacion)}
                  />
                  <DatoItem
                    icon={CalendarDays}
                    label="Fallo"
                    value={fmtFecha(lic.fallo)}
                  />
                  <DatoItem
                    icon={Receipt}
                    label="Monto de la propuesta"
                    value={formatMXN(lic.monto)}
                  />
                </CardContent>
              </Card>

              <Card className="gap-0">
                <CardHeader>
                  <CardTitle className="text-base">Estatus</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn('px-3 py-1', estatusStyles[estatus])}
                    >
                      {estatus}
                    </Badge>
                  </div>
                  <Separator />
                  <dl className="flex flex-col gap-3 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Documentos</dt>
                      <dd className="font-medium tabular-nums">
                        {lic.documentos.length}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Garantías</dt>
                      <dd className="font-medium tabular-nums">
                        {lic.garantias.length}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Monto propuesta</dt>
                      <dd className="font-medium tabular-nums">
                        {formatMXN(lic.monto, true)}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* PROPUESTA */}
          <TabsContent value="propuesta" className="mt-0">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">
                    Propuesta económica
                  </CardTitle>
                  <CardDescription>
                    Desglose por partidas principales.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="pl-6">Concepto</TableHead>
                        <TableHead className="text-right">Importe</TableHead>
                        <TableHead className="pr-6 text-right">% del total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lic.partidas.map((p) => (
                        <TableRow key={p.concepto}>
                          <TableCell className="pl-6 font-medium">
                            {p.concepto}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMXN(p.importe)}
                          </TableCell>
                          <TableCell className="pr-6 text-right text-muted-foreground tabular-nums">
                            {Math.round((p.importe / total) * 100)}%
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="border-t-2 font-semibold hover:bg-transparent">
                        <TableCell className="pl-6">Total propuesta</TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatMXN(total)}
                        </TableCell>
                        <TableCell className="pr-6 text-right tabular-nums">
                          100%
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Documentos</CardTitle>
                  <CardDescription>
                    Propuesta técnica, económica y legal.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {lic.documentos.map((d) => (
                    <div
                      key={d.nombre}
                      className="flex items-center gap-3 rounded-md border p-3"
                    >
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-md',
                          docTipoStyles[d.tipo],
                        )}
                      >
                        <FileText className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{d.nombre}</p>
                        <p className="text-xs text-muted-foreground">
                          {d.tipo} · {d.tamano} · {fmtFecha(d.fecha)}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="size-8">
                        <Download className="size-4" />
                        <span className="sr-only">Descargar {d.nombre}</span>
                      </Button>
                    </div>
                  ))}
                  {lic.documentos.length === 0 && (
                    <p className="py-6 text-center text-sm text-muted-foreground">
                      Sin documentos cargados.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* GARANTIAS */}
          <TabsContent value="garantias" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Garantías y fianzas</CardTitle>
                <CardDescription>
                  Pólizas asociadas al concurso y su vigencia.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="pl-6">Tipo</TableHead>
                        <TableHead>Afianzadora</TableHead>
                        <TableHead className="text-right">Monto</TableHead>
                        <TableHead>Vigencia</TableHead>
                        <TableHead className="pr-6">Estatus</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lic.garantias.map((g) => (
                        <TableRow key={g.tipo}>
                          <TableCell className="pl-6">
                            <div className="flex items-center gap-2 font-medium">
                              <ShieldCheck className="size-4 text-primary" />
                              {g.tipo}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">
                            {g.afianzadora}
                          </TableCell>
                          <TableCell className="text-right tabular-nums">
                            {formatMXN(g.monto)}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums">
                            {fmtFecha(g.vigencia)}
                          </TableCell>
                          <TableCell className="pr-6">
                            <Badge
                              variant="outline"
                              className={cn(garantiaStyles[g.estatus])}
                            >
                              {g.estatus}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                      {lic.garantias.length === 0 && (
                        <TableRow className="hover:bg-transparent">
                          <TableCell
                            colSpan={5}
                            className="py-12 text-center text-sm text-muted-foreground"
                          >
                            No hay garantías registradas para este concurso.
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

function DatoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium leading-snug">{value}</p>
      </div>
    </div>
  )
}

function MarcarGanadaDialog({
  obra,
  onConfirm,
  disabled,
}: {
  obra: string
  onConfirm: () => void
  disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm" disabled={disabled}>
            <CheckCircle2 className="size-4" /> Marcar como ganada
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trophy className="size-5 text-accent" /> Convertir en obra
          </DialogTitle>
          <DialogDescription>
            Esta licitación se marcará como{' '}
            <span className="font-medium text-foreground">ganada</span> y se
            creará una nueva obra a partir de la propuesta adjudicada.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-md border bg-muted/40 p-3 text-sm">
          <p className="text-xs text-muted-foreground">Obra a generar</p>
          <p className="font-medium">{obra}</p>
        </div>
        <DialogFooter>
          <DialogClose
            render={
              <Button type="button" variant="outline">
                Cancelar
              </Button>
            }
          />
          <Button
            onClick={() => {
              onConfirm()
              setOpen(false)
            }}
          >
            <CheckCircle2 className="size-4" /> Confirmar y crear obra
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
