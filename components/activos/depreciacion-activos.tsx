'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { cn } from '@/lib/utils'
import {
  activos,
  depreciacionAnualContable,
  depreciacionAcumuladaContable,
  valorEnLibrosContable,
  depreciacionAnualFiscal,
  depreciacionAcumuladaFiscal,
  valorEnLibrosFiscal,
  formatMXN,
  fmtPct,
  type ActivoFijo,
} from '@/lib/activos-data'
import { Scale, BookOpen, Landmark } from 'lucide-react'

export function DepreciacionActivos() {
  const totalAnualContable = activos.reduce((s, a) => s + depreciacionAnualContable(a), 0)
  const totalAnualFiscal = activos.reduce((s, a) => s + depreciacionAnualFiscal(a), 0)
  const diferencia = totalAnualFiscal - totalAnualContable

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ResumenCard icon={BookOpen} label="Depreciación contable anual" valor={formatMXN(totalAnualContable, true)} tonoKey="accent" />
        <ResumenCard icon={Landmark} label="Depreciación fiscal anual" valor={formatMXN(totalAnualFiscal, true)} tonoKey="success" />
        <ResumenCard
          icon={Scale}
          label="Diferencia contable-fiscal"
          valor={`${diferencia >= 0 ? '+' : ''}${formatMXN(diferencia, true)}`}
          tonoKey={diferencia >= 0 ? 'warning' : 'destructive'}
        />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Cédula de depreciación</CardTitle>
          <CardDescription>
            Comparativo de depreciación contable (línea recta sobre valor depreciable) vs. fiscal
            (tasa LISR sobre costo).
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Activo</TableHead>
                  <TableHead className="text-right">Costo</TableHead>
                  <TableHead className="text-right">Dep. contable anual</TableHead>
                  <TableHead className="text-right">VL contable</TableHead>
                  <TableHead className="text-right">Tasa fiscal</TableHead>
                  <TableHead className="text-right">Dep. fiscal anual</TableHead>
                  <TableHead className="text-right">VL fiscal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activos.map((a) => (
                  <DepRow key={a.id} activo={a} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DepRow({ activo: a }: { activo: ActivoFijo }) {
  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-medium">{a.descripcion}</p>
        <p className="text-[11px] text-muted-foreground">
          {a.codigo} · {a.centroCosto} · vida útil {a.vidaUtilContable} años
        </p>
        <p className="text-[11px] text-muted-foreground">
          Acum. contable {formatMXN(depreciacionAcumuladaContable(a), true)} · fiscal{' '}
          {formatMXN(depreciacionAcumuladaFiscal(a), true)}
        </p>
      </TableCell>
      <TableCell className="text-right text-sm tabular-nums">
        {formatMXN(a.costoAdquisicion, true)}
      </TableCell>
      <TableCell className="text-right text-sm tabular-nums">
        {formatMXN(depreciacionAnualContable(a), true)}
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(valorEnLibrosContable(a), true)}
      </TableCell>
      <TableCell className="text-right">
        <Badge variant="outline" className="text-[11px]">
          {fmtPct(a.tasaFiscal * 100)}
        </Badge>
      </TableCell>
      <TableCell className="text-right text-sm tabular-nums">
        {formatMXN(depreciacionAnualFiscal(a), true)}
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {formatMXN(valorEnLibrosFiscal(a), true)}
      </TableCell>
    </TableRow>
  )
}

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

function ResumenCard({
  icon: Icon,
  label,
  valor,
  tonoKey,
}: {
  icon: typeof Scale
  label: string
  valor: string
  tonoKey: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg', tono[tonoKey])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
        </div>
      </CardContent>
    </Card>
  )
}
