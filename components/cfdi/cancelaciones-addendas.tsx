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
import { cn } from '@/lib/utils'
import {
  cancelaciones,
  cancelacionMeta,
  addendas,
  fmtFecha,
  type Cancelacion,
  type Addenda,
} from '@/lib/cfdi-data'
import { XCircle, Download, FileStack, CheckCircle2, Clock } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function CancelacionesAddendas() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Cancelaciones con acuse</CardTitle>
          <CardDescription>
            Esquema de cancelación CFDI 4.0 con aceptación del receptor y acuse del SAT.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2.5">
          {cancelaciones.map((c) => (
            <CancelacionItem key={c.id} cancelacion={c} />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Addendas por cliente</CardTitle>
          <CardDescription>
            Complementos comerciales requeridos por clientes para aceptar la factura.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2.5">
          {addendas.map((a) => (
            <AddendaItem key={a.id} addenda={a} />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function CancelacionItem({ cancelacion: c }: { cancelacion: Cancelacion }) {
  const m = cancelacionMeta[c.estado]
  const Icon = c.estado === 'aceptada' ? CheckCircle2 : c.estado === 'en_espera' ? Clock : XCircle
  return (
    <div className="rounded-lg border p-3">
      <div className="flex items-start gap-3">
        <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-md', tono[m.tono])}>
          <Icon className="size-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">{c.folio}</p>
            <Badge variant="outline" className={cn('text-[11px]', tono[m.tono])}>
              {m.label}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{c.cliente}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Motivo {c.motivo}</p>
          <p className="font-mono text-[10px] text-muted-foreground">{c.uuid}</p>
          {c.sustituyeUuid && (
            <p className="text-[11px] text-muted-foreground">
              Sustituido por <span className="font-mono">{c.sustituyeUuid.slice(0, 18)}…</span>
            </p>
          )}
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[11px] text-muted-foreground">
              Solicitud {fmtFecha(c.fechaSolicitud)}
            </span>
            {c.acuse && (
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                <Download className="size-3.5" /> Acuse {c.acuse}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function AddendaItem({ addenda: a }: { addenda: Addenda }) {
  return (
    <div className="rounded-lg border p-3">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <FileStack className="size-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">{a.tipo}</p>
            <Badge
              variant="outline"
              className={cn('text-[11px]', a.activa ? tono.success : 'text-muted-foreground')}
            >
              {a.activa ? 'Activa' : 'Inactiva'}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{a.cliente} · {a.estandar}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {a.camposRequeridos.map((campo) => (
              <Badge key={campo} variant="outline" className="text-[10px] font-normal">
                {campo}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
