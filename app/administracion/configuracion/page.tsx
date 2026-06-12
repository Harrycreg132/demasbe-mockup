import { AppShell } from '@/components/app-shell'
import { PageHeader } from '@/components/page-header'
import { ConfiguracionFlujos } from '@/components/admin/configuracion-flujos'

export const metadata = {
  title: 'Configuración | DEMASBE',
  description:
    'Configuración multiempresa/multiproyecto y flujos de aprobación configurables por módulo.',
}

export default function ConfiguracionPage() {
  return (
    <AppShell>
      <PageHeader
        breadcrumbs={[{ label: 'Administración', href: '/administracion/usuarios' }, { label: 'Configuración' }]}
        title="Multiempresa y flujos"
        description="Configuración de entidades legales multiempresa/multiproyecto y cadenas de aprobación por módulo"
      />
      <div className="flex-1 p-4 sm:p-6">
        <ConfiguracionFlujos />
      </div>
    </AppShell>
  )
}
