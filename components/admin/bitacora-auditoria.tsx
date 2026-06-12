'use client'

import { useMemo, useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import {
  eventosAuditoria,
  accionAuditoriaMeta,
  modulosSistema,
  fmtFechaHora,
  type AccionAuditoria,
  type EventoAuditoria,
} from '@/lib/admin-data'
import { Lock, Search, Fingerprint, Plus, Pencil, Trash2, CheckCircle2, LogIn, Settings } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  muted: 'border-border bg-muted text-muted-foreground',
}

const accionIcono: Record<AccionAuditoria, typeof Plus> = {
  creacion: Plus,
  edicion: Pencil,
  eliminacion: Trash2,
  aprobacion: CheckCircle2,
  acceso: LogIn,
  configuracion: Settings,
}

export function BitacoraAuditoria() {
  const [busqueda, setBusqueda] = useState('')
  const [accion, setAccion] = useState<AccionAuditoria | 'todas'>('todas')
  const [modulo, setModulo] = useState<string>('todos')

  const filtrados = useMemo(() => {
    return eventosAuditoria.filter((e) => {
      const coincideBusqueda =
        busqueda === '' ||
        e.usuario.toLowerCase().includes(busqueda.toLowerCase()) ||
        e.detalle.toLowerCase().includes(busqueda.toLowerCase()) ||
        e.entidad.toLowerCase().includes(busqueda.toLowerCase())
      const coincideAccion = accion === 'todas' || e.accion === accion
      const coincideModulo = modulo === 'todos' || e.modulo === modulo
      return coincideBusqueda && coincideAccion && coincideModulo
    })
  }, [busqueda, accion, modulo])

  return (
    <div className="flex flex-col gap-4">
      <Card className="border-accent/30 bg-accent/5">
        <CardContent className="flex items-center gap-3 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Lock className="size-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">Bitácora inmutable</p>
            <p className="text-xs text-muted-foreground">
              Registro de solo lectura. Cada evento incluye sello de tiempo, IP y hash encadenado para garantizar integridad.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">Eventos registrados</CardTitle>
              <CardDescription>
                {filtrados.length} de {eventosAuditoria.length} eventos
              </CardDescription>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por usuario, acción o entidad…"
                className="pl-8"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1.5">
              <FiltroChip activo={accion === 'todas'} onClick={() => setAccion('todas')}>
                Todas las acciones
              </FiltroChip>
              {(Object.keys(accionAuditoriaMeta) as AccionAuditoria[]).map((a) => (
                <FiltroChip key={a} activo={accion === a} onClick={() => setAccion(a)}>
                  {accionAuditoriaMeta[a].label}
                </FiltroChip>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <FiltroChip activo={modulo === 'todos'} onClick={() => setModulo('todos')}>
                Todos los módulos
              </FiltroChip>
              {modulosSistema.map((m) => (
                <FiltroChip key={m} activo={modulo === m} onClick={() => setModulo(m)}>
                  {m}
                </FiltroChip>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-2">
          {filtrados.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No hay eventos que coincidan con los filtros.
            </p>
          ) : (
            filtrados.map((e) => <EventoItem key={e.id} evento={e} />)
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function EventoItem({ evento: e }: { evento: EventoAuditoria }) {
  const meta = accionAuditoriaMeta[e.accion]
  const Icono = accionIcono[e.accion]
  return (
    <div className="flex items-start gap-3 rounded-lg border bg-muted/20 p-3">
      <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-lg', tono[meta.tono])}>
        <Icono className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">{e.usuario}</span>
          <Badge variant="outline" className={cn('text-[11px]', tono[meta.tono])}>
            {meta.label}
          </Badge>
          <Badge variant="outline" className="text-[11px]">
            {e.modulo}
          </Badge>
        </div>
        <p className="mt-0.5 text-sm text-foreground/90">{e.detalle}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
          <span className="tabular-nums">{fmtFechaHora(e.fecha)}</span>
          <span>IP {e.ip}</span>
          <span className="flex items-center gap-1">
            <Fingerprint className="size-3" /> {e.hash}
          </span>
        </div>
      </div>
    </div>
  )
}

function FiltroChip({
  children,
  activo,
  onClick,
}: {
  children: React.ReactNode
  activo: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors',
        activo
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-muted-foreground hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}
