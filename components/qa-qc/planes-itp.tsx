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
import { cn } from '@/lib/utils'
import {
  planesITP,
  puntoMeta,
  estadoActividadMeta,
  proyectoQCDe,
  resumenITP,
  fmtFecha,
  fmtPct,
  type PlanITP,
  type PuntoIntervencion,
} from '@/lib/qa-qc-data'
import { ClipboardList, CheckCircle2, Loader2, Hand } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

function PuntoCell({ p }: { p: PuntoIntervencion }) {
  const m = puntoMeta[p]
  return (
    <span className={cn('inline-flex size-6 items-center justify-center rounded-md border text-[11px] font-semibold', tono[m.tono])}>
      {p}
    </span>
  )
}

export function PlanesItp() {
  const [sel, setSel] = useState<PlanITP>(planesITP[0])
  const r = resumenITP(sel)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={ClipboardList} label="Actividades del plan" valor={`${r.total}`} detalle={sel.codigo} t="primary" />
        <KpiCard icon={CheckCircle2} label="Aprobadas" valor={`${r.aprobado}`} detalle={`${fmtPct(r.avance)} de avance`} t="success" />
        <KpiCard icon={Loader2} label="En proceso" valor={`${r.enProceso}`} detalle="Bajo inspección" t="warning" />
        <KpiCard icon={Hand} label="Puntos Hold" valor={`${r.holds}`} detalle="Cliente / tercero" t="destructive" />
      </div>

      <div className="flex flex-wrap gap-2">
        {planesITP.map((p) => {
          const activo = sel.id === p.id
          return (
            <button
              key={p.id}
              onClick={() => setSel(p)}
              className={cn(
                'flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-colors',
                activo ? 'border-primary bg-secondary' : 'border-border hover:bg-muted/50',
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium tabular-nums">{p.codigo}</span>
                <Badge variant="outline" className="text-[11px]">Rev. {p.rev}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{p.titulo}</p>
              <span className="text-[11px] text-muted-foreground">{proyectoQCDe(p.proyectoId)?.nombre} · {p.disciplina}</span>
            </button>
          )
        })}
      </div>

      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">{sel.titulo}</CardTitle>
            <span className="text-xs text-muted-foreground tabular-nums">Aprobado {fmtFecha(sel.fecha)}</span>
          </div>
          <CardDescription>
            Puntos de intervención: H = Hold · W = Witness · R = Review · M = Monitor
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">#</th>
                  <th className="pb-2 pr-3 font-medium">Actividad</th>
                  <th className="pb-2 pr-3 font-medium">Norma / Criterio</th>
                  <th className="pb-2 pr-3 text-center font-medium">Contr.</th>
                  <th className="pb-2 pr-3 text-center font-medium">Cliente</th>
                  <th className="pb-2 pr-3 text-center font-medium">3°</th>
                  <th className="pb-2 pr-3 font-medium">Registro</th>
                  <th className="pb-2 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {sel.actividades.map((a) => {
                  const em = estadoActividadMeta[a.estado]
                  return (
                    <tr key={a.num} className="border-b border-border/60 align-top">
                      <td className="py-2 pr-3 tabular-nums text-muted-foreground">{a.num}</td>
                      <td className="py-2 pr-3">{a.actividad}</td>
                      <td className="py-2 pr-3">
                        <p>{a.norma}</p>
                        <p className="text-[11px] text-muted-foreground">{a.criterio}</p>
                      </td>
                      <td className="py-2 pr-3 text-center"><PuntoCell p={a.contratista} /></td>
                      <td className="py-2 pr-3 text-center"><PuntoCell p={a.cliente} /></td>
                      <td className="py-2 pr-3 text-center"><PuntoCell p={a.tercero} /></td>
                      <td className="py-2 pr-3 text-[11px] text-muted-foreground">{a.registro}</td>
                      <td className="py-2">
                        <Badge variant="outline" className={cn('text-[11px]', tono[em.tono])}>{em.label}</Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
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
  icon: typeof ClipboardList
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
          <p className="truncate text-[11px] text-muted-foreground">{detalle}</p>
        </div>
      </CardContent>
    </Card>
  )
}
