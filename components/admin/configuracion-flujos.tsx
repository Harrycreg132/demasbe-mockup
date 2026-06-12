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
  empresas,
  flujosAprobacion,
  pasoFlujoMeta,
  type Empresa,
  type FlujoAprobacion,
} from '@/lib/admin-data'
import { Building, CheckCircle2, Clock, Circle, ArrowRight } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  muted: 'border-border bg-muted text-muted-foreground',
}

const pasoIcono = {
  aprobado: CheckCircle2,
  pendiente: Clock,
  en_espera: Circle,
}

export function ConfiguracionFlujos() {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <div>
          <h2 className="text-sm font-semibold">Configuración multiempresa / multiproyecto</h2>
          <p className="text-xs text-muted-foreground">
            Entidades legales operadas en la plataforma con su régimen fiscal, proyectos y usuarios
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {empresas.map((e) => (
            <EmpresaCard key={e.id} empresa={e} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <h2 className="text-sm font-semibold">Flujos de aprobación</h2>
          <p className="text-xs text-muted-foreground">
            Cadenas de autorización configurables por módulo y disparador
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {flujosAprobacion.map((f) => (
            <FlujoCard key={f.id} flujo={f} />
          ))}
        </div>
      </section>
    </div>
  )
}

function EmpresaCard({ empresa: e }: { empresa: Empresa }) {
  return (
    <Card className={cn('gap-2', !e.activa && 'opacity-70')}>
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <Building className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-sm leading-tight text-balance">{e.razonSocial}</CardTitle>
          <CardDescription className="text-xs">{e.rfc}</CardDescription>
        </div>
        <Badge variant="outline" className={cn('shrink-0 text-[11px]', e.activa ? tono.success : tono.muted)}>
          {e.activa ? 'Activa' : 'Inactiva'}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-xs text-muted-foreground">{e.regimen}</p>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border bg-muted/30 p-2.5">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Proyectos</p>
            <p className="text-lg font-bold tabular-nums">{e.proyectos}</p>
          </div>
          <div className="rounded-lg border bg-muted/30 p-2.5">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Usuarios</p>
            <p className="text-lg font-bold tabular-nums">{e.usuarios}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function FlujoCard({ flujo: f }: { flujo: FlujoAprobacion }) {
  return (
    <Card className="gap-2">
      <CardHeader className="gap-1">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-sm leading-tight">{f.nombre}</CardTitle>
          <Badge variant="outline" className={cn('shrink-0 text-[11px]', f.activo ? tono.success : tono.muted)}>
            {f.activo ? 'Activo' : 'Inactivo'}
          </Badge>
        </div>
        <CardDescription className="text-xs">
          <Badge variant="outline" className="mr-1.5 text-[11px]">{f.modulo}</Badge>
          {f.disparador}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-1.5">
          {f.pasos.map((p, i) => {
            const meta = pasoFlujoMeta[p.estado]
            const Icono = pasoIcono[p.estado]
            return (
              <div key={i} className="flex items-center gap-1.5">
                <span className={cn('flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium', tono[meta.tono])}>
                  <Icono className="size-3" />
                  {p.rol}
                </span>
                {i < f.pasos.length - 1 && <ArrowRight className="size-3.5 text-muted-foreground" />}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
