import { AppShell } from '@/components/app-shell'
import { RHNominaClient } from '@/components/rh-nomina/rh-nomina-client'

export const metadata = {
  title: 'RH y Nómina | DEMASBE',
  description:
    'Expedientes de empleados y contratos por obra determinada, altas y bajas, captura manual de asistencia y listas de raya semanales por obra, cálculo de nómina (ISR, IMSS, INFONAVIT, aguinaldo, finiquitos) con recibos CFDI, y capacitaciones y certificaciones (DC-3, soldadores) con vigencias.',
}

export default function RHNominaPage() {
  return (
    <AppShell>
      <RHNominaClient />
    </AppShell>
  )
}
