'use client'

import {
  Plus,
  Lock,
  ArrowUpRight,
  ArrowDownRight,
  CalendarPlus,
  FileSignature,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  convenios,
  contrato,
  montoVigente,
  diasAmpliados,
  type Convenio,
  type TipoConvenio,
  fmtFecha,
  formatMXN,
} from '@/lib/contratos-data'
import { cn } from '@/lib/utils'

const tipoStyles: Record<TipoConvenio, string> = {
  Aditiva: 'border-destructive/30 bg-destructive/10 text-destructive',
  Deductiva: 'border-success/30 bg-success/10 text-success',
  'Ampliación de plazo': 'border-accent/30 bg-accent/10 text-accent',
  Mixto: 'border-primary/30 bg-secondary text-primary',
}

export function Convenios() {
  const vigente = montoVigente()
  const dias = diasAmpliados()
  const totalAditivas = convenios
    .filter((c) => c.estatus === 'Autorizado')
    .reduce((s, c) => s + Math.max(c.montoDelta, 0), 0)
  const totalDeductivas = convenios
    .filter((c) => c.estatus === 'Autorizado')
    .reduce((s, c) => s + Math.min(c.montoDelta, 0), 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MiniCard label="Monto original" valor={formatMXN(contrato.montoOriginal, false)} />
        <MiniCard
          label="Aditivas autorizadas"
          valor={`+${formatMXN(totalAditivas, false)}`}
          tono="destructive"
        />
        <MiniCard
          label="Deductivas autorizadas"
          valor={formatMXN(totalDeductivas, false)}
          tono="success"
        />
        <MiniCard
          label="Monto vigente"
          valor={formatMXN(vigente, false)}
          nota={dias > 0 ? `+${dias} días de plazo` : undefined}
          tono="accent"
        />
      </div>

      <Card>
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-1">
              <CardTitle className="flex items-center gap-2 text-base">
                Convenios modificatorios
              </CardTitle>
              <CardDescription className="flex items-center gap-1.5">
                <Lock className="size-3.5" />
                Histórico inmodificable · {convenios.length} registros
              </CardDescription>
            </div>
            <NuevoConvenioDialog />
          </div>
        </CardHeader>
        <CardContent>
          <ol className="relative flex flex-col gap-0">
            {convenios.map((c, i) => (
              <ConvenioItem key={c.id} convenio={c} ultimo={i === convenios.length - 1} />
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  )
}

function ConvenioItem({
  convenio: c,
  ultimo,
}: {
  convenio: Convenio
  ultimo: boolean
}) {
  const esAditiva = c.montoDelta > 0
  const esDeductiva = c.montoDelta < 0

  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {/* línea de tiempo */}
      <div className="flex flex-col items-center">
        <span
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-full border bg-card',
            c.estatus === 'Autorizado'
              ? 'border-primary/30 text-primary'
              : 'border-accent/40 text-accent',
          )}
        >
          {c.diasDelta > 0 && c.montoDelta === 0 ? (
            <CalendarPlus className="size-4" />
          ) : (
            <FileSignature className="size-4" />
          )}
        </span>
        {!ultimo && <span className="mt-1 w-px flex-1 bg-border" />}
      </div>

      {/* contenido */}
      <div className="flex flex-1 flex-col gap-2 rounded-lg border bg-muted/20 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-semibold">{c.folio}</span>
          <Badge variant="outline" className={cn('font-normal', tipoStyles[c.tipo])}>
            {c.tipo}
          </Badge>
          {c.estatus === 'En revisión' ? (
            <Badge variant="secondary" className="font-normal text-accent">
              En revisión
            </Badge>
          ) : (
            <Badge variant="secondary" className="font-normal text-success">
              Autorizado
            </Badge>
          )}
          <span className="ml-auto text-xs text-muted-foreground">
            {fmtFecha(c.fecha)}
          </span>
        </div>

        <p className="text-sm leading-snug text-pretty">{c.descripcion}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1 text-sm">
          {c.montoDelta !== 0 && (
            <span
              className={cn(
                'inline-flex items-center gap-1 font-medium tabular-nums',
                esAditiva ? 'text-destructive' : 'text-success',
              )}
            >
              {esAditiva ? (
                <ArrowUpRight className="size-3.5" />
              ) : (
                <ArrowDownRight className="size-3.5" />
              )}
              {esAditiva ? '+' : '−'}
              {formatMXN(Math.abs(c.montoDelta), false)}
            </span>
          )}
          {c.diasDelta > 0 && (
            <span className="inline-flex items-center gap-1 text-accent tabular-nums">
              <CalendarPlus className="size-3.5" />+{c.diasDelta} días
            </span>
          )}
          <span className="text-xs text-muted-foreground">
            Autorizó: {c.autorizadoPor}
          </span>
        </div>
      </div>
    </li>
  )
}

function MiniCard({
  label,
  valor,
  nota,
  tono = 'primary',
}: {
  label: string
  valor: string
  nota?: string
  tono?: 'primary' | 'accent' | 'success' | 'destructive'
}) {
  const tones = {
    primary: 'text-foreground',
    accent: 'text-accent',
    success: 'text-success',
    destructive: 'text-destructive',
  }
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-1 p-4">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <p className={cn('text-xl font-bold tracking-tight tabular-nums', tones[tono])}>
          {valor}
        </p>
        {nota && <p className="text-xs text-muted-foreground">{nota}</p>}
      </CardContent>
    </Card>
  )
}

function NuevoConvenioDialog() {
  const [open, setOpen] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setOpen(false)
    toast.success('Convenio registrado', {
      description:
        'El convenio se agregó al histórico. Los registros existentes no se modifican.',
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm">
            <Plus className="size-4" /> Nuevo convenio
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Registrar convenio modificatorio</DialogTitle>
            <DialogDescription>
              Se agrega como nuevo registro al histórico inmodificable.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="folio">Folio</Label>
                <Input id="folio" placeholder="CM-05" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tipo">Tipo</Label>
                <Select>
                  <SelectTrigger id="tipo">
                    <SelectValue placeholder="Tipo de convenio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Aditiva">Aditiva</SelectItem>
                    <SelectItem value="Deductiva">Deductiva</SelectItem>
                    <SelectItem value="Ampliación de plazo">
                      Ampliación de plazo
                    </SelectItem>
                    <SelectItem value="Mixto">Mixto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="desc">Descripción</Label>
              <Input id="desc" placeholder="Motivo del convenio" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="monto">Monto (±)</Label>
                <Input
                  id="monto"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dias">Días de ampliación</Label>
                <Input id="dias" type="number" min={0} placeholder="0" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              }
            />
            <Button type="submit">Registrar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
