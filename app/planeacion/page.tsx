import { AppShell } from '@/components/app-shell'
import { PlaneacionClient } from '@/components/planeacion/planeacion-client'

export const metadata = {
  title: 'Planeación y Programación | DEMASBE',
  description:
    'Estructura WBS/EDT, diagrama de Gantt con ruta crítica, curva S programada y programas de suministros, maquinaria y personal.',
}

export default function PlaneacionPage() {
  return (
    <AppShell>
      <PlaneacionClient />
    </AppShell>
  )
}
