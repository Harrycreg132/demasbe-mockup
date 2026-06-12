import { AppShell } from '@/components/app-shell'
import { ContratosClient } from '@/components/contratos/contratos-client'

export const metadata = {
  title: 'Contratos | DEMASBE',
  description:
    'Detalle de contrato, catálogo contratado vs. obra real, convenios modificatorios y garantías.',
}

export default function ContratosPage() {
  return (
    <AppShell>
      <ContratosClient />
    </AppShell>
  )
}
