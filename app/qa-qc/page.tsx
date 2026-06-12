import { AppShell } from '@/components/app-shell'
import { QaQcClient } from '@/components/qa-qc/qa-qc-client'

export const metadata = {
  title: 'Calidad QA/QC y Dossier | DEMASBE',
  description:
    'Planes de inspección y pruebas (ITP/PIP), control de soldadura, ensayos NDT, No Conformidades y generador del Dossier de calidad.',
}

export default function QaQcPage() {
  return (
    <AppShell>
      <QaQcClient />
    </AppShell>
  )
}
