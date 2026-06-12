'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { InventarioFlota } from '@/components/maquinaria/inventario-flota'
import { HorasOperacion } from '@/components/maquinaria/horas-operacion'
import { OrdenesMantenimiento } from '@/components/maquinaria/ordenes-mantenimiento'
import { CombustibleRendimiento } from '@/components/maquinaria/combustible-rendimiento'

export function MaquinariaClient() {
  const [tab, setTab] = useState('flota')

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Suministro', href: '/compras' },
          { label: 'Maquinaria, Equipo y Combustible' },
        ]}
        title="Maquinaria, Equipo y Combustible"
        description="Inventario propio/rentado con costo horario · horas trabajadas vs. paradas · órdenes de mantenimiento · combustible, rendimiento y alertas de vigencia"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nueva orden
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="flota">Inventario de flota</TabsTrigger>
            <TabsTrigger value="horas">Horas / Disponibilidad</TabsTrigger>
            <TabsTrigger value="mantenimiento">Mantenimiento</TabsTrigger>
            <TabsTrigger value="combustible">Combustible y vigencias</TabsTrigger>
          </TabsList>

          <TabsContent value="flota" className="mt-0">
            <InventarioFlota />
          </TabsContent>
          <TabsContent value="horas" className="mt-0">
            <HorasOperacion />
          </TabsContent>
          <TabsContent value="mantenimiento" className="mt-0">
            <OrdenesMantenimiento />
          </TabsContent>
          <TabsContent value="combustible" className="mt-0">
            <CombustibleRendimiento />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
