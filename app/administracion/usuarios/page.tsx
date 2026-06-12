import { AppShell } from '@/components/app-shell'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { UserPlus } from 'lucide-react'
import { UsuariosRoles } from '@/components/admin/usuarios-roles'

export const metadata = {
  title: 'Usuarios | DEMASBE',
  description:
    'Gestión de usuarios y roles con estado de cuenta, alcance por obra y autenticación de dos factores (2FA).',
}

export default function UsuariosPage() {
  return (
    <AppShell>
      <PageHeader
        breadcrumbs={[{ label: 'Administración', href: '/administracion/usuarios' }, { label: 'Usuarios' }]}
        title="Usuarios y roles"
        description="Directorio de usuarios, rol asignado, alcance por obra, estado de cuenta y estado de 2FA"
        action={
          <Button size="sm">
            <UserPlus className="size-4" /> Invitar usuario
          </Button>
        }
      />
      <div className="flex-1 p-4 sm:p-6">
        <UsuariosRoles />
      </div>
    </AppShell>
  )
}
