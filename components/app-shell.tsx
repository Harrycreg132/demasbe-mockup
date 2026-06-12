import type { ReactNode } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Topbar } from '@/components/topbar'
import { ObraActivaProvider } from '@/components/obra-activa-context'
import { NotificacionesProvider } from '@/components/notificaciones/notificaciones-context'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ObraActivaProvider>
      <NotificacionesProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="min-w-0 overflow-x-hidden">
            <Topbar />
            {children}
          </SidebarInset>
        </SidebarProvider>
      </NotificacionesProvider>
    </ObraActivaProvider>
  )
}
