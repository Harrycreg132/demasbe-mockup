'use client'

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
  ensayosNDT,
  tipoNDTMeta,
  resultadoNDTMeta,
  resumenNDT,
  pruebasHidro,
  ncrs,
  estadoNCRMeta,
  disposicionMeta,
  resumenNCR,
  proyectoQCDe,
  fmtFecha,
  fmtPct,
} from '@/lib/qa-qc-data'
import { ScanLine, CheckCircle2, XCircle, Gauge, FileWarning } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

const hidroMeta: Record<string, { label: string; tono: string }> = {
  aprobada: { label: 'Aprobada', tono: 'success' },
  fallida: { label: 'Fallida', tono: 'destructive' },
  programada: { label: 'Programada', tono: 'accent' },
}

export function EnsayosNcr() {
  const rn = resumenNDT()
  const rc = resumenNCR()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={ScanLine} label="Ensayos NDT" valor={`${rn.total}`} detalle={`${rn.pendientes} pendientes`} t="primary" />
        <KpiCard icon={CheckCircle2} label="Aceptados" valor={`${rn.aceptados}`} detalle="RT / UT / PT" t="success" />
        <KpiCard icon={XCircle} label="Tasa de rechazo" valor={fmtPct(rn.tasaRechazo)} detalle={`${rn.rechazados} rechazados`} t={rn.tasaRechazo > 5 ? 'destructive' : 'warning'} />
        <KpiCard icon={FileWarning} label="NCR abiertas" valor={`${rc.abiertas + rc.enDisposicion}`} detalle={`${rc.cerradas} cerradas`} t={rc.abiertas + rc.enDisposicion > 0 ? 'destructive' : 'success'} />
      </div>

      {/* Ensayos NDT */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Ensayos no destructivos (NDT)</CardTitle>
          <CardDescription>Radiografía (RT), ultrasonido (UT) y líquidos penetrantes (PT) con resultados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Reporte</th>
                  <th className="pb-2 pr-3 font-medium">Tipo</th>
                  <th className="pb-2 pr-3 font-medium">Junta</th>
                  <th className="pb-2 pr-3 font-medium">Técnico / Norma</th>
                  <th className="pb-2 pr-3 font-medium">Fecha</th>
                  <th className="pb-2 pr-3 font-medium">Hallazgo</th>
                  <th className="pb-2 font-medium">Resultado</th>
                </tr>
              </thead>
              <tbody>
                {ensayosNDT.map((e) => {
                  const tm = tipoNDTMeta[e.tipo]
                  const rm = resultadoNDTMeta[e.resultado]
                  return (
                    <tr key={e.id} className="border-b border-border/60">
                      <td className="py-2 pr-3 font-medium tabular-nums">{e.reporte}</td>
                      <td className="py-2 pr-3">
                        <Badge variant="outline" className={cn('text-[11px]', tono[tm.tono])}>{e.tipo}</Badge>
                      </td>
                      <td className="py-2 pr-3 tabular-nums">{e.juntaNum}</td>
                      <td className="py-2 pr-3">
                        <p className="text-xs">{e.tecnico}</p>
                        <p className="text-[11px] text-muted-foreground">{e.norma}</p>
                      </td>
                      <td className="py-2 pr-3 tabular-nums text-muted-foreground">{fmtFecha(e.fecha)}</td>
                      <td className="py-2 pr-3 text-xs text-muted-foreground">{e.hallazgo}</td>
                      <td className="py-2">
                        <Badge variant="outline" className={cn('text-[11px]', tono[rm.tono])}>{rm.label}</Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pruebas hidrostáticas */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="flex items-center gap-2 text-base"><Gauge className="size-4" /> Pruebas hidrostáticas</CardTitle>
          <CardDescription>Protocolos de presión por sistema (presión de prueba = 1.25 × diseño)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Reporte</th>
                  <th className="pb-2 pr-3 font-medium">Sistema</th>
                  <th className="pb-2 pr-3 text-right font-medium">P. diseño</th>
                  <th className="pb-2 pr-3 text-right font-medium">P. prueba</th>
                  <th className="pb-2 pr-3 font-medium">Duración</th>
                  <th className="pb-2 pr-3 font-medium">Medio</th>
                  <th className="pb-2 pr-3 font-medium">Fecha</th>
                  <th className="pb-2 font-medium">Resultado</th>
                </tr>
              </thead>
              <tbody>
                {pruebasHidro.map((h) => {
                  const hm = hidroMeta[h.resultado]
                  return (
                    <tr key={h.id} className="border-b border-border/60">
                      <td className="py-2 pr-3 font-medium tabular-nums">{h.reporte}</td>
                      <td className="py-2 pr-3">{h.sistema}</td>
                      <td className="py-2 pr-3 text-right tabular-nums">{h.presionDiseno} bar</td>
                      <td className="py-2 pr-3 text-right tabular-nums font-medium">{h.presionPrueba} bar</td>
                      <td className="py-2 pr-3 tabular-nums">{h.duracion}</td>
                      <td className="py-2 pr-3 text-muted-foreground">{h.medio}</td>
                      <td className="py-2 pr-3 tabular-nums text-muted-foreground">{fmtFecha(h.fecha)}</td>
                      <td className="py-2">
                        <Badge variant="outline" className={cn('text-[11px]', tono[hm.tono])}>{hm.label}</Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* No conformidades */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">No conformidades (NCR)</CardTitle>
          <CardDescription>Reportes con disposición y seguimiento de cierre</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {ncrs.map((n) => {
            const sm = estadoNCRMeta[n.estado]
            const dm = disposicionMeta[n.disposicion]
            return (
              <div key={n.id} className="flex flex-col gap-2 rounded-lg border border-border p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium tabular-nums">{n.folio}</span>
                    <span className="text-sm">{n.titulo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={cn('text-[11px]', tono[dm.tono])}>{dm.label}</Badge>
                    <Badge variant="outline" className={cn('text-[11px]', tono[sm.tono])}>{sm.label}</Badge>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{n.descripcion}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  <span>{proyectoQCDe(n.proyectoId)?.nombre}</span>
                  <span>·</span>
                  <span>Origen: {n.origen}</span>
                  <span>·</span>
                  <span>{n.norma}</span>
                  <span>·</span>
                  <span>{n.responsable}</span>
                  <span>·</span>
                  <span className="tabular-nums">Abierta {fmtFecha(n.fechaApertura)}{n.fechaCierre ? ` → Cerrada ${fmtFecha(n.fechaCierre)}` : ''}</span>
                </div>
              </div>
            )
          })}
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
  icon: typeof ScanLine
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
