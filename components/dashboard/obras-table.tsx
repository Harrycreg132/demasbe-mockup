'use client'

import { ArrowUpRight, ExternalLink } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { obras, formatMXN, desviacion, type Obra } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const estatusStyles: Record<Obra['estatus'], string> = {
  'En ejecución': 'bg-success/15 text-success border-success/20',
  'Por iniciar': 'bg-secondary text-secondary-foreground',
  Suspendida: 'bg-warning/15 text-warning border-warning/20',
  Cerrada: 'bg-muted text-muted-foreground',
}

const desvStyles = {
  success: 'bg-success/15 text-success border-success/20',
  warning: 'bg-warning/15 text-warning border-warning/20',
  destructive: 'bg-destructive/15 text-destructive border-destructive/20',
}

export function ObrasTable() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-base">Obras activas</CardTitle>
          <CardDescription>
            Control físico-financiero por proyecto
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" className="hidden sm:flex">
          Ver todas <ArrowUpRight className="size-4" />
        </Button>
      </CardHeader>
      <CardContent className="px-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="min-w-[240px] pl-6">Obra</TableHead>
                <TableHead className="min-w-[180px]">% Avance físico</TableHead>
                <TableHead className="min-w-[180px]">% Avance financ.</TableHead>
                <TableHead className="text-right">Presupuesto</TableHead>
                <TableHead className="text-right">Estimado</TableHead>
                <TableHead className="text-right">Facturado</TableHead>
                <TableHead className="text-center">Desviación</TableHead>
                <TableHead className="pr-6 text-right">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {obras.map((o) => {
                const d = desviacion(o)
                return (
                  <TableRow key={o.id}>
                    <TableCell className="pl-6">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium leading-snug">
                          {o.nombre}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {o.cliente}
                        </span>
                        <div className="mt-0.5 flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={cn('text-[11px]', estatusStyles[o.estatus])}
                          >
                            {o.estatus}
                          </Badge>
                          <span className="text-[11px] text-muted-foreground">
                            {o.ubicacion}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={o.avanceFisico} className="h-2 w-24" />
                        <span className="text-sm font-medium tabular-nums">
                          {o.avanceFisico}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={o.avanceFinanciero}
                          className="h-2 w-24"
                        />
                        <span className="text-sm font-medium tabular-nums">
                          {o.avanceFinanciero}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {formatMXN(o.presupuesto, true)}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {formatMXN(o.estimado, true)}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {formatMXN(o.facturado, true)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant="outline"
                        className={cn('tabular-nums', desvStyles[d.estado])}
                      >
                        {d.valor > 0 ? '+' : ''}
                        {d.valor} pts
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1 text-primary"
                      >
                        Ver <ExternalLink className="size-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
