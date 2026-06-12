'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ComposedChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  AlertTriangle,
  ArrowLeft,
  Boxes,
  Building2,
  Calculator,
  CalendarRange,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileSignature,
  FolderArchive,
  Gauge,
  HardHat,
  MapPin,
  Pencil,
  Plus,
  ShieldAlert,
  User,
  UserPlus,
  Warehouse,
  Activity,
  FileText,
  Download,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { PageHeader } from '@/components/page-header'
import { estatusStyles, desvStyles, tipoStyles } from './estilos'
import {
  formatMXN,
  desviacion,
  kpisObra,
  empresaNombre,
  curvaSPorObra,
  wbsEjemplo,
  frentesEjemplo,
  equipoEjemplo,
  documentosEjemplo,
  hitosEjemplo,
  accesosModulos,
  fmtFecha,
  type Obra,
  type AccesoModulo,
} from '@/lib/proyectos-data'
import { alertas } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const curvaConfig = {
  programado: { label: 'Programado', color: 'var(--chart-5)' },
  real: { label: 'Real', color: 'var(--chart-1)' },
  estimado: { label: 'Estimado', color: 'var(--chart-2)' },
} satisfies ChartConfig

const iconoModulo: Record<AccesoModulo['icono'], typeof Calculator> = {
  presupuesto: Calculator,
  contrato: FileSignature,
  planeacion: CalendarRange,
  control: Activity,
  estimaciones: Gauge,
  almacen: Warehouse,
  calidad: ClipboardCheck,
  sspa: ShieldAlert,
}

const hitoStyles = {
  Completado: 'bg-success/15 text-success border-success/20',
  'En curso': 'bg-accent/15 text-accent border-accent/20',
  Pendiente: 'bg-muted text-muted-foreground',
}

const frenteStyles = {
  'En proceso': 'bg-success/15 text-success border-success/20',
  'Por iniciar': 'bg-secondary text-secondary-foreground',
  Concluido: 'bg-muted text-muted-foreground',
}

