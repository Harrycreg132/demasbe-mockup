import { AppShell } from '@/components/app-shell'
import { PresupuestosClient } from '@/components/presupuestos/presupuestos-client'

export const metadata = {
  title: 'Presupuestos y Precios Unitarios (APU) | DEMASBE',
  description:
    'Catálogo de conceptos, análisis de precios unitarios, insumos y comparativo de versiones.',
}

export default function PresupuestosPage() {
  return (
    <AppShell>
      <PresupuestosClient />
    </AppShell>
  )
}
