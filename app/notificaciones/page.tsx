import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell'
import { NotificacionesClient } from '@/components/notificaciones/notificaciones-client'

export const metadata: Metadata = {
  title: 'Notificaciones | DEMASBE',
  description:
    'Centro de notificaciones: estimaciones por autorizar, CFDI, permisos SSPA, certificaciones, materiales, desviaciones, maquinaria, compras y cumplimiento SAT.',
}

export default function NotificacionesPage() {
  return (
    <AppShell>
      <NotificacionesClient />
    </AppShell>
  )
}
