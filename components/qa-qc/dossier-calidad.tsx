'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import {
  seccionesDossier,
  estadoSeccionMeta,
  resumenDossier,
  fmtPct,
} from '@/lib/qa-qc-data'
import { FolderArchive, FileCheck2, Files, BookCheck, Download, FileText } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function DossierCalidad() {
  const r = resumenDossier()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Files} label="Documentos" valor={`${r.recopilados}/${r.totalDocs}`} detalle="Recopilados" t="primary" />
        <KpiCard icon={BookCheck} label="Secciones completas" valor={`${r.completas}/${r.secciones}`} detalle="Del data book" t="success" />
        <KpiCard icon={FileCheck2} label="Avance del dossier" valor={fmtPct(r.avance)} detalle="Documentación" t={r.avance >= 80 ? 'success' : 'warning'} />
        <KpiCard icon={FolderArchive} label="Estado" valor={r.avance >= 100 ? 'Listo' : 'En integración'} detalle="Para entrega al cliente" t="accent" />
      </div>

      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="text-base">Dossier / Data Book de calidad</CardTitle>
              <CardDescription>Generador de la documentación final de calidad para entrega al cliente</CardDescription>
            </div>
            <Button size="sm" disabled={r.avance < 100}>
              <Download className="size-4" /> Generar dossier (PDF)
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <Progress value={r.avance} className="h-2" />
            <span className="shrink-0 text-sm font-medium tabular-nums">{fmtPct(r.avance)}</span>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {seccionesDossier.map((s) => {
            const em = estadoSeccionMeta[s.estado]
            const pct = s.documentos ? (s.recopilados / s.documentos) * 100 : 0
            return (
              <div key={s.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-sm font-semibold tabular-nums text-muted-foreground">
                  {s.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <FileText className="size-3.5 text-muted-foreground" /> {s.seccion}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-muted-foreground tabular-nums">{s.recopilados}/{s.documentos} docs</span>
                      <Badge variant="outline" className={cn('text-[11px]', tono[em.tono])}>{em.label}</Badge>
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{s.descripcion}</p>
                  <Progress value={pct} className="mt-2 h-1.5" />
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
  icon: typeof Files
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
