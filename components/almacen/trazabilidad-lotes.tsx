'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  lotes,
  certificadoMeta,
  materialDe,
  almacenDe,
  formatMXN,
  fmt2,
  fmtFecha,
  type Lote,
} from '@/lib/almacen-data'
import {
  Flame,
  FileCheck2,
  FileWarning,
  FileX2,
  Factory,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Download,
  TriangleAlert,
} from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  accent: 'border-accent/20 bg-accent/10 text-accent',
}

const iconoCert = {
  liberado: FileCheck2,
  pendiente: FileWarning,
  rechazado: FileX2,
}

export function TrazabilidadLotes() {
  const noConformes = lotes.filter((l) => l.estadoCertificado === 'rechazado')
  const pendientes = lotes.filter((l) => l.estadoCertificado === 'pendiente')

  return (
    <div className="flex flex-col gap-4">
      {(noConformes.length > 0 || pendientes.length > 0) && (
        <Card className="border-warning/30 bg-warning/5">
          <CardContent className="flex items-start gap-3 p-4">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warning-foreground" />
            <div>
              <p className="text-sm font-semibold text-warning-foreground">
                {noConformes.length} lote(s) no conforme(s) y {pendientes.length} con
                certificado pendiente
              </p>
              <p className="text-xs text-muted-foreground">
                Material crítico no se libera a obra sin mill certificate aprobado.
                Verifica colada y certificado de calidad antes de surtir.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {lotes.map((l) => (
          <LoteCard key={l.id} lote={l} />
        ))}
      </div>
    </div>
  )
}

function LoteCard({ lote: l }: { lote: Lote }) {
  const [abierto, setAbierto] = useState(false)
  const material = materialDe(l.materialId)
  const almacen = almacenDe(l.almacenId)
  const meta = certificadoMeta[l.estadoCertificado]
  const Icono = iconoCert[l.estadoCertificado]

  return (
    <Card
      className={cn(
        l.estadoCertificado === 'rechazado' && 'border-destructive/30',
      )}
    >
      <CardHeader className="flex-row items-start gap-3 space-y-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <Flame className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base leading-tight">
            {material?.descripcion}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {l.folioLote} · {almacen?.codigo}
          </p>
        </div>
        <Badge variant="outline" className={cn('gap-1 shrink-0', tono[meta.tono])}>
          <Icono className="size-3" />
          {meta.label}
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <Dato icon={Flame} label="N.º de colada (heat)" valor={l.numeroColada} mono />
          <Dato icon={ShieldCheck} label="Mill certificate" valor={l.millCert} mono />
          <Dato icon={Factory} label="Fabricante" valor={`${l.fabricante} · ${l.paisOrigen}`} />
          <Dato icon={FileCheck2} label="Norma" valor={l.norma} />
        </div>

        <Separator />

        <div className="grid grid-cols-3 gap-3 text-sm">
          <Metrica label="Recibido" valor={`${fmt2(l.cantidadRecibida)} ${material?.unidad}`} />
          <Metrica label="Disponible" valor={`${fmt2(l.cantidadDisponible)} ${material?.unidad}`} />
          <Metrica label="Recepción" valor={fmtFecha(l.fechaRecepcion)} />
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            className="text-left text-xs font-medium text-primary hover:underline"
          >
            {abierto ? 'Ocultar' : 'Ver'} pruebas del mill certificate
          </button>
          <Button variant="outline" size="sm" className="h-7 gap-1 text-xs">
            <Download className="size-3" /> Certificado
          </Button>
        </div>

        {abierto && (
          <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-3">
            {l.pruebas.map((p) => (
              <div
                key={p.nombre}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-muted-foreground">{p.nombre}</span>
                <span className="flex items-center gap-1.5 font-medium tabular-nums">
                  {p.valor}
                  {p.resultado === 'cumple' ? (
                    <CheckCircle2 className="size-3.5 text-success" />
                  ) : (
                    <XCircle className="size-3.5 text-destructive" />
                  )}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function Dato({
  icon: Icon,
  label,
  valor,
  mono,
}: {
  icon: typeof Flame
  label: string
  valor: string
  mono?: boolean
}) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className={cn('truncate text-sm font-semibold', mono && 'font-mono')}>
          {valor}
        </p>
      </div>
    </div>
  )
}

function Metrica({ label, valor }: { label: string; valor: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="text-sm font-semibold tabular-nums">{valor}</p>
    </div>
  )
}
