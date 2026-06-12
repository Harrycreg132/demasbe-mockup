'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { ExistenciasAlmacenes } from '@/components/almacen/existencias-almacenes'
import { ValesMovimientos } from '@/components/almacen/vales-movimientos'
import { TrazabilidadLotes } from '@/components/almacen/trazabilidad-lotes'
import { InventarioFisico } from '@/components/almacen/inventario-fisico'

export function AlmacenClient() {
  const [tab, setTab] = useState('almacenes')

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Suministro', href: '/compras' },
          { label: 'Almacén e Inventario' },
        ]}
        title="Almacén e Inventario"
        description="Almacenes por obra y central · vales imputados · trazabilidad de material crítico · inventario físico y mermas"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nuevo vale
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="almacenes">Almacenes</TabsTrigger>
            <TabsTrigger value="vales">Vales E/S</TabsTrigger>
            <TabsTrigger value="trazabilidad">Trazabilidad</TabsTrigger>
            <TabsTrigger value="inventario">Inventario físico</TabsTrigger>
          </TabsList>

          <TabsContent value="almacenes" className="mt-0">
            <ExistenciasAlmacenes />
          </TabsContent>
          <TabsContent value="vales" className="mt-0">
            <ValesMovimientos />
          </TabsContent>
          <TabsContent value="trazabilidad" className="mt-0">
            <TrazabilidadLotes />
          </TabsContent>
          <TabsContent value="inventario" className="mt-0">
            <InventarioFisico />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
