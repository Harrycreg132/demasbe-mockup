import { AppShell } from '@/components/app-shell'
import { AlmacenClient } from '@/components/almacen/almacen-client'

export const metadata = {
  title: 'Almacén e Inventario | DEMASBE',
  description:
    'Almacenes por obra y central, vales de entrada/salida imputados a concepto y frente, trazabilidad de material crítico con número de colada y mill certificate, inventario físico, mermas y valuación.',
}

export default function AlmacenPage() {
  return (
    <AppShell>
      <AlmacenClient />
    </AppShell>
  )
}
