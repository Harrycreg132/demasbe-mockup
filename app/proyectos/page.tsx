import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell'
import { ProyectosClient } from '@/components/proyectos/proyectos-client'

export const metadata: Metadata = {
  title: 'Proyectos / Obras | DEMASBE',
  description:
    'Listado de obras y proyectos: control físico-financiero, presupuesto, contrato, avance y costos por obra.',
}

export default function ProyectosPage() {
  return (
    <AppShell>
      <ProyectosClient />
    </AppShell>
  )
}
