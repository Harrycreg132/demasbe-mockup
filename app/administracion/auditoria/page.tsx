import { AppShell } from '@/components/app-shell'
import { PageHeader } from '@/components/page-header'
import { BitacoraAuditoria } from '@/components/admin/bitacora-auditoria'

export const metadata = {
  title: 'Auditoría | DEMASBE',
  description:
    'Bitácora de auditoría inmutable (quién, qué, cuándo) con filtros por acción y módulo.',
}

export default function AuditoriaPage() {
  return (
    <AppShell>
      <PageHeader
        breadcrumbs={[{ label: 'Administración', href: '/administracion/usuarios' }, { label: 'Auditoría' }]}
        title="Bitácora de auditoría"
        description="Registro inmutable de solo lectura (quién, qué, cuándo) con sello de tiempo, IP y hash encadenado"
      />
      <div className="flex-1 p-4 sm:p-6">
        <BitacoraAuditoria />
      </div>
    </AppShell>
  )
}
