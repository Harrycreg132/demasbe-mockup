'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { PlanesItp } from '@/components/qa-qc/planes-itp'
import { ControlSoldadura } from '@/components/qa-qc/control-soldadura'
import { EnsayosNcr } from '@/components/qa-qc/ensayos-ncr'
import { DossierCalidad } from '@/components/qa-qc/dossier-calidad'

export function QaQcClient() {
  const [tab, setTab] = useState('itp')

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Calidad e Ingeniería', href: '/qa-qc' },
          { label: 'QA/QC y Dossier' },
        ]}
        title="Calidad QA/QC y Dossier"
        description="Planes de inspección y pruebas (ITP/PIP) · control de soldadura (mapa de juntas, WPS/PQR/WPQ, lotes por colada) · ensayos NDT (RT/UT/PT) y pruebas hidrostáticas · No Conformidades (NCR) · generador del Dossier/Data Book"
        action={
          <Button size="sm">
            <Plus className="size-4" /> Nuevo registro
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="itp">Planes ITP/PIP</TabsTrigger>
            <TabsTrigger value="soldadura">Control de soldadura</TabsTrigger>
            <TabsTrigger value="ndt">Ensayos NDT y NCR</TabsTrigger>
            <TabsTrigger value="dossier">Dossier de calidad</TabsTrigger>
          </TabsList>

          <TabsContent value="itp" className="mt-0">
            <PlanesItp />
          </TabsContent>
          <TabsContent value="soldadura" className="mt-0">
            <ControlSoldadura />
          </TabsContent>
          <TabsContent value="ndt" className="mt-0">
            <EnsayosNcr />
          </TabsContent>
          <TabsContent value="dossier" className="mt-0">
            <DossierCalidad />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
