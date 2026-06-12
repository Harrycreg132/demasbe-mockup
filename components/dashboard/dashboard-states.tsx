import { AlertTriangle, Building2, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-12 w-full" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full" />
        ))}
      </div>
      <Skeleton className="h-72 w-full" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-80 lg:col-span-2" />
        <Skeleton className="h-80" />
      </div>
    </div>
  )
}

export function DashboardError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-destructive/15 text-destructive">
          <AlertTriangle className="size-6" />
        </span>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">
            No se pudo cargar el tablero
          </h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Ocurrió un error al obtener la información de las obras. Verifica tu
            conexión e inténtalo nuevamente.
          </p>
        </div>
        <Button onClick={onRetry}>
          <RefreshCw className="size-4" /> Reintentar
        </Button>
      </CardContent>
    </Card>
  )
}

export function DashboardEmpty() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
          <Building2 className="size-6" />
        </span>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">Aún no hay obras</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            No se encontraron obras para los filtros seleccionados. Crea una
            obra para comenzar el control físico-financiero.
          </p>
        </div>
        <Button>Crear obra</Button>
      </CardContent>
    </Card>
  )
}
