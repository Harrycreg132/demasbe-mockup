'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  permisos,
  tipoPermisoMeta,
  estadoPermisoMeta,
  proyectoHSEDe,
  resumenPermisos,
  type PermisoTrabajo,
} from '@/lib/sspa-hse-data'
import {
  FileCheck2,
  Flame,
  ShieldQuestion,
  Ban,
  MapPin,
  Users,
  Clock,
  Check,
  X,
} from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

function fmtHora(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}

export function PermisosTrabajo() {
  const r = resumenPermisos()
  const [sel, setSel] = useState<PermisoTrabajo>(permisos[0])

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={FileCheck2} label="Permisos vigentes" valor={`${r.total}`} detalle="En el periodo" t="primary" />
        <KpiCard icon={Flame} label="Abiertos / autorizados" valor={`${r.abiertos}`} detalle="Trabajo en curso" t="success" />
        <KpiCard icon={ShieldQuestion} label="Por autorizar" valor={`${r.porAutorizar}`} detalle="Pendientes de firma" t="warning" />
        <KpiCard icon={Ban} label="Suspendidos" valor={`${r.suspendidos}`} detalle="Requieren revalidación" t="destructive" />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="gap-1">
            <CardTitle className="text-base">Permisos de trabajo (PTW)</CardTitle>
            <CardDescription>
              Trabajo en caliente, espacio confinado, excavación, izaje y alturas. Selecciona un permiso para ver autorizaciones y medidas.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {permisos.map((p) => {
              const tm = tipoPermisoMeta[p.tipo]
              const em = estadoPermisoMeta[p.estado]
              const activo = sel.id === p.id
              const firmados = p.autorizaciones.filter((a) => a.firmado).length
              return (
                <button
                  key={p.id}
                  onClick={() => setSel(p)}
                  className={cn(
                    'flex flex-col gap-2 rounded-lg border p-3 text-left transition-colors',
                    activo ? 'border-primary bg-secondary' : 'border-border hover:bg-muted/50',
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={cn('text-[11px]', tono[tm.tono])}>{tm.abrev}</Badge>
                      <span className="text-sm font-medium tabular-nums">{p.folio}</span>
                    </div>
                    <Badge variant="outline" className={cn('text-[11px]', tono[em.tono])}>{em.label}</Badge>
                  </div>
                  <p className="text-sm">{p.descripcion}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="size-3" /> {p.ubicacion}</span>
                    <span className="flex items-center gap-1"><Users className="size-3" /> {p.trabajadores} trab.</span>
                    <span className="flex items-center gap-1"><Clock className="size-3" /> {fmtHora(p.fechaInicio)} → {fmtHora(p.fechaFin)}</span>
                    <span className="tabular-nums">Firmas {firmados}/{p.autorizaciones.length}</span>
                  </div>
                </button>
              )
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="gap-1">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base tabular-nums">{sel.folio}</CardTitle>
              <Badge variant="outline" className={cn('text-[11px]', tono[tipoPermisoMeta[sel.tipo].tono])}>
                {tipoPermisoMeta[sel.tipo].label}
              </Badge>
            </div>
            <CardDescription>{sel.descripcion}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <Dato label="Obra" valor={proyectoHSEDe(sel.proyectoId)?.nombre ?? '—'} />
              <Dato label="Frente" valor={sel.frente} />
              <Dato label="Responsable" valor={sel.responsable} />
              <Dato label="Contratista" valor={sel.contratista} />
            </dl>

            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-muted-foreground">Autorizaciones</p>
              <div className="flex flex-col gap-1.5">
                {sel.autorizaciones.map((a, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{a.nombre}</p>
                      <p className="text-[11px] text-muted-foreground">{a.rol}</p>
                    </div>
                    <span className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full',
                      a.firmado ? tono.success : tono.warning,
                    )}>
                      {a.firmado ? <Check className="size-3.5" /> : <X className="size-3.5" />}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-muted-foreground">Medidas de control</p>
              <ul className="flex flex-col gap-1.5">
                {sel.medidas.map((m, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-success" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {sel.estado === 'por_autorizar' && (
              <Button size="sm" className="w-full">Autorizar permiso</Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Dato({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="truncate text-sm">{valor}</dd>
    </div>
  )
}

function KpiCard({
  icon: Icon,
  label,
  valor,
  detalle,
  t,
}: {
  icon: typeof FileCheck2
  label: string
  valor: string
  detalle: string
  t: string
}) {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-4">
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{detalle}</p>
        </div>
      </CardContent>
    </Card>
  )
}
