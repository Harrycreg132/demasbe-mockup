'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { ExpedientesEmpleados } from '@/components/rh-nomina/expedientes-empleados'
import { AsistenciaRaya } from '@/components/rh-nomina/asistencia-raya'
import { NominaCalculo } from '@/components/rh-nomina/nomina-calculo'
import { Capacitaciones } from '@/components/rh-nomina/capacitaciones'

export function RHNominaClient() {
  const [tab, setTab] = useState('expedientes')

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Personas', href: '/rh-nomina' },
          { label: 'RH y Nómina' },
        ]}
        title="RH y Nómina"
        description="Expedientes y contratos por obra determinada · captura manual de asistencia y listas de raya · nómina (ISR, IMSS, INFONAVIT) y CFDI · capacitaciones y certificaciones (DC-3, soldadores)"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nuevo empleado
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="expedientes">Expedientes y contratos</TabsTrigger>
            <TabsTrigger value="asistencia">Asistencia y raya</TabsTrigger>
            <TabsTrigger value="nomina">Nómina y CFDI</TabsTrigger>
            <TabsTrigger value="capacitacion">Capacitación y certificaciones</TabsTrigger>
          </TabsList>

          <TabsContent value="expedientes" className="mt-0">
            <ExpedientesEmpleados />
          </TabsContent>
          <TabsContent value="asistencia" className="mt-0">
            <AsistenciaRaya />
          </TabsContent>
          <TabsContent value="nomina" className="mt-0">
            <NominaCalculo />
          </TabsContent>
          <TabsContent value="capacitacion" className="mt-0">
            <Capacitaciones />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
