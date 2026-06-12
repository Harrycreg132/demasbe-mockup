'use client'

import { useEffect, useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PageHeader } from '@/components/page-header'
import { KpiCards } from '@/components/dashboard/kpi-cards'
import { ObrasTable } from '@/components/dashboard/obras-table'
import { CurvaSChart, FlujoChart } from '@/components/dashboard/dashboard-charts'
import { AlertsPanel } from '@/components/dashboard/alerts-panel'
import { DashboardFilters } from '@/components/dashboard/dashboard-filters'
import {
  DashboardEmpty,
  DashboardError,
  DashboardSkeleton,
} from '@/components/dashboard/dashboard-states'
import { empresas } from '@/lib/mock-data'

type ViewState = 'ok' | 'loading' | 'error' | 'empty'

export function DashboardClient() {
  const [view, setView] = useState<ViewState>('loading')

  // Filtros
  const [empresa, setEmpresa] = useState(empresas[0].id)
  const [obra, setObra] = useState('todas')
  const [region, setRegion] = useState('Todas')
  const [periodo, setPeriodo] = useState('Este mes')

  // Simula la carga inicial de datos (skeletons)
  useEffect(() => {
    const t = setTimeout(() => setView('ok'), 1100)
    return () => clearTimeout(t)
  }, [])

  function reload() {
    setView('loading')
    setTimeout(() => setView('ok'), 1100)
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Análisis', href: '/' },
          { label: 'Dashboards (BI)', href: '/' },
          { label: 'Dirección' },
        ]}
        title="Dashboard de Dirección"
        description="Control físico-financiero en tiempo real de todas las obras."
        action={
          <>
            {/* Selector de estados (demo de loading/error/vacío) */}
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
                Estado: vista
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Demostrar estado</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={view}
                  onValueChange={(v) => setView(v as ViewState)}
                >
                  <DropdownMenuRadioItem value="ok">
                    Con datos
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="loading">
                    Cargando
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="error">
                    Error
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="empty">
                    Vacío
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Download className="size-4" /> Exportar
            </Button>
            <Button size="sm">
              <Plus className="size-4" /> Nueva obra
            </Button>
          </>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        {view === 'loading' ? (
          <DashboardSkeleton />
        ) : view === 'error' ? (
          <DashboardError onRetry={reload} />
        ) : (
          <div className="flex flex-col gap-4">
            <DashboardFilters
              empresa={empresa}
              setEmpresa={setEmpresa}
              obra={obra}
              setObra={setObra}
              region={region}
              setRegion={setRegion}
              periodo={periodo}
              setPeriodo={setPeriodo}
            />

            {view === 'empty' ? (
              <DashboardEmpty />
            ) : (
              <>
                <KpiCards />

                <div className="grid gap-4 xl:grid-cols-2">
                  <CurvaSChart />
                  <FlujoChart />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <ObrasTable />
                  </div>
                  <AlertsPanel />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  )
}
