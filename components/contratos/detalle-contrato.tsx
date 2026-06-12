'use client'

import {
  Banknote,
  CalendarRange,
  Percent,
  Landmark,
  AlertTriangle,
  FileSignature,
  Building2,
  User,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  contrato,
  montoVigente,
  diasAmpliados,
  fechaTerminoVigente,
  fmtFecha,
  fmtPct,
  formatMXN,
} from '@/lib/contratos-data'
import { cn } from '@/lib/utils'

const tipoDescripcion: Record<string, string> = {
  'Precios unitarios': 'Pago por volumen ejecutado a precios unitarios pactados.',
  'Precio alzado': 'Monto fijo por la totalidad de los trabajos.',
  Mixto: 'Combinación de precios unitarios y precio alzado por partidas.',
  Administración: 'Reembolso de costos directos más honorario por administración.',
}

export function DetalleContrato() {
  const vigente = montoVigente()
  const anticipo = (contrato.montoOriginal * contrato.pctAnticipo) / 100
  const retencion = (vigente * contrato.pctRetencion) / 100
  const dias = diasAmpliados()

  const kpis = [
    {
      label: 'Monto original',
      valor: formatMXN(contrato.montoOriginal, false),
      icon: Banknote,
      tono: 'primary' as const,
    },
    {
      label: 'Monto vigente',
      valor: formatMXN(vigente, false),
      nota:
        vigente !== contrato.montoOriginal
          ? `${vigente > contrato.montoOriginal ? '+' : '−'}${formatMXN(Math.abs(vigente - contrato.montoOriginal), false)} por convenios`
          : 'Sin convenios autorizados',
      icon: FileSignature,
      tono: 'accent' as const,
    },
    {
      label: 'Anticipo',
      valor: formatMXN(anticipo, false),
      nota: `${fmtPct(contrato.pctAnticipo)} del monto`,
      icon: Percent,
      tono: 'success' as const,
    },
    {
      label: 'Fondo de garantía',
      valor: formatMXN(retencion, false),
      nota: `${fmtPct(contrato.pctRetencion)} de retención`,
      icon: Landmark,
      tono: 'primary' as const,
    },
  ]

  const toneStyles = {
    primary: 'bg-secondary text-primary',
    accent: 'bg-accent/15 text-accent',
    success: 'bg-success/15 text-success',
  }

  return (
    <div className="flex flex-col gap-4">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="gap-0 py-0">
            <CardContent className="flex flex-col gap-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {k.label}
                </span>
                <span
                  className={cn(
                    'flex size-7 items-center justify-center rounded-md',
                    toneStyles[k.tono],
                  )}
                >
                  <k.icon className="size-4" />
                </span>
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight tabular-nums">
                  {k.valor}
                </p>
                {k.nota && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {k.nota}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Datos generales */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="text-base">Datos generales</CardTitle>
                <CardDescription>{contrato.numero}</CardDescription>
              </div>
              <Badge
                variant="outline"
                className="border-success/30 bg-success/10 text-success"
              >
                {contrato.estatus}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Cliente" icon={Building2} value={contrato.cliente} />
              <Field
                label="Tipo de contrato"
                icon={FileSignature}
                value={
                  <span className="inline-flex items-center gap-2">
                    {contrato.tipo}
                    <Badge variant="secondary" className="font-normal">
                      {contrato.tipo === 'Precios unitarios'
                        ? 'PU'
                        : contrato.tipo === 'Precio alzado'
                          ? 'PA'
                          : contrato.tipo}
                    </Badge>
                  </span>
                }
              />
              <Field
                label="Residente de obra"
                icon={User}
                value={contrato.residente}
              />
              <Field
                label="Superintendente"
                icon={User}
                value={contrato.superintendente}
              />
            </div>
            <Separator />
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Objeto del contrato
              </p>
              <p className="mt-1 text-sm leading-relaxed text-pretty">
                {contrato.objeto}
              </p>
            </div>
            <Separator />
            <p className="text-xs text-muted-foreground">
              {tipoDescripcion[contrato.tipo]}
            </p>
          </CardContent>
        </Card>

        {/* Vigencia y condiciones */}
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarRange className="size-4 text-primary" />
                Vigencia
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <Row label="Inicio" value={fmtFecha(contrato.fechaInicio)} />
              <Row
                label="Término original"
                value={fmtFecha(contrato.fechaTermino)}
              />
              <Row
                label="Término vigente"
                value={fmtFecha(fechaTerminoVigente())}
                strong
              />
              {dias > 0 && (
                <Badge
                  variant="outline"
                  className="w-fit border-accent/30 bg-accent/10 text-accent"
                >
                  +{dias} días por ampliaciones
                </Badge>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Percent className="size-4 text-primary" />
                Condiciones económicas
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <Row
                label="Anticipo"
                value={fmtPct(contrato.pctAnticipo)}
              />
              <Row
                label="Amortización de anticipo"
                value={fmtPct(contrato.pctAmortizacion)}
              />
              <Row
                label="Retención (fondo gtía.)"
                value={fmtPct(contrato.pctRetencion)}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Penalizaciones */}
      <Card className="border-destructive/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertTriangle className="size-4 text-destructive" />
            Penalizaciones por atraso
          </CardTitle>
          <CardDescription>
            Sanciones aplicables sobre el monto del contrato por incumplimiento
            de programa.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-xs font-medium text-muted-foreground">
              Penalización diaria
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums">
              {fmtPct(contrato.penalizacionDiaria)}
            </p>
            <p className="text-xs text-muted-foreground">
              por día natural de atraso
            </p>
          </div>
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-xs font-medium text-muted-foreground">
              Tope máximo
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums">
              {fmtPct(contrato.penalizacionTope)}
            </p>
            <p className="text-xs text-muted-foreground">del monto contratado</p>
          </div>
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-xs font-medium text-muted-foreground">
              Importe tope estimado
            </p>
            <p className="mt-1 text-lg font-bold tabular-nums">
              {formatMXN(
                (montoVigente() * contrato.penalizacionTope) / 100,
                false,
              )}
            </p>
            <p className="text-xs text-muted-foreground">
              sobre monto vigente
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Field({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: React.ReactNode
  icon: React.ElementType
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  )
}

function Row({
  label,
  value,
  strong,
}: {
  label: string
  value: string
  strong?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn('tabular-nums', strong && 'font-semibold')}>
        {value}
      </span>
    </div>
  )
}
