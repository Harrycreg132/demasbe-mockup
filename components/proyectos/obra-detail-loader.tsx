'use client'

import { useEffect, useState } from 'react'
import { ObraDetail } from './obra-detail'
import { DetalleSkeleton } from './proyectos-states'
import type { Obra } from '@/lib/proyectos-data'

export function ObraDetailLoader({ obra }: { obra: Obra }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <DetalleSkeleton />
  return <ObraDetail obra={obra} />
}
