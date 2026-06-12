'use client'

import { useEffect, useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import {
  pasosFlujo,
  progresoFlujo,
  calcularCaratula,
  cfdiMeta,
  puedeFacturar,
  formatMXN,
  fmtFecha,
  type Estimacion,
  type EstadoCFDI,
} from '@/lib/estimaciones-data'
import {
  Check,
  Clock,
  Circle,
  HardHat,
  UploadCloud,
  ReceiptText,
  FileCheck2,
  AlertTriangle,
  Loader2,
  RefreshCw,
  Lock,
  FileText,
} from 'lucide-react'

const pasoIcono = {
  residente: HardHat,
  cliente: UploadCloud,
  facturacion: ReceiptText,
} as const

export function FlujoAutorizacion({ estimacion }: { estimacion: Estimacion }) {
  const progreso = progresoFlujo(estimacion.estado)
  const calc = calcularCaratula(estimacion)
  const fases = [progreso.residente, progreso.cliente, progreso.facturacion]

  // Estado local del CFDI para simular el timbrado / pendiente de timbrado
  const [cfdiEstado, setCfdiEstado] = useState<EstadoCFDI>(estimacion.cfdi.estado)
  const [errorPac, setErrorPac] = useState<string | undefined>(
    estimacion.cfdi.errorPac,
  )
  const [timbrando, setTimbrando] = useState(false)

  // Reinicia el estado al cambiar de estimación seleccionada
  useEffect(() => {
    setCfdiEstado(estimacion.cfdi.estado)
    setErrorPac(estimacion.cfdi.errorPac)
    setTimbrando(false)
  }, [estimacion.id, estimacion.cfdi.estado, estimacion.cfdi.errorPac])

  const habilitado = puedeFacturar(estimacion)

  function generarCFDI() {
    setTimbrando(true)
    setErrorPac(undefined)
    // Simula respuesta del PAC: ~50% falla para mostrar "pendiente de timbrado"
    setTimeout(() => {
      const falla = Math.random() < 0.5
      if (falla) {
        setCfdiEstado('pendiente_timbrado')
        setErrorPac(
          'El PAC (Finkok) no respondió en el tiempo esperado (HTTP 504). El CFDI quedó en cola para reintento automático.',
        )
        toast.warning('Pendiente de timbrado', {
          description: 'El PAC no respondió. Se reintentará automáticamente.',
        })
      } else {
        setCfdiEstado('timbrado')
        toast.success('CFDI timbrado', {
          description: `Folio fiscal generado para ${estimacion.folio}.`,
        })
      }
      setTimbrando(false)
    }, 1600)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Flujo visual */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Flujo de autorización</CardTitle>
          <CardDescription>
            Residente → Evidencia de autorización del cliente → Facturación.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="flex flex-col gap-0 sm:flex-row sm:items-start">
            {pasosFlujo.map((paso, i) => {
              const fase = fases[i]
              const Icon = pasoIcono[paso.key]
              return (
                <li
                  key={paso.key}
                  className="flex flex-1 gap-3 sm:flex-col sm:items-center sm:text-center"
                >
                  <div className="flex flex-col items-center sm:w-full sm:flex-row">
                    {/* conector izquierdo (desktop) */}
                    <span
                      className={cn(
                        'hidden h-0.5 flex-1 sm:block',
                        i === 0
                          ? 'opacity-0'
                          : fase === 'pendiente'
                            ? 'bg-border'
                            : 'bg-primary',
                      )}
                    />
                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-full border-2',
                        fase === 'completado' &&
                          'border-success bg-success text-success-foreground',
                        fase === 'activo' &&
                          'border-accent bg-accent/10 text-accent',
                        fase === 'pendiente' &&
                          'border-border bg-muted text-muted-foreground',
                      )}
                    >
                      {fase === 'completado' ? (
                        <Check className="size-5" />
                      ) : (
                        <Icon className="size-5" />
                      )}
                    </span>
                    {/* conector derecho (desktop) */}
                    <span
                      className={cn(
                        'hidden h-0.5 flex-1 sm:block',
                        i === pasosFlujo.length - 1
                          ? 'opacity-0'
                          : fase === 'completado'
                            ? 'bg-primary'
                            : 'bg-border',
                      )}
                    />
                    {/* conector vertical (mobile) */}
                    {i < pasosFlujo.length - 1 && (
                      <span
                        className={cn(
                          'my-1 h-8 w-0.5 sm:hidden',
                          fase === 'completado' ? 'bg-primary' : 'bg-border',
                        )}
                      />
                    )}
                  </div>
                  <div className="pb-4 sm:mt-2 sm:pb-0">
                    <div className="flex items-center gap-2 sm:justify-center">
                      <p className="text-sm font-semibold">{paso.label}</p>
                      <FaseBadge fase={fase} />
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {paso.descripcion}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Detalle de autorizaciones */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Registro de autorizaciones</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            {/* Residente */}
            <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
              <HardHat className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="font-medium">Autorización del residente</p>
                {estimacion.autorizacionResidente ? (
                  <p className="text-xs text-muted-foreground">
                    {estimacion.autorizacionResidente.por} ·{' '}
                    {fmtFecha(estimacion.autorizacionResidente.fecha)}
                  </p>
                ) : (
                  <p className="text-xs text-warning-foreground">
                    En revisión técnica del residente.
                  </p>
                )}
              </div>
              {estimacion.autorizacionResidente ? (
                <Check className="size-4 text-success" />
              ) : (
                <Clock className="size-4 text-accent" />
              )}
            </div>

            {/* Evidencia del cliente */}
            <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
              <UploadCloud className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="font-medium">Evidencia de autorización del cliente</p>
                {estimacion.evidenciaCliente ? (
                  <div className="mt-1 flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="gap-1 border-success/20 bg-success/10 text-success"
                    >
                      <FileText className="size-3" />
                      {estimacion.evidenciaCliente.tipo}
                    </Badge>
                    <span className="truncate text-xs text-muted-foreground">
                      {estimacion.evidenciaCliente.archivo}
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Pendiente de carga interna del soporte del cliente.
                  </p>
                )}
              </div>
              {estimacion.evidenciaCliente ? (
                <Check className="size-4 text-success" />
              ) : (
                <Circle className="size-4 text-muted-foreground/50" />
              )}
            </div>

            {!estimacion.evidenciaCliente && estimacion.autorizacionResidente && (
              <Button variant="outline" size="sm" className="w-full">
                <UploadCloud className="size-4" /> Cargar evidencia del cliente
              </Button>
            )}
          </CardContent>
        </Card>

        {/* CFDI / Facturación */}
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Facturación · CFDI</CardTitle>
              <CardDescription>Total: {formatMXN(calc.total, false)}</CardDescription>
            </div>
            <CfdiEstadoBadge estado={cfdiEstado} />
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {!habilitado && (
              <Alert>
                <Lock className="size-4" />
                <AlertTitle>Facturación bloqueada</AlertTitle>
                <AlertDescription>
                  El botón "Generar CFDI" se habilita únicamente tras la
                  autorización del cliente.
                </AlertDescription>
              </Alert>
            )}

            {cfdiEstado === 'pendiente_timbrado' && (
              <Alert className="border-warning/30 bg-warning/10 text-warning-foreground">
                <AlertTriangle className="size-4" />
                <AlertTitle>Pendiente de timbrado</AlertTitle>
                <AlertDescription className="text-warning-foreground/90">
                  {errorPac ??
                    'El PAC no completó el timbrado. El CFDI quedó en cola para reintento.'}
                </AlertDescription>
              </Alert>
            )}

            {cfdiEstado === 'timbrado' && (
              <div className="rounded-lg border border-success/20 bg-success/10 p-3 text-sm">
                <div className="flex items-center gap-2 text-success">
                  <FileCheck2 className="size-4" />
                  <span className="font-medium">CFDI timbrado correctamente</span>
                </div>
                <Separator className="my-2 bg-success/20" />
                <dl className="grid grid-cols-1 gap-1.5 text-xs">
                  <Detalle
                    label="UUID"
                    valor={
                      estimacion.cfdi.uuid ??
                      'F1A2-' + estimacion.folio.replace(/\D/g, '')
                    }
                  />
                  <Detalle
                    label="PAC"
                    valor={estimacion.cfdi.pac ?? 'Finkok PAC'}
                  />
                  {estimacion.cfdi.fechaTimbrado && (
                    <Detalle
                      label="Fecha de timbrado"
                      valor={fmtFecha(estimacion.cfdi.fechaTimbrado)}
                    />
                  )}
                </dl>
              </div>
            )}

            <div className="flex flex-col gap-2">
              {cfdiEstado === 'pendiente_timbrado' ? (
                <Button onClick={generarCFDI} disabled={timbrando}>
                  {timbrando ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Reintentando…
                    </>
                  ) : (
                    <>
                      <RefreshCw className="size-4" /> Reintentar timbrado
                    </>
                  )}
                </Button>
              ) : cfdiEstado === 'timbrado' ? (
                <Button variant="outline" disabled>
                  <FileCheck2 className="size-4" /> Comprobante emitido
                </Button>
              ) : (
                <Button
                  onClick={generarCFDI}
                  disabled={!habilitado || timbrando}
                >
                  {timbrando ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Timbrando…
                    </>
                  ) : (
                    <>
                      <ReceiptText className="size-4" /> Generar CFDI
                    </>
                  )}
                </Button>
              )}
              {!habilitado && (
                <p className="text-center text-xs text-muted-foreground">
                  Disponible tras autorización del cliente.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function FaseBadge({
  fase,
}: {
  fase: 'completado' | 'activo' | 'pendiente'
}) {
  const map = {
    completado: {
      label: 'Completado',
      cls: 'border-success/20 bg-success/10 text-success',
    },
    activo: { label: 'En curso', cls: 'border-accent/20 bg-accent/10 text-accent' },
    pendiente: {
      label: 'Pendiente',
      cls: 'border-border bg-muted text-muted-foreground',
    },
  }
  const m = map[fase]
  return (
    <Badge variant="outline" className={cn('text-[10px]', m.cls)}>
      {m.label}
    </Badge>
  )
}

function CfdiEstadoBadge({ estado }: { estado: EstadoCFDI }) {
  const meta = cfdiMeta[estado]
  const tono: Record<string, string> = {
    muted: 'border-border bg-muted text-muted-foreground',
    accent: 'border-accent/20 bg-accent/10 text-accent',
    success: 'border-success/20 bg-success/10 text-success',
    warning: 'border-warning/30 bg-warning/15 text-warning-foreground',
    destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  }
  return (
    <Badge variant="outline" className={tono[meta.tono]}>
      {meta.label}
    </Badge>
  )
}

function Detalle({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="truncate font-mono">{valor}</dd>
    </div>
  )
}
