'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { PermisosTrabajo } from '@/components/sspa-hse/permisos-trabajo'
import { AnalisisCharlas } from '@/components/sspa-hse/analisis-charlas'
import { IncidentesIndicadores } from '@/components/sspa-hse/incidentes-indicadores'

export function SSPAHSEClient() {
  const [tab, setTab] = useState('permisos')

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Seguridad', href: '/sspa-hse' },
          { label: 'SSPA / HSE' },
        ]}
        title="SSPA / HSE"
        description="Permisos de trabajo (caliente, espacio confinado, excavación, izaje) · ATS/JSA, charlas e inspecciones de EPP · incidentes, casi-accidentes e indicadores (TRIR)"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nuevo permiso
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="permisos">Permisos de trabajo</TabsTrigger>
            <TabsTrigger value="analisis">ATS/JSA, charlas y EPP</TabsTrigger>
            <TabsTrigger value="incidentes">Incidentes e indicadores</TabsTrigger>
          </TabsList>

          <TabsContent value="permisos" className="mt-0">
            <PermisosTrabajo />
          </TabsContent>
          <TabsContent value="analisis" className="mt-0">
            <AnalisisCharlas />
          </TabsContent>
          <TabsContent value="incidentes" className="mt-0">
            <IncidentesIndicadores />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
