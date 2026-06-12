import { AppShell } from '@/components/app-shell'
import { EstimacionesClient } from '@/components/estimaciones/estimaciones-client'

export const metadata = {
  title: 'Estimaciones y Facturación | DEMASBE',
  description:
    'Generación de estimaciones periódicas, carátula, soporte fotográfico, flujo de autorización y timbrado CFDI.',
}

export default function EstimacionesPage() {
  return (
    <AppShell>
      <EstimacionesClient />
    </AppShell>
  )
}
