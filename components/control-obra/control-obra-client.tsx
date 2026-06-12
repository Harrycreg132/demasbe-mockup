'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { CapturaAvance } from '@/components/control-obra/captura-avance'
import { Bitacora } from '@/components/control-obra/bitacora'
import { Volumetria } from '@/components/control-obra/volumetria'
import { Desviacion } from '@/components/control-obra/desviacion'

export function ControlObraClient() {
  const [tab, setTab] = useState('captura')
  const [capturaOpen, setCapturaOpen] = useState(false)

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Obra', href: '/proyectos' }, { label: 'Control de Obra' }]}
        title="Control de Obra"
        description="PTAR Norte · Avance físico-financiero al 9 jun 2025"
        action={
          <Button size="sm" onClick={() => setCapturaOpen(true)}>
            <Plus className="size-4" /> Capturar avance
          </Button>
        }
      />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="captura">Captura de avance</TabsTrigger>
            <TabsTrigger value="bitacora">Reporte diario / Bitácora</TabsTrigger>
            <TabsTrigger value="volumetria">Volumetría</TabsTrigger>
            <TabsTrigger value="desviacion">Desviación y Curva S</TabsTrigger>
          </TabsList>

          <TabsContent value="captura" className="mt-0">
            <CapturaAvance open={capturaOpen} onOpenChange={setCapturaOpen} />
          </TabsContent>

          <TabsContent value="bitacora" className="mt-0">
            <Bitacora />
          </TabsContent>

          <TabsContent value="volumetria" className="mt-0">
            <Volumetria />
          </TabsContent>

          <TabsContent value="desviacion" className="mt-0">
            <Desviacion />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
