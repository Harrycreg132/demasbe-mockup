'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import {
  analisis,
  charlas,
  inspeccionesEPP,
  riesgoMeta,
  proyectoHSEDe,
  fmtFecha,
} from '@/lib/sspa-hse-data'
import { ClipboardList, MessagesSquare, HardHat, Users } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function AnalisisCharlas() {
  return (
    <div className="flex flex-col gap-4">
      {/* ATS / JSA */}
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="flex items-center gap-2 text-base">
            <ClipboardList className="size-4 text-primary" /> Análisis de Trabajo Seguro (ATS / JSA)
          </CardTitle>
          <CardDescription>
            Identificación de peligros por paso de la actividad, controles y riesgo residual.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {analisis.map((a) => (
            <div key={a.id} className="rounded-lg border border-border">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={cn('text-[11px]', tono.accent)}>{a.tipo}</Badge>
                  <span className="text-sm font-medium tabular-nums">{a.folio}</span>
                  <span className="text-sm text-muted-foreground">· {a.actividad}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="size-3" /> {a.participantes}</span>
                  <span>{proyectoHSEDe(a.proyectoId)?.codigo}</span>
                  <span className="tabular-nums">{fmtFecha(a.fecha)}</span>
                  <span className="flex items-center gap-1">
                    Riesgo residual
                    <Badge variant="outline" className={cn('text-[11px]', tono[riesgoMeta[a.riesgoResidual].tono])}>
                      {riesgoMeta[a.riesgoResidual].label}
                    </Badge>
                  </span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[28%]">Paso de la actividad</TableHead>
                      <TableHead className="w-[26%]">Peligro</TableHead>
                      <TableHead>Control</TableHead>
                      <TableHead className="text-right">Riesgo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {a.pasos.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="text-sm">{p.paso}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{p.peligro}</TableCell>
                        <TableCell className="text-sm">{p.control}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline" className={cn('text-[11px]', tono[riesgoMeta[p.riesgo].tono])}>
                            {riesgoMeta[p.riesgo].label}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Charlas */}
        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="flex items-center gap-2 text-base">
              <MessagesSquare className="size-4 text-primary" /> Charlas de seguridad (toolbox talks)
            </CardTitle>
            <CardDescription>Pláticas de 5 minutos por frente de obra.</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tema</TableHead>
                    <TableHead>Frente</TableHead>
                    <TableHead className="text-right">Asist.</TableHead>
                    <TableHead className="text-right">Fecha</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {charlas.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>
                        <p className="text-sm font-medium">{c.tema}</p>
                        <p className="text-[11px] text-muted-foreground">{c.responsable} · {c.duracionMin} min</p>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{c.frente}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums">{c.asistentes}</TableCell>
                      <TableCell className="text-right text-sm tabular-nums">{fmtFecha(c.fecha)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Inspecciones EPP */}
        <Card>
          <CardHeader className="gap-1">
            <CardTitle className="flex items-center gap-2 text-base">
              <HardHat className="size-4 text-primary" /> Inspecciones de EPP
            </CardTitle>
            <CardDescription>Revisión de equipo de protección personal por frente.</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Frente / inspector</TableHead>
                    <TableHead className="text-right">Conf.</TableHead>
                    <TableHead>Hallazgos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inspeccionesEPP.map((e) => {
                    const ok = e.conformes === e.revisados
                    return (
                      <TableRow key={e.id}>
                        <TableCell>
                          <p className="text-sm font-medium">{e.frente}</p>
                          <p className="text-[11px] text-muted-foreground">{e.inspector} · {fmtFecha(e.fecha)}</p>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline" className={cn('text-[11px] tabular-nums', ok ? tono.success : tono.warning)}>
                            {e.conformes}/{e.revisados}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{e.hallazgos}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
