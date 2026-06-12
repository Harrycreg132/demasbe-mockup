'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
  catalogoCuentas,
  entregablesSAT,
  envioSATMeta,
  formatMXN,
  fmtFecha,
} from '@/lib/contabilidad-data'
import { FileCode2, Download, BookText } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
}

export function ContabilidadElectronica() {
  const totalDeudoras = catalogoCuentas
    .filter((c) => c.naturaleza === 'deudora')
    .reduce((s, c) => s + c.saldo, 0)
  const totalAcreedoras = catalogoCuentas
    .filter((c) => c.naturaleza === 'acreedora')
    .reduce((s, c) => s + c.saldo, 0)

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Entregables XML para el SAT</CardTitle>
          <CardDescription>
            Catálogo de cuentas, balanza de comprobación y pólizas del periodo.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {entregablesSAT.map((e) => {
            const m = envioSATMeta[e.estado]
            return (
              <div key={e.id} className="flex flex-col gap-2 rounded-lg border p-3">
                <div className="flex items-start gap-2">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                    <FileCode2 className="size-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-tight">{e.tipo}</p>
                    <p className="text-[11px] text-muted-foreground">Periodo {e.periodo}</p>
                  </div>
                  <Badge variant="outline" className={cn('shrink-0 text-[11px]', tono[m.tono])}>
                    {m.label}
                  </Badge>
                </div>
                <p className="truncate font-mono text-[11px] text-muted-foreground">{e.archivo}</p>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-[11px] text-muted-foreground">
                    {e.acuse ? `Acuse ${e.acuse}` : `Generado ${fmtFecha(e.fechaGeneracion)}`}
                  </span>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                    <Download className="size-3.5" /> XML
                  </Button>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookText className="size-4 text-muted-foreground" />
              <CardTitle className="text-base">Catálogo de cuentas · código agrupador SAT</CardTitle>
            </div>
            <Badge variant="outline" className="text-[11px]">
              {catalogoCuentas.length} cuentas
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agrupador</TableHead>
                  <TableHead>Cuenta</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Naturaleza</TableHead>
                  <TableHead className="text-right">Saldo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {catalogoCuentas.map((c) => (
                  <TableRow key={c.cuenta}>
                    <TableCell className="font-mono text-xs">{c.codigoAgrupador}</TableCell>
                    <TableCell className="font-mono text-xs">{c.cuenta}</TableCell>
                    <TableCell className="text-sm font-medium">{c.nombre}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-[11px]',
                          c.naturaleza === 'deudora' ? tono.accent : tono.success,
                        )}
                      >
                        {c.naturaleza === 'deudora' ? 'Deudora' : 'Acreedora'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {formatMXN(c.saldo)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="border-t-2">
                  <TableCell colSpan={4} className="text-sm font-semibold">
                    Sumas — Deudoras / Acreedoras
                  </TableCell>
                  <TableCell className="text-right text-sm font-bold tabular-nums">
                    {formatMXN(totalDeudoras, true)} / {formatMXN(totalAcreedoras, true)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
