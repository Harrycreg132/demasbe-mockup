'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { EmisionCfdi } from '@/components/cfdi/emision-cfdi'
import { ComplementosRep } from '@/components/cfdi/complementos-rep'
import { RecepcionProveedores } from '@/components/cfdi/recepcion-proveedores'
import { CancelacionesAddendas } from '@/components/cfdi/cancelaciones-addendas'

export function CfdiClient() {
  const [tab, setTab] = useState('emision')

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Finanzas', href: '/contabilidad' }, { label: 'CFDI / Facturación' }]}
        title="CFDI / Facturación"
        description="Emisión CFDI 4.0 · complemento de pago (REP) · validación 69-B de proveedores · cancelaciones y addendas"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Emitir CFDI
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="emision">Emisión CFDI 4.0</TabsTrigger>
            <TabsTrigger value="rep">Complemento de pago</TabsTrigger>
            <TabsTrigger value="proveedores">CFDI proveedores</TabsTrigger>
            <TabsTrigger value="cancelaciones">Cancelaciones / Addendas</TabsTrigger>
          </TabsList>

          <TabsContent value="emision" className="mt-0">
            <EmisionCfdi />
          </TabsContent>
          <TabsContent value="rep" className="mt-0">
            <ComplementosRep />
          </TabsContent>
          <TabsContent value="proveedores" className="mt-0">
            <RecepcionProveedores />
          </TabsContent>
          <TabsContent value="cancelaciones" className="mt-0">
            <CancelacionesAddendas />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
