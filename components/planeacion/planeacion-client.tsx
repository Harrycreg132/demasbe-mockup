'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Upload, Download, FileInput, FileOutput, ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { WbsGantt } from '@/components/planeacion/wbs-gantt'
import { CurvaSPrograma } from '@/components/planeacion/curva-s-programa'
import { ProgramasRecursos } from '@/components/planeacion/programas-recursos'

export function PlaneacionClient() {
  const [tab, setTab] = useState('gantt')

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Obra', href: '/proyectos' }, { label: 'Planeación' }]}
        title="Planeación y Programación"
        description="PTAR Norte · Programa de obra ene–dic 2025"
        action={
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="sm" variant="outline" />}>
                <Upload className="size-4" /> Importar
                <ChevronDown className="size-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Importar programa</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() =>
                    toast.info('Importar desde MS Project', {
                      description: 'Selecciona un archivo .mpp o .xml',
                    })
                  }
                >
                  <FileInput className="size-4" /> MS Project (.mpp / .xml)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    toast.info('Importar desde Primavera P6', {
                      description: 'Selecciona un archivo .xer',
                    })
                  }
                >
                  <FileInput className="size-4" /> Primavera P6 (.xer)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="sm" />}>
                <Download className="size-4" /> Exportar
                <ChevronDown className="size-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Exportar programa</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() =>
                    toast.success('Exportando a MS Project', {
                      description: 'Generando archivo programa.mpp',
                    })
                  }
                >
                  <FileOutput className="size-4" /> MS Project (.mpp)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    toast.success('Exportando a Primavera P6', {
                      description: 'Generando archivo programa.xer',
                    })
                  }
                >
                  <FileOutput className="size-4" /> Primavera P6 (.xer)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    toast.success('Exportando a Excel', {
                      description: 'Generando archivo programa.xlsx',
                    })
                  }
                >
                  <FileOutput className="size-4" /> Excel (.xlsx)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <Tabs value={tab} onValueChange={setTab} className="gap-4">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="gantt">WBS / Gantt</TabsTrigger>
            <TabsTrigger value="curva">Curva S</TabsTrigger>
            <TabsTrigger value="recursos">Programas de recursos</TabsTrigger>
          </TabsList>

          <TabsContent value="gantt" className="mt-0">
            <WbsGantt />
          </TabsContent>

          <TabsContent value="curva" className="mt-0">
            <CurvaSPrograma />
          </TabsContent>

          <TabsContent value="recursos" className="mt-0">
            <ProgramasRecursos />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
