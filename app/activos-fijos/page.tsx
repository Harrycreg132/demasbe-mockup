import { AppShell } from '@/components/app-shell'
import { ActivosClient } from '@/components/activos/activos-client'

export const metadata = {
  title: 'Activos Fijos | DEMASBE',
  description:
    'Registro de activos fijos y cálculo de depreciación contable (línea recta) y fiscal (LISR), con valor en libros por activo y centro de costo.',
}

export default function ActivosPage() {
  return (
    <AppShell>
      <ActivosClient />
    </AppShell>
  )
}
