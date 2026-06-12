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
  asistenciaSemana,
  semanaActual,
  listasRaya,
  empleadoDe,
  proyectoRHDe,
  marcaMeta,
  estadoRayaMeta,
  importeRenglon,
  totalRaya,
  diasTrabajados,
  formatMXN,
  fmtFecha,
  type MarcaDia,
} from '@/lib/rh-nomina-data'
import { CalendarCheck, ClipboardList, Banknote } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

const marcaColor: Record<MarcaDia, string> = {
  A: 'bg-success/15 text-success border-success/30',
  F: 'bg-destructive/15 text-destructive border-destructive/30',
  P: 'bg-warning/15 text-warning-foreground border-warning/30',
  I: 'bg-accent/15 text-accent border-accent/30',
  D: 'bg-muted text-muted-foreground border-border',
  V: 'bg-secondary text-primary border-primary/30',
}

const diasSemana = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
const ciclo: MarcaDia[] = ['A', 'F', 'P', 'I', 'D', 'V']

export function AsistenciaRaya() {
  // Captura manual editable en memoria
  const [registros, setRegistros] = useState(() =>
    asistenciaSemana.map((r) => ({ ...r, dias: [...r.dias] })),
  )

  function ciclarMarca(empIdx: number, diaIdx: number) {
    setRegistros((prev) =>
      prev.map((r, i) => {
        if (i !== empIdx) return r
        const actual = r.dias[diaIdx]
        const next = ciclo[(ciclo.indexOf(actual) + 1) % ciclo.length]
        const dias = [...r.dias]
        dias[diaIdx] = next
        return { ...r, dias }
      }),
    )
  }

  const proyecto = proyectoRHDe(semanaActual.proyectoId)

  return (
    <div className="flex flex-col gap-4">
      {/* Captura manual de asistencia */}
      <Card>
        <CardHeader className="flex-row flex-wrap items-start justify-between gap-3 space-y-0">
          <div className="space-y-1">
            <CardTitle className="text-base">Captura manual de asistencia</CardTitle>
            <CardDescription>
              Semana {semanaActual.numero} · {fmtFecha(semanaActual.inicio)} al {fmtFecha(semanaActual.fin)} · {proyecto?.codigo} {proyecto?.nombre}. Toca cada día para registrar la marca (sin biométricos).
            </CardDescription>
          </div>
          <Button size="sm" variant="outline">
            <CalendarCheck className="size-4" /> Guardar asistencia
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[180px]">Empleado</TableHead>
                  {diasSemana.map((d, i) => (
                    <TableHead key={i} className="text-center">{d}</TableHead>
                  ))}
                  <TableHead className="text-right">Días</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registros.map((r, empIdx) => {
                  const emp = empleadoDe(r.empleadoId)
                  return (
                    <TableRow key={r.empleadoId}>
                      <TableCell>
                        <p className="text-sm font-medium">{emp?.nombre}</p>
                        <p className="text-[11px] text-muted-foreground">{emp?.numero} · {emp?.puesto}</p>
                      </TableCell>
                      {r.dias.map((d, diaIdx) => (
                        <TableCell key={diaIdx} className="text-center">
                          <button
                            type="button"
                            onClick={() => ciclarMarca(empIdx, diaIdx)}
                            className={cn(
                              'inline-flex size-8 items-center justify-center rounded-md border text-xs font-semibold transition-colors',
                              marcaColor[d],
                            )}
                            title={marcaMeta[d].label}
                          >
                            {d}
                          </button>
                        </TableCell>
                      ))}
                      <TableCell className="text-right text-sm font-semibold tabular-nums">
                        {diasTrabajados(r.dias)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
          {/* Leyenda */}
          <div className="flex flex-wrap gap-2">
            {ciclo.map((m) => (
              <span key={m} className={cn('flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px]', marcaColor[m])}>
                <span className="font-bold">{m}</span> {marcaMeta[m].label}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Listas de raya por obra */}
      <div className="grid grid-cols-1 gap-4">
        {listasRaya.map((lr) => {
          const proy = proyectoRHDe(lr.proyectoId)
          const meta = estadoRayaMeta[lr.estado]
          return (
            <Card key={lr.id}>
              <CardHeader className="flex-row flex-wrap items-start justify-between gap-3 space-y-0">
                <div className="space-y-1">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <ClipboardList className="size-4 text-muted-foreground" />
                    Lista de raya · {proy?.codigo} {proy?.nombre}
                  </CardTitle>
                  <CardDescription>
                    Semana {lr.semana} · {fmtFecha(lr.inicio)} al {fmtFecha(lr.fin)}
                  </CardDescription>
                </div>
                <Badge variant="outline" className={cn(tono[meta.tono])}>{meta.label}</Badge>
              </CardHeader>
              <CardContent className="px-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Empleado</TableHead>
                        <TableHead className="text-right">Días</TableHead>
                        <TableHead className="text-right">H. extra</TableHead>
                        <TableHead className="text-right">Salario diario</TableHead>
                        <TableHead className="text-right">Importe</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lr.renglones.map((rg) => {
                        const emp = empleadoDe(rg.empleadoId)
                        return (
                          <TableRow key={rg.empleadoId}>
                            <TableCell>
                              <p className="text-sm font-medium">{emp?.nombre}</p>
                              <p className="text-[11px] text-muted-foreground">{emp?.numero} · {emp?.categoria}</p>
                            </TableCell>
                            <TableCell className="text-right text-sm tabular-nums">{rg.diasLaborados}</TableCell>
                            <TableCell className="text-right text-sm tabular-nums">{rg.horasExtra}</TableCell>
                            <TableCell className="text-right text-sm tabular-nums">{formatMXN(rg.salarioDiario, true)}</TableCell>
                            <TableCell className="text-right text-sm font-semibold tabular-nums">{formatMXN(importeRenglon(rg), true)}</TableCell>
                          </TableRow>
                        )
                      })}
                      <TableRow className="bg-muted/40">
                        <TableCell className="text-sm font-semibold">
                          <span className="flex items-center gap-1.5"><Banknote className="size-4" /> Total lista de raya</span>
                        </TableCell>
                        <TableCell colSpan={3} />
                        <TableCell className="text-right text-base font-bold tabular-nums">{formatMXN(totalRaya(lr), true)}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
