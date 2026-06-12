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
  empleados,
  movimientos,
  empleadoDe,
  proyectoRHDe,
  tipoContratoMeta,
  estadoEmpleadoMeta,
  movimientoMeta,
  resumenPlantilla,
  formatMXN,
  fmtFecha,
  type Empleado,
} from '@/lib/rh-nomina-data'
import {
  Users,
  UserCheck,
  FileSignature,
  FolderArchive,
  MapPin,
  IdCard,
  ArrowRightLeft,
} from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  primary: 'border-primary/20 bg-secondary text-primary',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function ExpedientesEmpleados() {
  const r = resumenPlantilla()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Users} label="Plantilla total" valor={`${r.total}`} detalle={`${r.activos} activos · ${r.bajas} bajas`} t="primary" />
        <KpiCard icon={UserCheck} label="Personal activo" valor={`${r.activos}`} detalle="En obra y staff" t="success" />
        <KpiCard icon={FileSignature} label="Obra determinada" valor={`${r.obraDeterminada}`} detalle="Contratos por obra" t="accent" />
        <KpiCard icon={FolderArchive} label="Expedientes incompletos" valor={`${r.expedientesIncompletos}`} detalle="Documentos pendientes" t="warning" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {empleados.map((e) => (
          <EmpleadoCard key={e.id} empleado={e} />
        ))}
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Movimientos afiliatorios (altas / bajas)</CardTitle>
          <CardDescription>
            Altas, bajas y reingresos con aviso al IMSS (IDSE).
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Movimiento</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Aviso IMSS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {movimientos.map((m) => {
                  const emp = empleadoDe(m.empleadoId)
                  const meta = movimientoMeta[m.tipo]
                  return (
                    <TableRow key={m.id}>
                      <TableCell>
                        <p className="text-sm font-medium">{emp?.nombre}</p>
                        <p className="text-[11px] text-muted-foreground">{emp?.numero} · {emp?.puesto}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', tono[meta.tono])}>
                          <ArrowRightLeft className="size-3" /> {meta.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm tabular-nums">{fmtFecha(m.fecha)}</TableCell>
                      <TableCell className="max-w-[260px] text-sm">{m.motivo}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn('text-[11px]', m.avisoIMSS ? tono.success : tono.warning)}>
                          {m.avisoIMSS ? 'Presentado' : 'Pendiente'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function EmpleadoCard({ empleado: e }: { empleado: Empleado }) {
  const contrato = tipoContratoMeta[e.tipoContrato]
  const estado = estadoEmpleadoMeta[e.estado]
  const proyecto = proyectoRHDe(e.proyectoId)
  const docPct = Math.round((e.docsCompletos / e.docsTotales) * 100)

  return (
    <Card>
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary text-sm font-semibold">
          {e.nombre.split(' ').slice(0, 2).map((n) => n[0]).join('')}
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base leading-tight">{e.nombre}</CardTitle>
          <p className="text-xs text-muted-foreground">{e.numero} · {e.puesto}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Badge variant="outline" className={cn('text-[11px]', tono[estado.tono])}>{estado.label}</Badge>
          <Badge variant="outline" className={cn('text-[11px]', tono[contrato.tono])}>{contrato.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <Dato label="CURP" valor={e.curp} />
          <Dato label="RFC" valor={e.rfc} />
          <Dato label="NSS (IMSS)" valor={e.nss} />
          <Dato label="Salario diario" valor={`${formatMXN(e.salarioDiario, true)} · SDI ${formatMXN(e.sdi, true)}`} />
        </div>

        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {proyecto?.codigo} · {e.frente}
          </span>
          <span className="flex items-center gap-1.5">
            <IdCard className="size-3.5" /> Alta {fmtFecha(e.fechaAlta)}
            {e.fechaBaja && ` · Baja ${fmtFecha(e.fechaBaja)}`}
          </span>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
            <span>Expediente documental</span>
            <span className="tabular-nums">{e.docsCompletos}/{e.docsTotales} · {docPct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className={cn('h-full rounded-full', docPct === 100 ? 'bg-success' : 'bg-warning')}
              style={{ width: `${docPct}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Dato({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="rounded-lg border bg-muted/30 p-2">
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-medium tabular-nums">{valor}</p>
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
  icon: typeof Users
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
