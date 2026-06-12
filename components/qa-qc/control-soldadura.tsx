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
  juntas,
  estadoJuntaMeta,
  resumenJuntas,
  soldadores,
  wpsList,
  lotesColada,
  estadoVigencia,
  vigenciaMeta,
  diasParaVencer,
  proyectoQCDe,
  fmtFecha,
  fmtPct,
} from '@/lib/qa-qc-data'
import { Spline, CheckCircle2, Wrench, BadgeCheck, FileText, Layers } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function ControlSoldadura() {
  const r = resumenJuntas()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Spline} label="Juntas totales" valor={`${r.total}`} detalle={`${r.soldadas} soldadas`} t="primary" />
        <KpiCard icon={CheckCircle2} label="Aceptadas" valor={`${r.aceptadas}`} detalle="Liberadas por QC" t="success" />
        <KpiCard icon={Wrench} label="En reparación" valor={`${r.reparacion}`} detalle="Reparación / rechazo" t="warning" />
        <KpiCard icon={BadgeCheck} label="Tasa reparación" valor={fmtPct(r.tasaReparacion)} detalle="Sobre soldadas" t={r.tasaReparacion > 5 ? 'destructive' : 'success'} />
      </div>

      {/* Mapa de juntas */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Mapa de juntas (weld map)</CardTitle>
          <CardDescription>Trazabilidad junta → soldador calificado · WPS · colada de material · NDT aplicados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Junta</th>
                  <th className="pb-2 pr-3 font-medium">Línea / Ø</th>
                  <th className="pb-2 pr-3 font-medium">WPS</th>
                  <th className="pb-2 pr-3 font-medium">Soldador</th>
                  <th className="pb-2 pr-3 font-medium">Colada</th>
                  <th className="pb-2 pr-3 font-medium">NDT</th>
                  <th className="pb-2 pr-3 font-medium">Fecha</th>
                  <th className="pb-2 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {juntas.map((j) => {
                  const em = estadoJuntaMeta[j.estado]
                  return (
                    <tr key={j.id} className="border-b border-border/60">
                      <td className="py-2 pr-3 font-medium tabular-nums">{j.num}</td>
                      <td className="py-2 pr-3">
                        <p>{j.linea}</p>
                        <p className="text-[11px] text-muted-foreground">{j.diametro} · {j.espesor}</p>
                      </td>
                      <td className="py-2 pr-3 tabular-nums">{j.wps}</td>
                      <td className="py-2 pr-3">
                        <p>{j.soldador}</p>
                        <p className="text-[11px] text-muted-foreground tabular-nums">{j.soldadorId}</p>
                      </td>
                      <td className="py-2 pr-3 tabular-nums">{j.coladaId}</td>
                      <td className="py-2 pr-3">
                        <div className="flex flex-wrap gap-1">
                          {j.ndt.length === 0
                            ? <span className="text-[11px] text-muted-foreground">—</span>
                            : j.ndt.map((n) => (
                                <span key={n} className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">{n}</span>
                              ))}
                        </div>
                      </td>
                      <td className="py-2 pr-3 tabular-nums text-muted-foreground">{fmtFecha(j.fecha)}</td>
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

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Soldadores calificados */}
        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="text-base">Soldadores calificados (WPQ)</CardTitle>
            <CardDescription>Vigencia de calificación y WPS asignados</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {soldadores.map((s) => {
              const ev = estadoVigencia(s.vence)
              const vm = vigenciaMeta[ev]
              const dias = diasParaVencer(s.vence)
              return (
                <div key={s.id} className="flex items-center justify-between gap-2 rounded-lg border border-border p-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">{s.nombre}</p>
                      <Badge variant="outline" className="text-[10px] tabular-nums">{s.estampa}</Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground">{s.procesos} · {s.posiciones} · {s.espesorRango}</p>
                    <p className="text-[11px] text-muted-foreground">WPS: {s.wpsAsignados.join(', ')}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <Badge variant="outline" className={cn('text-[11px]', tono[vm.tono])}>{vm.label}</Badge>
                    <p className="mt-1 text-[11px] text-muted-foreground tabular-nums">
                      {dias < 0 ? `Venció hace ${Math.abs(dias)} d` : `${dias} d`}
                    </p>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* WPS / PQR */}
        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="flex items-center gap-2 text-base"><FileText className="size-4" /> WPS / PQR</CardTitle>
            <CardDescription>Procedimientos de soldadura calificados</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {wpsList.map((w) => (
              <div key={w.id} className="flex items-center justify-between gap-2 rounded-lg border border-border p-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium tabular-nums">{w.codigo}</p>
                    <span className="text-[11px] text-muted-foreground tabular-nums">← {w.pqr}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{w.proceso}</p>
                  <p className="text-[11px] text-muted-foreground">{w.metalBase} · {w.rangoEspesor} · {w.posicion}</p>
                </div>
                <Badge
                  variant="outline"
                  className={cn('shrink-0 text-[11px]', w.estado === 'calificado' ? tono.success : w.estado === 'vencido' ? tono.destructive : tono.warning)}
                >
                  {w.estado === 'calificado' ? 'Calificado' : w.estado === 'vencido' ? 'Vencido' : 'En calificación'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Lotes de material por colada */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="flex items-center gap-2 text-base"><Layers className="size-4" /> Lotes de material por colada</CardTitle>
          <CardDescription>Certificados de calidad (MTR 3.1) trazables por número de colada</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                  <th className="pb-2 pr-3 font-medium">Colada</th>
                  <th className="pb-2 pr-3 font-medium">Material</th>
                  <th className="pb-2 pr-3 font-medium">Norma</th>
                  <th className="pb-2 pr-3 font-medium">Fabricante</th>
                  <th className="pb-2 pr-3 font-medium">Certificado</th>
                  <th className="pb-2 pr-3 font-medium">Cantidad</th>
                  <th className="pb-2 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {lotesColada.map((l) => (
                  <tr key={l.id} className="border-b border-border/60">
                    <td className="py-2 pr-3 font-medium tabular-nums">{l.coladaId}</td>
                    <td className="py-2 pr-3">{l.material}</td>
                    <td className="py-2 pr-3 text-muted-foreground">{l.norma}</td>
                    <td className="py-2 pr-3">{l.fabricante}</td>
                    <td className="py-2 pr-3 tabular-nums text-muted-foreground">{l.certificado}</td>
                    <td className="py-2 pr-3 tabular-nums">{l.cantidad}</td>
                    <td className="py-2">
                      <Badge variant="outline" className={cn('text-[11px]', l.liberado ? tono.success : tono.warning)}>
                        {l.liberado ? 'Liberado' : 'Pendiente'}
                      </Badge>
                    </td>
                  </tr>
                ))}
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
  icon: typeof Spline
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
