'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { obras, empresas } from '@/lib/mock-data'

type ObraActivaContextType = {
  obraId: string
  setObraId: (id: string) => void
  empresaId: string
  setEmpresaId: (id: string) => void
}

const ObraActivaContext = createContext<ObraActivaContextType | null>(null)

const STORAGE_KEY = 'demasbe.obraActiva'
const EMPRESA_KEY = 'demasbe.empresaActiva'

export function ObraActivaProvider({ children }: { children: ReactNode }) {
  const [obraId, setObraIdState] = useState(obras[0].id)
  const [empresaId, setEmpresaIdState] = useState(empresas[0].id)

  // Restaura la selección previa al montar
  useEffect(() => {
    const o = localStorage.getItem(STORAGE_KEY)
    const e = localStorage.getItem(EMPRESA_KEY)
    if (o && obras.some((x) => x.id === o)) setObraIdState(o)
    if (e && empresas.some((x) => x.id === e)) setEmpresaIdState(e)
  }, [])

  function setObraId(id: string) {
    setObraIdState(id)
    localStorage.setItem(STORAGE_KEY, id)
  }
  function setEmpresaId(id: string) {
    setEmpresaIdState(id)
    localStorage.setItem(EMPRESA_KEY, id)
  }

  const value = useMemo(
    () => ({ obraId, setObraId, empresaId, setEmpresaId }),
    [obraId, empresaId],
  )

  return (
    <ObraActivaContext.Provider value={value}>
      {children}
    </ObraActivaContext.Provider>
  )
}

export function useObraActiva() {
  const ctx = useContext(ObraActivaContext)
  if (!ctx) {
    throw new Error('useObraActiva debe usarse dentro de ObraActivaProvider')
  }
  return ctx
}
