'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { PolizasObra } from '@/components/contabilidad/polizas-obra'
import { ContabilidadElectronica } from '@/components/contabilidad/contabilidad-electronica'
import { CarteraCxcCxp } from '@/components/contabilidad/cartera-cxc-cxp'
import { ConciliacionBancaria } from '@/components/contabilidad/conciliacion-bancaria'

export function ContabilidadClient() {
  const [tab, setTab] = useState('polizas')

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Finanzas', href: '/contabilidad' }, { label: 'Contabilidad' }]}
        title="Contabilidad"
        description="Pólizas con centro de costo por obra · contabilidad electrónica SAT · CxC y CxP · conciliación bancaria"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nueva póliza
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="polizas">Pólizas</TabsTrigger>
            <TabsTrigger value="sat">Contabilidad electrónica</TabsTrigger>
            <TabsTrigger value="cartera">CxC / CxP</TabsTrigger>
            <TabsTrigger value="conciliacion">Conciliación</TabsTrigger>
          </TabsList>

          <TabsContent value="polizas" className="mt-0">
            <PolizasObra />
          </TabsContent>
          <TabsContent value="sat" className="mt-0">
            <ContabilidadElectronica />
          </TabsContent>
          <TabsContent value="cartera" className="mt-0">
            <CarteraCxcCxp />
          </TabsContent>
          <TabsContent value="conciliacion" className="mt-0">
            <ConciliacionBancaria />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
