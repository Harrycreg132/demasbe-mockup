import { AppShell } from '@/components/app-shell'
import { ContabilidadClient } from '@/components/contabilidad/contabilidad-client'

export const metadata = {
  title: 'Contabilidad | DEMASBE',
  description:
    'Pólizas con centro de costo por obra, contabilidad electrónica SAT (catálogo, balanza y pólizas XML), cuentas por cobrar y por pagar, y conciliación bancaria.',
}

export default function ContabilidadPage() {
  return (
    <AppShell>
      <ContabilidadClient />
    </AppShell>
  )
}
