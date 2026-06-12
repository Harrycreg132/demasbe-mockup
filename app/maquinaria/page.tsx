import { AppShell } from '@/components/app-shell'
import { MaquinariaClient } from '@/components/maquinaria/maquinaria-client'

export const metadata = {
  title: 'Maquinaria, Equipo y Combustible | DEMASBE',
  description:
    'Inventario de maquinaria propia y rentada con costo horario y asignación a obra/frente, horas trabajadas vs. paradas, órdenes de mantenimiento e historial, control de combustible y rendimiento, y alertas de pólizas y verificaciones vencidas.',
}

export default function MaquinariaPage() {
  return (
    <AppShell>
      <MaquinariaClient />
    </AppShell>
  )
}
