'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { CalendarioPagos } from '@/components/tesoreria/calendario-pagos'
import { FlujoEfectivo } from '@/components/tesoreria/flujo-efectivo'
import { LayoutsBancarios } from '@/components/tesoreria/layouts-bancarios'

export function TesoreriaClient() {
  const [tab, setTab] = useState('calendario')

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Finanzas', href: '/contabilidad' }, { label: 'Tesorería' }]}
        title="Tesorería"
        description="Calendario de pagos · flujo de efectivo por obra y consolidado · layouts bancarios"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Programar pago
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="calendario">Calendario de pagos</TabsTrigger>
            <TabsTrigger value="flujo">Flujo de efectivo</TabsTrigger>
            <TabsTrigger value="layouts">Layouts bancarios</TabsTrigger>
          </TabsList>

          <TabsContent value="calendario" className="mt-0">
            <CalendarioPagos />
          </TabsContent>
          <TabsContent value="flujo" className="mt-0">
            <FlujoEfectivo />
          </TabsContent>
          <TabsContent value="layouts" className="mt-0">
            <LayoutsBancarios />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