export function ObraDetail({ obra }: { obra: Obra }) {
  const d = desviacion(obra)
  const k = kpisObra(obra)
  const curva = curvaSPorObra[obra.id] ?? []

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Obra', href: '/proyectos' },
          { label: 'Proyectos', href: '/proyectos' },
          { label: obra.clave },
        ]}
        title={obra.nombre}
        description={`${obra.clave} · ${obra.cliente}`}
        action={
          <>
            <Button variant="outline" size="sm" render={<Link href="/proyectos" />}>
              <ArrowLeft className="size-4" /> Volver
            </Button>
            <Button size="sm" render={<Link href={`/proyectos/${obra.id}/editar`} />}>
              <Pencil className="size-4" /> Editar
            </Button>
          </>
        }
      />

      {/* Encabezado fijo de obra */}
      <div className="sticky top-14 z-20 border-b bg-card/95 backdrop-blur">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn('text-[11px]', tipoStyles[obra.tipo])}>
              {obra.tipo}
            </Badge>
            <Badge variant="outline" className={cn('text-[11px]', estatusStyles[obra.estatus])}>
              {obra.estatus}
            </Badge>
          </div>
          <HeaderStat label="Avance físico" value={`${obra.avanceFisico}%`} />
          <HeaderStat label="Avance financiero" value={`${obra.avanceFinanciero}%`} />
          <HeaderStat
            label="Monto contratado"
            value={formatMXN(obra.presupuesto, true)}
          />
          <div className="flex items-center gap-2">
            <Avatar className="size-7">
              <AvatarFallback className="bg-primary text-[11px] text-primary-foreground">
                {obra.residente.replace(/^Ing\.?\s|^C\.P\.?\s/, '').split(' ').map((p) => p[0]).slice(0, 2).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="leading-tight">
              <p className="text-[11px] text-muted-foreground">Residente</p>
              <p className="text-xs font-medium">{obra.residente}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 sm:p-6">
        <Tabs defaultValue="resumen" className="gap-4">
          <TabsList className="flex-wrap">
            <TabsTrigger value="resumen">Resumen</TabsTrigger>
            <TabsTrigger value="estructura">Estructura (WBS)</TabsTrigger>
            <TabsTrigger value="frentes">Frentes</TabsTrigger>
            <TabsTrigger value="equipo">Equipo</TabsTrigger>
            <TabsTrigger value="documentos">Documentos</TabsTrigger>
            <TabsTrigger value="modulos">Módulos de la obra</TabsTrigger>
          </TabsList>

          {/* RESUMEN */}
          <TabsContent value="resumen" className="mt-0 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
              <KpiMini label="Presupuesto" value={formatMXN(k.presupuesto, true)} />
              <KpiMini label="Estimado" value={formatMXN(k.estimado, true)} />
              <KpiMini label="Facturado" value={formatMXN(k.facturado, true)} />
              <KpiMini label="Costo real" value={formatMXN(k.costoReal, true)} />
              <KpiMini
                label="Margen"
                value={`${k.margen}%`}
                tone={k.margen >= 12 ? 'success' : k.margen >= 6 ? 'warning' : 'destructive'}
              />
              <KpiMini
                label="Desviación"
                value={`${d.valor > 0 ? '+' : ''}${d.valor} pts`}
                tone={d.estado}
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {/* Curva S */}
              <Card className="lg:col-span-2">
                <CardHeader className="space-y-1">
                  <CardTitle className="text-base">Curva S</CardTitle>
                  <CardDescription>
                    Avance acumulado programado vs. real vs. estimado (%).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {curva.length > 0 ? (
                    <ChartContainer config={curvaConfig} className="h-[300px] w-full">
                      <ComposedChart data={curva} margin={{ left: -16, right: 8, top: 8 }}>
                        <defs>
                          <linearGradient id="fillRealDet" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--color-real)" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="var(--color-real)" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis dataKey="mes" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          tickMargin={4}
                          fontSize={12}
                          domain={[0, 100]}
                          tickFormatter={(v) => `${v}%`}
                        />
                        <ChartTooltip
                          content={<ChartTooltipContent />}
                          formatter={(value, name) => [
                            value == null ? '—' : `${value}%`,
                            curvaConfig[name as keyof typeof curvaConfig]?.label,
                          ]}
                        />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Area
                          dataKey="real"
                          type="monotone"
                          stroke="var(--color-real)"
                          strokeWidth={2.5}
                          fill="url(#fillRealDet)"
                          dot={{ r: 3 }}
                        />
                        <Line
                          dataKey="programado"
                          type="monotone"
                          stroke="var(--color-programado)"
                          strokeWidth={2}
                          strokeDasharray="5 4"
                          dot={false}
                        />
                        <Line
                          dataKey="estimado"
                          type="monotone"
                          stroke="var(--color-estimado)"
                          strokeWidth={2}
                          dot={false}
                        />
                      </ComposedChart>
                    </ChartContainer>
                  ) : (
                    <p className="py-12 text-center text-sm text-muted-foreground">
                      Sin curva S registrada para esta obra todavía.
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Alertas de la obra */}
              <Card>
                <CardHeader className="space-y-1">
                  <CardTitle className="text-base">Alertas de la obra</CardTitle>
                  <CardDescription>Pendientes que requieren atención.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {alertas.slice(0, 4).map((a) => (
                    <div key={a.id} className="flex items-start gap-3 rounded-md border p-3">
                      <span
                        className={cn(
                          'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md',
                          a.severidad === 'alta'
                            ? 'bg-destructive/15 text-destructive'
                            : a.severidad === 'media'
                              ? 'bg-warning/15 text-warning'
                              : 'bg-secondary text-primary',
                        )}
                      >
                        <AlertTriangle className="size-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-snug">{a.titulo}</p>
                        <p className="text-xs text-muted-foreground">{a.detalle}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Línea de tiempo de hitos */}
            <Card>
              <CardHeader className="space-y-1">
                <CardTitle className="text-base">Línea de tiempo de hitos</CardTitle>
                <CardDescription>Eventos clave del programa de obra.</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="relative ml-3 border-l">
                  {hitosEjemplo.map((h) => (
                    <li key={h.id} className="mb-5 ml-5 last:mb-0">
                      <span
                        className={cn(
                          'absolute -left-[7px] flex size-3.5 items-center justify-center rounded-full ring-4 ring-card',
                          h.estado === 'Completado'
                            ? 'bg-success'
                            : h.estado === 'En curso'
                              ? 'bg-accent'
                              : 'bg-muted-foreground/40',
                        )}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium">{h.nombre}</p>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="size-3" /> {fmtFecha(h.fecha)}
                          </span>
                          <Badge variant="outline" className={cn('text-[11px]', hitoStyles[h.estado])}>
                            {h.estado}
                          </Badge>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ESTRUCTURA WBS */}
          <TabsContent value="estructura" className="mt-0">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">Estructura WBS / EDT</CardTitle>
                  <CardDescription>
                    Etapas → Frentes → Conceptos del proyecto.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="size-4" /> Agregar etapa
                </Button>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {wbsEjemplo.map((etapa) => (
                  <Collapsible key={etapa.clave} defaultOpen>
                    <div className="rounded-md border">
                      <CollapsibleTrigger className="group flex w-full items-center gap-3 p-3 text-left">
                        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[panel-open]:rotate-90" />
                        <Boxes className="size-4 shrink-0 text-primary" />
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {etapa.clave}
                        </span>
                        <span className="flex-1 truncate text-sm font-semibold">
                          {etapa.nombre}
                        </span>
                        <Progress value={etapa.avance} className="hidden h-1.5 w-24 sm:block" />
                        <span className="w-10 text-right text-sm font-medium tabular-nums">
                          {etapa.avance}%
                        </span>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="border-t">
                          {etapa.frentes.map((fr) => (
                            <div key={fr.clave} className="border-b last:border-b-0">
                              <div className="flex items-center gap-3 bg-muted/30 px-3 py-2 pl-10">
                                <HardHat className="size-3.5 shrink-0 text-muted-foreground" />
                                <span className="font-mono text-[11px] text-muted-foreground">
                                  {fr.clave}
                                </span>
                                <span className="flex-1 truncate text-sm font-medium">
                                  {fr.nombre}
                                </span>
                                <span className="text-xs tabular-nums text-muted-foreground">
                                  {fr.avance}%
                                </span>
                                <Button size="sm" variant="ghost" className="h-7 gap-1 text-xs text-primary">
                                  <Plus className="size-3" /> Concepto
                                </Button>
                              </div>
                              {fr.conceptos.map((c) => (
                                <div
                                  key={c.clave}
                                  className="flex items-center gap-3 px-3 py-2 pl-16 text-sm"
                                >
                                  <span className="font-mono text-[11px] text-muted-foreground">
                                    {c.clave}
                                  </span>
                                  <span className="flex-1 truncate">{c.nombre}</span>
                                  <Progress value={c.avance} className="hidden h-1.5 w-20 sm:block" />
                                  <span className="w-10 text-right tabular-nums text-muted-foreground">
                                    {c.avance}%
                                  </span>
                                </div>
                              ))}
                            </div>
                          ))}
                          <div className="p-2 pl-10">
                            <Button size="sm" variant="ghost" className="h-7 gap-1 text-xs text-primary">
                              <Plus className="size-3" /> Agregar frente
                            </Button>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </div>
                  </Collapsible>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* FRENTES */}
          <TabsContent value="frentes" className="mt-0">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">Frentes de obra</CardTitle>
                  <CardDescription>Avance y responsable por frente.</CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="size-4" /> Nuevo frente
                </Button>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {frentesEjemplo.map((fr) => (
                  <div
                    key={fr.id}
                    className="flex flex-col gap-2 rounded-md border p-3 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-snug">{fr.nombre}</p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <User className="size-3" /> {fr.responsable}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 sm:w-64">
                      <Progress value={fr.avance} className="h-2 flex-1" />
                      <span className="w-9 text-right text-sm font-medium tabular-nums">
                        {fr.avance}%
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn('w-fit text-[11px]', frenteStyles[fr.estatus])}
                    >
                      {fr.estatus}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* EQUIPO */}
          <TabsContent value="equipo" className="mt-0">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">Equipo del proyecto</CardTitle>
                  <CardDescription>Roles asignados a la obra.</CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <UserPlus className="size-4" /> Asignar personal
                </Button>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {equipoEjemplo.map((m) => (
                  <div key={m.id} className="flex items-center gap-3 rounded-md border p-3">
                    <Avatar className="size-9">
                      <AvatarFallback className="bg-secondary text-xs text-primary">
                        {m.iniciales}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{m.nombre}</p>
                      <p className="text-xs text-muted-foreground">{m.rol}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* DOCUMENTOS */}
          <TabsContent value="documentos" className="mt-0">
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle className="text-base">Expediente de la obra</CardTitle>
                  <CardDescription>
                    Contrato, planos, dossier y permisos.
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline" render={<Link href="/proyectos" />}>
                  <FolderArchive className="size-4" /> Ver expediente
                </Button>
              </CardHeader>
              <CardContent className="grid gap-2 sm:grid-cols-2">
                {documentosEjemplo.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-3 rounded-md border p-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                      <FileText className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{doc.nombre}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.tipo} · {doc.tamano} · {fmtFecha(doc.fecha)}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="size-8">
                      <Download className="size-4" />
                      <span className="sr-only">Descargar {doc.nombre}</span>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* MODULOS */}
          <TabsContent value="modulos" className="mt-0">
            <Card>
              <CardHeader className="space-y-1">
                <CardTitle className="text-base">Módulos de la obra</CardTitle>
                <CardDescription>
                  Accesos contextuales a la información de esta obra.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {accesosModulos.map((m) => {
                  const Icon = iconoModulo[m.icono]
                  return (
                    <Link
                      key={m.titulo}
                      href={m.href}
                      className="group flex flex-col gap-2 rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-secondary/40"
                    >
                      <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-primary">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{m.titulo}</p>
                        <p className="text-xs text-muted-foreground">{m.descripcion}</p>
                      </div>
                    </Link>
                  )
                })}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Datos generales abajo */}
        <Card className="mt-4">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Datos generales</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DatoItem icon={Building2} label="Empresa propietaria" value={empresaNombre(obra.empresaId)} />
            <DatoItem icon={User} label="Cliente" value={obra.cliente} />
            <DatoItem icon={MapPin} label="Ubicación" value={obra.ubicacion} />
            <DatoItem icon={CalendarRange} label="Inicio programado" value={obra.inicio} />
            <DatoItem icon={CalendarRange} label="Fin programado" value={obra.fin} />
            <DatoItem
              icon={obra.origen === 'Licitación ganada' ? CheckCircle2 : Boxes}
              label="Origen"
              value={obra.origen}
            />
            <div className="sm:col-span-2 lg:col-span-3">
              <p className="text-xs text-muted-foreground">Descripción</p>
              <p className="mt-0.5 text-pretty text-sm leading-relaxed">{obra.descripcion}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

function HeaderStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="leading-tight">
      <p className="text-[11px] text-muted-foreground">{label}</p>
      <p className="text-sm font-bold tabular-nums">{value}</p>
    </div>
  )
}

function KpiMini({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone?: 'success' | 'warning' | 'destructive'
}) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-3">
        <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
        <p
          className={cn(
            'text-lg font-bold tracking-tight tabular-nums',
            tone === 'success' && 'text-success',
            tone === 'warning' && 'text-warning',
            tone === 'destructive' && 'text-destructive',
          )}
        >
          {value}
        </p>
      </CardContent>
    </Card>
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
