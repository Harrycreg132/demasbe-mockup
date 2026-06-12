import { AppShell } from '@/components/app-shell'
import { PageHeader } from '@/components/page-header'
import { PermisosRbac } from '@/components/admin/permisos-rbac'

export const metadata = {
  title: 'Roles y Permisos | DEMASBE',
  description:
    'Permisos granulares (RBAC) por módulo y por obra, configurables por rol.',
}

export default function RolesPage() {
  return (
    <AppShell>
      <PageHeader
        breadcrumbs={[{ label: 'Administración', href: '/administracion/usuarios' }, { label: 'Roles y Permisos' }]}
        title="Roles y permisos (RBAC)"
        description="Matriz granular de permisos por módulo y obra: sin acceso, lectura, edición o control total por rol"
      />
      <div className="flex-1 p-4 sm:p-6">
        <PermisosRbac />
      </div>
    </AppShell>
  )
}
