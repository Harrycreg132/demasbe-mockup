'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { DetalleContrato } from '@/components/contratos/detalle-contrato'
import { CatalogoVsReal } from '@/components/contratos/catalogo-vs-real'
import { Convenios } from '@/components/contratos/convenios'
import { Garantias } from '@/components/contratos/garantias'
import { contrato } from '@/lib/contratos-data'

export function ContratosClient() {
  const [tab, setTab] = useState('detalle')

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Obra', href: '/proyectos' }, { label: 'Contratos' }]}
        title="Contratos"
        description={`${contrato.numero} · ${contrato.nombre}`}
        action={
          <Button size="sm" variant="outline">
            <Download className="size-4" /> Exportar
          </Button>
        }
      />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="detalle">Detalle del contrato</TabsTrigger>
            <TabsTrigger value="catalogo">Contratado vs. real</TabsTrigger>
            <TabsTrigger value="convenios">Convenios modificatorios</TabsTrigger>
            <TabsTrigger value="garantias">Garantías y fianzas</TabsTrigger>
          </TabsList>

          <TabsContent value="detalle" className="mt-0">
            <DetalleContrato />
          </TabsContent>

          <TabsContent value="catalogo" className="mt-0">
            <CatalogoVsReal />
          </TabsContent>

          <TabsContent value="convenios" className="mt-0">
            <Convenios />
          </TabsContent>

          <TabsContent value="garantias" className="mt-0">
            <Garantias />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
