import { AppShell } from '@/components/app-shell'
import { CrmClient } from '@/components/comercial/crm-client'

export const metadata = {
  title: 'CRM · Clientes y Prospectos | DEMASBE',
  description:
    'Directorio comercial de clientes, contratantes y prospectos de DEMASBE.',
}

export default function CrmPage() {
  return (
    <AppShell>
      <CrmClient />
    </AppShell>
  )
}
