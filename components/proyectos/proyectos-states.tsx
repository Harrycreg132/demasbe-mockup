import { AlertTriangle, Building2, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function ListaSkeleton({ vista }: { vista: 'lista' | 'tarjetas' }) {
  if (vista === 'tarjetas') {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-64 w-full" />
        ))}
      </div>
    )
  }
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4">
        <Skeleton className="h-10 w-full" />
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </CardContent>
    </Card>
  )
}

export function ProyectosError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-destructive/15 text-destructive">
          <AlertTriangle className="size-6" />
        </span>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">No se pudieron cargar las obras</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Ocurrió un error al obtener el listado de proyectos. Verifica tu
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

export function ProyectosEmpty() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
          <Building2 className="size-6" />
        </span>
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">Aún no hay obras registradas</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Crea tu primera obra para comenzar a controlar presupuesto,
            contrato, avance y costos desde un solo lugar.
          </p>
        </div>
        <Button render={<Link href="/proyectos/nueva" />}>Crear obra</Button>
      </CardContent>
    </Card>
  )
}

export function DetalleSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6">
      <Skeleton className="h-10 w-full" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-80 lg:col-span-2" />
        <Skeleton className="h-80" />
      </div>
    </div>
  )
}
