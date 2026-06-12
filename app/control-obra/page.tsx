import { AppShell } from '@/components/app-shell'
import { ControlObraClient } from '@/components/control-obra/control-obra-client'

export const metadata = {
  title: 'Control de Obra | DEMASBE',
  description:
    'Avance físico-financiero, captura en campo, bitácora electrónica y desviación de costos.',
}

export default function ControlObraPage() {
  return (
    <AppShell>
      <ControlObraClient />
    </AppShell>
  )
}
