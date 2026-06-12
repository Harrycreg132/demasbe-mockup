'use client'

import { Check, X, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  categoriaMap,
  prioridadConfig,
  tiempoRelativo,
  type Notificacion,
} from '@/lib/notificaciones-data'

type NotifRowProps = {
  notif: Notificacion
  onActivar: (n: Notificacion) => void
  onMarcarLeida: (id: string) => void
  onDescartar: (id: string) => void
  compact?: boolean
}

export function NotifRow({
  notif,
  onActivar,
  onMarcarLeida,
  onDescartar,
  compact,
}: NotifRowProps) {
  const cat = categoriaMap[notif.categoria]
  const Icono = cat.icon
  const prio = prioridadConfig[notif.prioridad]

  return (
    <div
      className={cn(
        'group/notif relative flex gap-3 px-3 py-3 transition-colors hover:bg-muted/60',
        !notif.leida && 'bg-primary/[0.04]',
      )}
    >
      {/* Icono por categoría con color de prioridad */}
      <div
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-lg',
          prio.iconWrap,
        )}
        aria-hidden="true"
      >
        <Icono className="size-4.5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <button
            type="button"
            onClick={() => onActivar(notif)}
            className="min-w-0 flex-1 text-left"
          >
            <p
              className={cn(
                'truncate text-sm leading-snug',
                notif.leida
                  ? 'font-medium text-foreground'
                  : 'font-semibold text-foreground',
              )}
            >
              {notif.titulo}
            </p>
            <p
              className={cn(
                'mt-0.5 text-pretty text-xs leading-relaxed text-muted-foreground',
                compact && 'line-clamp-2',
              )}
            >
              {notif.descripcion}
            </p>
          </button>

          {/* Punto azul de no leída */}
          {!notif.leida && (
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
              aria-label="No leída"
            />
          )}
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="truncate text-[11px] font-medium text-muted-foreground">
            {notif.obra}
          </span>
          <span className="text-[11px] text-muted-foreground/60">·</span>
          <span className="shrink-0 text-[11px] text-muted-foreground">
            {tiempoRelativo(notif.haceMs)}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1.5">
          <Button
            size="sm"
            variant="outline"
            className="h-7 gap-1 px-2.5 text-xs"
            onClick={() => onActivar(notif)}
          >
            {notif.accion}
            <ArrowRight className="size-3" />
          </Button>

          {/* Acciones al hover */}
          <div className="flex items-center gap-0.5 opacity-0 transition-opacity focus-within:opacity-100 group-hover/notif:opacity-100">
            {!notif.leida && (
              <Button
                size="icon"
                variant="ghost"
                className="size-7 text-muted-foreground"
                onClick={() => onMarcarLeida(notif.id)}
                aria-label="Marcar como leída"
                title="Marcar como leída"
              >
                <Check className="size-3.5" />
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              className="size-7 text-muted-foreground hover:text-destructive"
              onClick={() => onDescartar(notif.id)}
              aria-label="Descartar"
              title="Descartar"
            >
              <X className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
