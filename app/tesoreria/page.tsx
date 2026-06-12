import { AppShell } from '@/components/app-shell'
import { TesoreriaClient } from '@/components/tesoreria/tesoreria-client'

export const metadata = {
  title: 'Tesorería | DEMASBE',
  description:
    'Calendario de pagos, flujo de efectivo por obra y consolidado, y generación de layouts bancarios para dispersión.',
}

export default function TesoreriaPage() {
  return (
    <AppShell>
      <TesoreriaClient />
    </AppShell>
  )
}
