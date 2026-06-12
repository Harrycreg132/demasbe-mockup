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
  conteos,
  causaMermaMeta,
  materialDe,
  almacenDe,
  diferenciaConteo,
  valorMerma,
  totalMermas,
  valorInventario,
  formatMXN,
  fmt2,
  fmtFecha,
  type ConteoFisico,
} from '@/lib/almacen-data'
import {
  ClipboardList,
  TrendingDown,
  Wallet,
  Minus,
  Plus,
  Equal,
} from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
}

export function InventarioFisico() {
  const valor = valorInventario()
  const mermas = totalMermas()
  const conDiferencia = conteos.filter((c) => diferenciaConteo(c) !== 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          icon={Wallet}
          label="Valuación de inventario"
          valor={formatMXN(valor, true)}
          detalle="Costo promedio ponderado"
          tono="accent"
        />
        <KpiCard
          icon={TrendingDown}
          label="Mermas valuadas"
          valor={formatMXN(mermas, true)}
          detalle={`${conDiferencia.length} partidas con diferencia`}
          tono="destructive"
        />
        <KpiCard
          icon={ClipboardList}
          label="Partidas conteadas"
          valor={`${conteos.length}`}
          detalle="Último conteo: 09 jun 2026"
          tono="success"
        />
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">
            Inventario físico vs. teórico
          </CardTitle>
          <CardDescription>
            Diferencias entre existencia en sistema y conteo físico, con causa de
            merma y valuación.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Material</TableHead>
                  <TableHead>Almacén</TableHead>
                  <TableHead className="text-right">Teórico</TableHead>
                  <TableHead className="text-right">Físico</TableHead>
                  <TableHead className="text-right">Diferencia</TableHead>
                  <TableHead>Causa</TableHead>
                  <TableHead className="text-right">Valuación merma</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {conteos.map((c) => (
                  <ConteoRow key={c.id} conteo={c} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ConteoRow({ conteo: c }: { conteo: ConteoFisico }) {
  const material = materialDe(c.materialId)
  const almacen = almacenDe(c.almacenId)
  const dif = diferenciaConteo(c)
  const merma = valorMerma(c)
  const meta = c.causa ? causaMermaMeta[c.causa] : undefined

  const DifIcon = dif === 0 ? Equal : dif > 0 ? Plus : Minus
  const difColor =
    dif === 0
      ? 'text-muted-foreground'
      : dif > 0
        ? 'text-success'
        : 'text-destructive'

  return (
    <TableRow>
      <TableCell>
        <p className="text-sm font-medium">{material?.descripcion}</p>
        <p className="text-[11px] text-muted-foreground">
          {material?.sku}
          {c.observacion && <span> · {c.observacion}</span>}
        </p>
      </TableCell>
      <TableCell className="text-sm">{almacen?.codigo}</TableCell>
      <TableCell className="text-right text-sm tabular-nums">
        {fmt2(c.stockTeorico)}
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {fmt2(c.stockFisico)}
      </TableCell>
      <TableCell className="text-right">
        <span
          className={cn(
            'inline-flex items-center justify-end gap-0.5 text-sm font-semibold tabular-nums',
            difColor,
          )}
        >
          <DifIcon className="size-3" />
          {fmt2(Math.abs(dif))}
        </span>
      </TableCell>
      <TableCell>
        {meta ? (
          <Badge variant="outline" className={cn('text-[11px]', tono[meta.tono])}>
            {meta.label}
          </Badge>
        ) : (
          <span className="text-xs text-muted-foreground">Sin diferencia</span>
        )}
      </TableCell>
      <TableCell className="text-right text-sm font-semibold tabular-nums">
        {merma > 0 ? (
          <span className="text-destructive">{formatMXN(merma, true)}</span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
    </TableRow>
  )
}

function KpiCard({
  icon: Icon,
  label,
  valor,
  detalle,
  tono: t,
}: {
  icon: typeof Wallet
  label: string
  valor: string
  detalle: string
  tono: 'accent' | 'destructive' | 'success'
}) {
  return (
    <Card>
      <CardContent className="flex items-start gap-4 p-4">
        <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="text-lg font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{detalle}</p>
        </div>
      </CardContent>
    </Card>
  )
}
