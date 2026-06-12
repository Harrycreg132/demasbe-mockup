'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  CheckCheck,
  Trash2,
  BellOff,
  Mail,
  MonitorSmartphone,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useNotificaciones } from '@/components/notificaciones/notificaciones-context'
import { NotifRow } from '@/components/notificaciones/notif-row'
import {
  categorias,
  grupoPorFecha,
  ordenGrupos,
  prioridadConfig,
  type GrupoFecha,
  type Notificacion,
  type NotifPrioridad,
} from '@/lib/notificaciones-data'

const obrasUnicas = (items: Notificacion[]) =>
  Array.from(new Set(items.map((n) => n.obra)))

export function NotificacionesClient() {
  const router = useRouter()
  const {
    estado,
    notificaciones,
    noLeidas,
    marcarLeida,
    marcarTodasLeidas,
    descartar,
    descartarVarias,
    marcarVariasLeidas,
    reintentar,
  } = useNotificaciones()

  // Filtros
  const [fCategoria, setFCategoria] = useState<string>('todas')
  const [fPrioridad, setFPrioridad] = useState<string>('todas')
  const [fObra, setFObra] = useState<string>('todas')
  const [fEstado, setFEstado] = useState<string>('todas')
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set())

  const filtradas = useMemo(() => {
    return [...notificaciones]
      .sort((a, b) => a.haceMs - b.haceMs)
      .filter((n) => {
        if (fCategoria !== 'todas' && n.categoria !== fCategoria) return false
        if (fPrioridad !== 'todas' && n.prioridad !== fPrioridad) return false
        if (fObra !== 'todas' && n.obra !== fObra) return false
        if (fEstado === 'no-leidas' && n.leida) return false
        if (fEstado === 'leidas' && !n.leida) return false
        return true
      })
  }, [notificaciones, fCategoria, fPrioridad, fObra, fEstado])

  const grupos = useMemo(() => {
    const map = new Map<GrupoFecha, Notificacion[]>()
    filtradas.forEach((n) => {
      const g = grupoPorFecha(n.haceMs)
      if (!map.has(g)) map.set(g, [])
      map.get(g)!.push(n)
    })
    return ordenGrupos
      .filter((g) => map.has(g))
      .map((g) => ({ grupo: g, items: map.get(g)! }))
  }, [filtradas])

  function toggleSel(id: string) {
    setSeleccion((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function limpiarSeleccion() {
    setSeleccion(new Set())
  }

  function activar(n: Notificacion) {
    marcarLeida(n.id)
    router.push(n.href)
  }

  function handleMarcarTodas() {
    if (noLeidas === 0) return
    marcarTodasLeidas()
    toast.success('Todas las notificaciones marcadas como leídas')
  }

  function handleDescartarUna(id: string) {
    descartar(id)
    setSeleccion((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    toast('Notificación descartada')
  }

  function handleMarcarSelLeidas() {
    const ids = [...seleccion]
    marcarVariasLeidas(ids)
    limpiarSeleccion()
    toast.success(`${ids.length} marcadas como leídas`)
  }

  function handleDescartarSel() {
    const ids = [...seleccion]
    descartarVarias(ids)
    limpiarSeleccion()
    toast(`${ids.length} notificaciones descartadas`)
  }

  const resetFiltros = () => {
    setFCategoria('todas')
    setFPrioridad('todas')
    setFObra('todas')
    setFEstado('todas')
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: 'Notificaciones' },
        ]}
        title="Notificaciones"
        description="Centro de alertas operativas, administrativas y de cumplimiento."
        action={
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleMarcarTodas}
            disabled={noLeidas === 0}
          >
            <CheckCheck className="size-4" />
            Marcar todas como leídas
          </Button>
        }
      />

      <div className="p-4 sm:p-6">
        <Tabs defaultValue="bandeja">
          <TabsList>
            <TabsTrigger value="bandeja">
              <span>Bandeja</span>
              {noLeidas > 0 && (
                <Badge variant="secondary" className="ml-1.5">
                  {noLeidas}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="preferencias">Preferencias</TabsTrigger>
          </TabsList>

          {/* BANDEJA */}
          <TabsContent value="bandeja" className="mt-4">
            {/* Filtros */}
            <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              <FiltroSelect
                label="Categoría"
                value={fCategoria}
                onValueChange={setFCategoria}
                options={[
                  { value: 'todas', label: 'Todas las categorías' },
                  ...categorias.map((c) => ({ value: c.id, label: c.label })),
                ]}
              />
              <FiltroSelect
                label="Prioridad"
                value={fPrioridad}
                onValueChange={setFPrioridad}
                options={[
                  { value: 'todas', label: 'Todas las prioridades' },
                  { value: 'critica', label: 'Crítica' },
                  { value: 'advertencia', label: 'Advertencia' },
                  { value: 'informativa', label: 'Informativa' },
                ]}
              />
              <FiltroSelect
                label="Obra"
                value={fObra}
                onValueChange={setFObra}
                options={[
                  { value: 'todas', label: 'Todas las obras' },
                  ...obrasUnicas(notificaciones).map((o) => ({
                    value: o,
                    label: o,
                  })),
                ]}
              />
              <FiltroSelect
                label="Estado"
                value={fEstado}
                onValueChange={setFEstado}
                options={[
                  { value: 'todas', label: 'Todas' },
                  { value: 'no-leidas', label: 'No leídas' },
                  { value: 'leidas', label: 'Leídas' },
                ]}
              />
              <div className="flex items-end">
                <Button
                  variant="ghost"
                  className="h-9 w-full text-sm text-muted-foreground"
                  onClick={resetFiltros}
                >
                  Limpiar filtros
                </Button>
              </div>
            </div>

            {/* Barra de acciones masivas */}
            {seleccion.size > 0 && (
              <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2">
                <span className="text-sm font-medium">
                  {seleccion.size} seleccionada{seleccion.size > 1 ? 's' : ''}
                </span>
                <div className="ml-auto flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1.5"
                    onClick={handleMarcarSelLeidas}
                  >
                    <CheckCheck className="size-3.5" />
                    Marcar leídas
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1.5 text-destructive hover:text-destructive"
                    onClick={handleDescartarSel}
                  >
                    <Trash2 className="size-3.5" />
                    Descartar
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8"
                    onClick={limpiarSeleccion}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            )}

            {/* Contenido */}
            {estado === 'loading' && <ListaSkeleton />}

            {estado === 'error' && (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
                <p className="text-sm text-muted-foreground">
                  No se pudieron cargar las notificaciones.
                </p>
                <Button variant="outline" onClick={reintentar}>
                  Reintentar
                </Button>
              </div>
            )}

            {estado === 'ready' && filtradas.length === 0 && (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <BellOff className="size-7" />
                </div>
                <div>
                  <p className="font-medium">Estás al día.</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    No tienes notificaciones que coincidan con los filtros.
                  </p>
                </div>
              </div>
            )}

            {estado === 'ready' && filtradas.length > 0 && (
              <div className="space-y-5">
                {grupos.map(({ grupo, items }) => (
                  <section key={grupo}>
                    <h2 className="mb-1.5 px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {grupo}
                    </h2>
                    <ul className="divide-y rounded-xl border bg-card">
                      {items.map((n) => (
                        <li
                          key={n.id}
                          className={cn(
                            'flex items-start gap-1',
                            seleccion.has(n.id) && 'bg-primary/[0.05]',
                          )}
                        >
                          <label className="flex cursor-pointer items-center self-stretch pl-3">
                            <input
                              type="checkbox"
                              checked={seleccion.has(n.id)}
                              onChange={() => toggleSel(n.id)}
                              className="size-4 rounded border-border accent-primary"
                              aria-label={`Seleccionar notificación: ${n.titulo}`}
                            />
                          </label>
                          <div className="min-w-0 flex-1">
                            <NotifRow
                              notif={n}
                              onActivar={activar}
                              onMarcarLeida={marcarLeida}
                              onDescartar={handleDescartarUna}
                            />
                          </div>
                          <PrioridadTag prioridad={n.prioridad} />
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
          </TabsContent>

          {/* PREFERENCIAS */}
          <TabsContent value="preferencias" className="mt-4">
            <PreferenciasPanel />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}

function PrioridadTag({ prioridad }: { prioridad: NotifPrioridad }) {
  const cfg = prioridadConfig[prioridad]
  return (
    <span
      className={cn(
        'mt-3 mr-3 hidden shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium sm:inline-block',
        cfg.badge,
      )}
    >
      {cfg.label}
    </span>
  )
}

function FiltroSelect({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string
  value: string
  onValueChange: (v: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="px-0.5 text-[11px] font-medium text-muted-foreground">
        {label}
      </span>
      <Select
        value={value}
        onValueChange={(v) => onValueChange((v as string) ?? 'todas')}
      >
        <SelectTrigger className="h-9 bg-background" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              <span className="line-clamp-1">{o.label}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function ListaSkeleton() {
  return (
    <div className="space-y-5">
      {[0, 1].map((s) => (
        <div key={s}>
          <Skeleton className="mb-2 h-3 w-24" />
          <div className="divide-y rounded-xl border bg-card">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3 px-3 py-4">
                <Skeleton className="size-9 shrink-0 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

type PrefState = Record<
  string,
  { plataforma: boolean; correo: boolean }
>

function PreferenciasPanel() {
  const [prefs, setPrefs] = useState<PrefState>(() =>
    Object.fromEntries(
      categorias.map((c) => [
        c.id,
        { plataforma: true, correo: c.id === 'cfdi' || c.id === 'sat' },
      ]),
    ),
  )

  function toggle(id: string, canal: 'plataforma' | 'correo') {
    setPrefs((prev) => ({
      ...prev,
      [id]: { ...prev[id], [canal]: !prev[id][canal] },
    }))
    toast.success('Preferencia actualizada')
  }

  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm text-muted-foreground">
        Elige qué categorías quieres recibir y por qué canal. Estos ajustes son
        de demostración y se mantienen durante la sesión.
      </p>
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="hidden items-center gap-4 border-b bg-muted/40 px-4 py-2.5 text-xs font-semibold text-muted-foreground sm:flex">
          <span className="flex-1">Categoría</span>
          <span className="flex w-24 items-center justify-center gap-1">
            <MonitorSmartphone className="size-3.5" /> Plataforma
          </span>
          <span className="flex w-24 items-center justify-center gap-1">
            <Mail className="size-3.5" /> Correo
          </span>
        </div>
        <ul className="divide-y">
          {categorias.map((c) => {
            const Icono = c.icon
            const p = prefs[c.id]
            return (
              <li
                key={c.id}
                className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex flex-1 items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <Icono className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{c.label}</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-0">
                  <div className="flex w-24 items-center sm:justify-center">
                    <Toggle
                      checked={p.plataforma}
                      onChange={() => toggle(c.id, 'plataforma')}
                      label={`Plataforma para ${c.label}`}
                    />
                    <span className="ml-2 text-xs text-muted-foreground sm:hidden">
                      Plataforma
                    </span>
                  </div>
                  <div className="flex w-24 items-center sm:justify-center">
                    <Toggle
                      checked={p.correo}
                      onChange={() => toggle(c.id, 'correo')}
                      label={`Correo para ${c.label}`}
                    />
                    <span className="ml-2 text-xs text-muted-foreground sm:hidden">
                      Correo
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: () => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors',
        checked ? 'bg-primary' : 'bg-muted-foreground/30',
      )}
    >
      <span
        className={cn(
          'inline-block size-4 transform rounded-full bg-background shadow transition-transform',
          checked ? 'translate-x-4' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}
