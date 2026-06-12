import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell'
import { ObraForm } from '@/components/proyectos/obra-form'

export const metadata: Metadata = {
  title: 'Nueva obra | DEMASBE',
  description: 'Registra una nueva obra o proyecto en la plataforma.',
}

export default function NuevaObraPage() {
  return (
    <AppShell>
      <ObraForm />
    </AppShell>
  )
}
