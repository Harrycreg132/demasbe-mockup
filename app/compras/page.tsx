import { AppShell } from '@/components/app-shell'
import { ComprasClient } from '@/components/compras/compras-client'

export const metadata = {
  title: 'Compras / Procura | DEMASBE',
  description:
    'Flujo de procura: requisición, cotización, orden de compra, recepción, factura y pago. Comparativo de proveedores, scorecard, opinión 32-D y alerta 69-B.',
}

export default function ComprasPage() {
  return (
    <AppShell>
      <ComprasClient />
    </AppShell>
  )
}
