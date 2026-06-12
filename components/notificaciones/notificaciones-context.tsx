'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import {
  notificacionesSeed,
  type Notificacion,
} from '@/lib/notificaciones-data'

type Estado = 'loading' | 'error' | 'ready'

type NotificacionesContextType = {
  estado: Estado
  notificaciones: Notificacion[]
  noLeidas: number
  marcarLeida: (id: string) => void
  marcarTodasLeidas: () => void
  descartar: (id: string) => void
  descartarVarias: (ids: string[]) => void
  marcarVariasLeidas: (ids: string[]) => void
  reintentar: () => void
}

const NotificacionesContext = createContext<NotificacionesContextType | null>(
  null,
)

const STORAGE_KEY = 'demasbe.notificaciones'

// Lee overrides de estado (leída/descartada) persistidos en la sesión
type Overrides = Record<string, { leida?: boolean; descartada?: boolean }>

function leerOverrides(): Overrides {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Overrides) : {}
  } catch {
    return {}
  }
}

function guardarOverrides(o: Overrides) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(o))
  } catch {
    // ignore
  }
}

export function NotificacionesProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>('loading')
  const [items, setItems] = useState<Notificacion[]>([])
  const [overrides, setOverrides] = useState<Overrides>({})

  const cargar = useCallback(() => {
    setEstado('loading')
    // Simula la carga del backend (mockup)
    const t = setTimeout(() => {
      const ov = leerOverrides()
      setOverrides(ov)
      const merged = notificacionesSeed
        .filter((n) => !ov[n.id]?.descartada)
        .map((n) => ({
          ...n,
          leida: ov[n.id]?.leida ?? n.leida,
        }))
      setItems(merged)
      setEstado('ready')
    }, 650)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const cleanup = cargar()
    return cleanup
  }, [cargar])

  const persistir = useCallback(
    (updater: (prev: Overrides) => Overrides) => {
      setOverrides((prev) => {
        const next = updater(prev)
        guardarOverrides(next)
        return next
      })
    },
    [],
  )

  const marcarLeida = useCallback(
    (id: string) => {
      setItems((prev) =>
        prev.map((n) => (n.id === id ? { ...n, leida: true } : n)),
      )
      persistir((prev) => ({ ...prev, [id]: { ...prev[id], leida: true } }))
    },
    [persistir],
  )

  const marcarVariasLeidas = useCallback(
    (ids: string[]) => {
      const set = new Set(ids)
      setItems((prev) =>
        prev.map((n) => (set.has(n.id) ? { ...n, leida: true } : n)),
      )
      persistir((prev) => {
        const next = { ...prev }
        ids.forEach((id) => {
          next[id] = { ...next[id], leida: true }
        })
        return next
      })
    },
    [persistir],
  )

  const marcarTodasLeidas = useCallback(() => {
    setItems((prev) => prev.map((n) => ({ ...n, leida: true })))
    persistir((prev) => {
      const next = { ...prev }
      notificacionesSeed.forEach((n) => {
        next[n.id] = { ...next[n.id], leida: true }
      })
      return next
    })
  }, [persistir])

  const descartar = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((n) => n.id !== id))
      persistir((prev) => ({
        ...prev,
        [id]: { ...prev[id], descartada: true },
      }))
    },
    [persistir],
  )

  const descartarVarias = useCallback(
    (ids: string[]) => {
      const set = new Set(ids)
      setItems((prev) => prev.filter((n) => !set.has(n.id)))
      persistir((prev) => {
        const next = { ...prev }
        ids.forEach((id) => {
          next[id] = { ...next[id], descartada: true }
        })
        return next
      })
    },
    [persistir],
  )

  const noLeidas = useMemo(
    () => items.filter((n) => !n.leida).length,
    [items],
  )

  const value = useMemo<NotificacionesContextType>(
    () => ({
      estado,
      notificaciones: items,
      noLeidas,
      marcarLeida,
      marcarTodasLeidas,
      descartar,
      descartarVarias,
      marcarVariasLeidas,
      reintentar: cargar,
    }),
    [
      estado,
      items,
      noLeidas,
      marcarLeida,
      marcarTodasLeidas,
      descartar,
      descartarVarias,
      marcarVariasLeidas,
      cargar,
    ],
  )

  return (
    <NotificacionesContext.Provider value={value}>
      {children}
    </NotificacionesContext.Provider>
  )
}

export function useNotificaciones() {
  const ctx = useContext(NotificacionesContext)
  if (!ctx) {
    throw new Error(
      'useNotificaciones debe usarse dentro de NotificacionesProvider',
    )
  }
  return ctx
}
