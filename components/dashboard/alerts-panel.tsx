import type { LucideIcon } from 'lucide-react'
import {
  FileClock,
  Receipt,
  ShieldAlert,
  Flame,
  PackageX,
  ChevronRight,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { alertas, type Alerta } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const iconByTipo: Record<Alerta['tipo'], LucideIcon> = {
  estimacion: FileClock,
  cfdi: Receipt,
  sspa: ShieldAlert,
  soldador: Flame,
  colada: PackageX,
}

const sevStyles: Record<Alerta['severidad'], string> = {
  alta: 'bg-destructive/15 text-destructive',
  media: 'bg-warning/15 text-warning',
  baja: 'bg-secondary text-muted-foreground',
}

const sevLabel: Record<Alerta['severidad'], string> = {
  alta: 'Alta',
  media: 'Media',
  baja: 'Baja',
}

export function AlertsPanel() {
  return (
    <Card className="h-full">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Alertas y pendientes</CardTitle>
          <Badge variant="outline" className="bg-accent/15 text-accent">
            {alertas.length}
          </Badge>
        </div>
        <CardDescription>Requieren atención de Dirección</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-1.5">
        {alertas.map((a) => {
          const Icon = iconByTipo[a.tipo]
          return (
            <button
              key={a.id}
              className="group flex w-full items-start gap-3 rounded-lg border border-transparent p-2.5 text-left transition-colors hover:border-border hover:bg-secondary/60"
            >
              <span
                className={cn(
                  'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md',
                  sevStyles[a.severidad],
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium">
                    {a.titulo}
                  </span>
                  <Badge
                    variant="secondary"
                    className={cn('shrink-0 text-[10px]', sevStyles[a.severidad])}
                  >
                    {sevLabel[a.severidad]}
                  </Badge>
                </span>
                <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                  {a.detalle}
                </span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground/70">
                  {a.obra}
                </span>
              </span>
              <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          )
        })}
        <Button variant="outline" size="sm" className="mt-1 w-full">
          Ver todas las alertas
        </Button>
      </CardContent>
    </Card>
  )
}
