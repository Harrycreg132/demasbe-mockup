'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { CatalogoConceptos } from '@/components/presupuestos/catalogo-conceptos'
import { ApuEditor } from '@/components/presupuestos/apu-editor'
import { InsumosMatriz } from '@/components/presupuestos/insumos-matriz'
import { ComparativoVersiones } from '@/components/presupuestos/comparativo-versiones'
import { conceptos } from '@/lib/apu-data'

export function PresupuestosClient() {
  // Concepto seleccionado para el editor de APU
  const [conceptoId, setConceptoId] = useState<string>('c-2-1')
  const [tab, setTab] = useState('catalogo')

  function abrirApu(id: string) {
    setConceptoId(id)
    setTab('apu')
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Obra', href: '/proyectos' }, { label: 'Presupuestos (APU)' }]}
        title="Presupuestos y Precios Unitarios"
        description="Catálogo de conceptos, análisis de precios unitarios y explosión de insumos."
        action={
          <Button size="sm" variant="outline">
            <Download className="size-4" /> Exportar
          </Button>
        }
      />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="catalogo">Catálogo de conceptos</TabsTrigger>
            <TabsTrigger value="apu">Análisis de P.U.</TabsTrigger>
            <TabsTrigger value="insumos">Insumos y explosión</TabsTrigger>
            <TabsTrigger value="comparativo">Comparativo de versiones</TabsTrigger>
          </TabsList>

          <TabsContent value="catalogo" className="mt-0">
            <CatalogoConceptos onEditApu={abrirApu} />
          </TabsContent>

          <TabsContent value="apu" className="mt-0">
            <ApuEditor
              conceptoId={conceptoId}
              onChangeConcepto={setConceptoId}
              conceptos={conceptos.filter((c) => !c.esTitulo)}
            />
          </TabsContent>

          <TabsContent value="insumos" className="mt-0">
            <InsumosMatriz />
          </TabsContent>

          <TabsContent value="comparativo" className="mt-0">
            <ComparativoVersiones />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
