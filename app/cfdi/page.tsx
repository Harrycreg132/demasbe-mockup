import { AppShell } from '@/components/app-shell'
import { CfdiClient } from '@/components/cfdi/cfdi-client'

export const metadata = {
  title: 'CFDI / Facturación | DEMASBE',
  description:
    'Emisión de CFDI 4.0, complemento de pago (REP), recepción y validación de CFDI de proveedores contra la lista 69-B, cancelaciones con acuse y addendas por cliente.',
}

export default function CfdiPage() {
  return (
    <AppShell>
      <CfdiClient />
    </AppShell>
  )
}
