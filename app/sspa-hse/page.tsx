import { AppShell } from '@/components/app-shell'
import { SSPAHSEClient } from '@/components/sspa-hse/sspa-hse-client'

export const metadata = {
  title: 'SSPA / HSE | DEMASBE',
  description:
    'Permisos de trabajo (trabajo en caliente, espacio confinado, excavación, izaje y alturas) con vigencia y autorizaciones, análisis de trabajo seguro (ATS/JSA), charlas de seguridad e inspecciones de EPP, registro de incidentes y casi-accidentes con indicadores de seguridad (TRIR, LTIFR).',
}

export default function SSPAHSEPage() {
  return (
    <AppShell>
      <SSPAHSEClient />
    </AppShell>
  )
}
