'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { RegistroActivos } from '@/components/activos/registro-activos'
import { DepreciacionActivos } from '@/components/activos/depreciacion-activos'

export function ActivosClient() {
  const [tab, setTab] = useState('registro')

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Finanzas', href: '/contabilidad' }, { label: 'Activos Fijos' }]}
        title="Activos Fijos"
        description="Registro de activos · depreciación contable (línea recta) y fiscal (LISR) · valor en libros"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Alta de activo
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="registro">Registro de activos</TabsTrigger>
            <TabsTrigger value="depreciacion">Depreciación contable / fiscal</TabsTrigger>
          </TabsList>

          <TabsContent value="registro" className="mt-0">
            <RegistroActivos />
          </TabsContent>
          <TabsContent value="depreciacion" className="mt-0">
            <DepreciacionActivos />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
