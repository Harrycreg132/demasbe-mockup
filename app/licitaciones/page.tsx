import { AppShell } from '@/components/app-shell'
import { LicitacionesClient } from '@/components/comercial/licitaciones-client'

export const metadata = {
  title: 'Licitaciones | DEMASBE',
  description:
    'Seguimiento de concursos, propuestas y adjudicaciones de DEMASBE.',
}

export default function LicitacionesPage() {
  return (
    <AppShell>
      <LicitacionesClient />
    </AppShell>
  )
}
