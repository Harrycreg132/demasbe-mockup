'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Popover } from '@base-ui/react/popover'
import { Bell, BellOff, CheckCheck, Settings2 } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useNotificaciones } from '@/components/notificaciones/notificaciones-context'
import { NotifRow } from '@/components/notificaciones/notif-row'
import { categorias, type Notificacion } from '@/lib/notificaciones-data'

type Filtro = 'todas' | 'no-leidas' | string

export function NotificacionesPopover() {
  const router = useRouter()
  const {
    estado,
    notificaciones,
    noLeidas,
    marcarLeida,
    marcarTodasLeidas,
    descartar,
    reintentar,
  } = useNotificaciones()

  const [open, setOpen] = useState(false)
  const [filtro, setFiltro] = useState<Filtro>('todas')

  const filtradas = useMemo(() => {
    const base = [...notificaciones].sort((a, b) => a.haceMs - b.haceMs)
    if (filtro === 'todas') return base
    if (filtro === 'no-leidas') return base.filter((n) => !n.leida)
    return base.filter((n) => n.categoria === filtro)
  }, [notificaciones, filtro])

  // Solo categorías con notificaciones presentes (para chips)
  const categoriasActivas = useMemo(
    () =>
      categorias.filter((c) =>
        notificaciones.some((n) => n.categoria === c.id),
      ),
    [notificaciones],
  )

  function activar(n: Notificacion) {
    marcarLeida(n.id)
    setOpen(false)
    router.push(n.href)
  }

  function handleMarcarTodas() {
    if (noLeidas === 0) return
    marcarTodasLeidas()
    toast.success('Todas las notificaciones marcadas como leídas')
  }

  function handleDescartar(id: string) {
    descartar(id)
    toast('Notificación descartada')
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label={
              noLeidas > 0
                ? `${noLeidas} notificaciones no leídas`
                : 'Notificaciones, sin notificaciones nuevas'
            }
          />
        }
      >
        <Bell className="size-5" />
        {noLeidas > 0 && (
          <span
            className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground ring-2 ring-card"
            aria-hidden="true"
          >
            {noLeidas > 9 ? '9+' : noLeidas}
          </span>
        )}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner align="end" sideOffset={8} className="z-50">
          <Popover.Popup
            className={cn(
              'w-[min(92vw,24rem)] origin-(--transform-origin) rounded-xl border bg-popover text-popover-foreground shadow-lg outline-none',
              'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
              'data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
            )}
          >
            {/* Encabezado */}
            <div className="flex items-center justify-between gap-2 border-b px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Popover.Title className="text-sm font-semibold">
                  Notificaciones
                </Popover.Title>
                {noLeidas > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                    {noLeidas}
                  </span>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 gap-1 px-2 text-xs text-muted-foreground"
                onClick={handleMarcarTodas}
                disabled={noLeidas === 0}
              >
                <CheckCheck className="size-3.5" />
                Marcar todas
              </Button>
            </div>

            {/* Filtros rápidos */}
            {estado === 'ready' && notificaciones.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto border-b px-3 py-2">
                <Chip
                  active={filtro === 'todas'}
                  onClick={() => setFiltro('todas')}
                >
                  Todas
                </Chip>
                <Chip
                  active={filtro === 'no-leidas'}
                  onClick={() => setFiltro('no-leidas')}
                >
                  No leídas{noLeidas > 0 ? ` (${noLeidas})` : ''}
                </Chip>
                {categoriasActivas.map((c) => (
                  <Chip
                    key={c.id}
                    active={filtro === c.id}
                    onClick={() => setFiltro(c.id)}
                  >
                    {c.label}
                  </Chip>
                ))}
              </div>
            )}

            {/* Cuerpo */}
            <div className="max-h-[22rem] overflow-y-auto">
              {estado === 'loading' && <PanelSkeleton />}

              {estado === 'error' && (
                <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    No se pudieron cargar las notificaciones.
                  </p>
                  <Button size="sm" variant="outline" onClick={reintentar}>
                    Reintentar
                  </Button>
                </div>
              )}

              {estado === 'ready' && filtradas.length === 0 && (
                <EmptyState
                  todasLeidas={notificaciones.length > 0}
                />
              )}

              {estado === 'ready' && filtradas.length > 0 && (
                <ul className="divide-y">
                  {filtradas.map((n) => (
                    <li key={n.id}>
                      <NotifRow
                        notif={n}
                        compact
                        onActivar={activar}
                        onMarcarLeida={marcarLeida}
                        onDescartar={handleDescartar}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pie */}
            <div className="border-t p-1.5">
              <Button
                variant="ghost"
                className="h-9 w-full justify-center gap-2 text-sm"
                onClick={() => {
                  setOpen(false)
                  router.push('/notificaciones')
                }}
              >
                <Settings2 className="size-4" />
                Ver todas las notificaciones
              </Button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background text-muted-foreground hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}

function PanelSkeleton() {
  return (
    <div className="divide-y">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex gap-3 px-3 py-3">
          <Skeleton className="size-9 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState({ todasLeidas }: { todasLeidas: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <BellOff className="size-6" />
      </div>
      <div>
        <p className="text-sm font-medium">
          {todasLeidas ? 'Estás al día.' : 'Sin notificaciones'}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          No tienes notificaciones por revisar.
        </p>
      </div>
    </div>
  )
}
