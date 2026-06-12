'use client'

import { ShieldCheck, ShieldAlert, ShieldX, Clock, CircleDashed } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  fianzas,
  semaforoFianza,
  type SemaforoNivel,
  type Fianza,
  fmtFecha,
  formatMXN,
} from '@/lib/contratos-data'
import { cn } from '@/lib/utils'

const nivelConfig: Record<
  SemaforoNivel,
  { dot: string; text: string; badge: string; icon: React.ElementType; label: string }
> = {
  vencido: {
    dot: 'bg-destructive',
    text: 'text-destructive',
    badge: 'border-destructive/30 bg-destructive/10 text-destructive',
    icon: ShieldX,
    label: 'Vencida',
  },
  critico: {
    dot: 'bg-destructive',
    text: 'text-destructive',
    badge: 'border-destructive/30 bg-destructive/10 text-destructive',
    icon: ShieldAlert,
    label: 'Crítico (≤30 d)',
  },
  proximo: {
    dot: 'bg-accent',
    text: 'text-accent',
    badge: 'border-accent/30 bg-accent/10 text-accent',
    icon: Clock,
    label: 'Próximo (≤90 d)',
  },
  vigente: {
    dot: 'bg-success',
    text: 'text-success',
    badge: 'border-success/30 bg-success/10 text-success',
    icon: ShieldCheck,
    label: 'Vigente',
  },
  pendiente: {
    dot: 'bg-muted-foreground',
    text: 'text-muted-foreground',
    badge: 'border-border bg-muted text-muted-foreground',
    icon: CircleDashed,
    label: 'Por constituir',
  },
}

export function Garantias() {
  const conteo = fianzas.reduce(
    (acc, f) => {
      const { nivel } = semaforoFianza(f)
      acc[nivel] = (acc[nivel] ?? 0) + 1
      return acc
    },
    {} as Record<SemaforoNivel, number>,
  )

  const montoAsegurado = fianzas
    .filter((f) => f.estatus !== 'Pendiente')
    .reduce((s, f) => s + f.monto, 0)

  return (
    <div className="flex flex-col gap-4">
      {/* Resumen semáforo */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ResumenCard
          label="Monto asegurado vigente"
          valor={formatMXN(montoAsegurado, false)}
        />
        <ResumenCard
          label="Vigentes"
          valor={String((conteo.vigente ?? 0) + (conteo.proximo ?? 0))}
          nivel="vigente"
        />
        <ResumenCard
          label="Por vencer (≤90 d)"
          valor={String(conteo.proximo ?? 0)}
          nivel="proximo"
        />
        <ResumenCard
          label="Críticas / vencidas"
          valor={String((conteo.critico ?? 0) + (conteo.vencido ?? 0))}
          nivel="critico"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Garantías y fianzas</CardTitle>
          <CardDescription>
            Pólizas de anticipo, cumplimiento, buena calidad y vicios ocultos con
            semáforo de vencimiento.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[40px] pl-6" />
                  <TableHead className="min-w-[150px]">Tipo</TableHead>
                  <TableHead>Afianzadora</TableHead>
                  <TableHead>Póliza</TableHead>
                  <TableHead className="text-right">Monto</TableHead>
                  <TableHead>Inicio</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead className="pr-6">Estatus</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fianzas.map((f) => (
                  <FianzaRow key={f.id} fianza={f} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Leyenda */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-xs text-muted-foreground">
        <span className="font-medium">Semáforo:</span>
        {(['vigente', 'proximo', 'critico', 'vencido', 'pendiente'] as SemaforoNivel[]).map(
          (n) => (
            <span key={n} className="inline-flex items-center gap-1.5">
              <span className={cn('size-2 rounded-full', nivelConfig[n].dot)} />
              {nivelConfig[n].label}
            </span>
          ),
        )}
      </div>
    </div>
  )
}

function FianzaRow({ fianza: f }: { fianza: Fianza }) {
  const { nivel, label } = semaforoFianza(f)
  const cfg = nivelConfig[nivel]
  const Icon = cfg.icon

  return (
    <TableRow>
      <TableCell className="pl-6">
        <span
          className={cn('flex size-2.5 rounded-full', cfg.dot)}
          aria-hidden
        />
        <span className="sr-only">{cfg.label}</span>
      </TableCell>
      <TableCell>
        <span className="inline-flex items-center gap-2 text-sm font-medium">
          <Icon className={cn('size-4', cfg.text)} />
          {f.tipo}
        </span>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {f.afianzadora}
      </TableCell>
      <TableCell className="font-mono text-sm text-muted-foreground">
        {f.poliza}
      </TableCell>
      <TableCell className="text-right text-sm font-medium tabular-nums">
        {formatMXN(f.monto, false)}
      </TableCell>
      <TableCell className="text-sm text-muted-foreground tabular-nums">
        {fmtFecha(f.inicio)}
      </TableCell>
      <TableCell className="text-sm tabular-nums">
        {fmtFecha(f.vencimiento)}
      </TableCell>
      <TableCell className="pr-6">
        <Badge variant="outline" className={cn('font-normal', cfg.badge)}>
          {label}
        </Badge>
      </TableCell>
    </TableRow>
  )
}

function ResumenCard({
  label,
  valor,
  nivel,
}: {
  label: string
  valor: string
  nivel?: SemaforoNivel
}) {
  const cfg = nivel ? nivelConfig[nivel] : null
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-4">
        <div className="flex items-center gap-1.5">
          {cfg && <span className={cn('size-2 rounded-full', cfg.dot)} />}
          <span className="text-xs font-medium text-muted-foreground">
            {label}
          </span>
        </div>
        <p
          className={cn(
            'text-xl font-bold tracking-tight tabular-nums',
            cfg?.text,
          )}
        >
          {valor}
        </p>
      </CardContent>
    </Card>
  )
}
