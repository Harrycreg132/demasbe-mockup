'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageHeader } from '@/components/page-header'
import {
  empresas,
  clientes,
  tiposObra,
  estatusObra,
  rolesEquipo,
  type Obra,
} from '@/lib/proyectos-data'
import { cn } from '@/lib/utils'

type FormState = {
  clave: string
  nombre: string
  cliente: string
  tipo: string
  ubicacion: string
  descripcion: string
  empresaId: string
  inicio: string
  fin: string
  residente: string
  estatus: string
  origen: string
  presupuesto: string
  estimado: string
  facturado: string
}

type Errores = Partial<Record<keyof FormState, string>>

function toISO(fecha?: string) {
  // dd/mm/aaaa -> aaaa-mm-dd para input date
  if (!fecha) return ''
  const [d, m, y] = fecha.split('/')
  if (!d || !m || !y) return ''
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
}

export function ObraForm({ obra }: { obra?: Obra }) {
  const router = useRouter()
  const editar = Boolean(obra)

  const [form, setForm] = useState<FormState>({
    clave: obra?.clave ?? '',
    nombre: obra?.nombre ?? '',
    cliente: obra?.cliente ?? '',
    tipo: obra?.tipo ?? '',
    ubicacion: obra?.ubicacion ?? '',
    descripcion: obra?.descripcion ?? '',
    empresaId: obra?.empresaId ?? empresas[0].id,
    inicio: toISO(obra?.inicio),
    fin: toISO(obra?.fin),
    residente: obra?.residente ?? '',
    estatus: obra?.estatus ?? 'Por iniciar',
    origen: obra?.origen ?? 'Desde cero',
    presupuesto: obra?.presupuesto?.toString() ?? '',
    estimado: obra?.estimado?.toString() ?? '',
    facturado: obra?.facturado?.toString() ?? '',
  })
  const [errores, setErrores] = useState<Errores>({})
  const [guardando, setGuardando] = useState(false)

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    setErrores((e) => ({ ...e, [key]: undefined }))
  }

  function validar(): boolean {
    const e: Errores = {}
    if (!form.clave.trim()) e.clave = 'La clave de obra es obligatoria.'
    if (!form.nombre.trim()) e.nombre = 'El nombre de la obra es obligatorio.'
    if (!form.cliente.trim()) e.cliente = 'Selecciona el cliente.'
    if (!form.tipo) e.tipo = 'Selecciona el tipo de obra.'
    if (!form.ubicacion.trim()) e.ubicacion = 'La ubicación es obligatoria.'
    if (!form.residente.trim()) e.residente = 'Asigna un residente responsable.'
    if (!form.inicio) e.inicio = 'Indica la fecha de inicio.'
    if (!form.fin) e.fin = 'Indica la fecha de fin.'
    if (form.inicio && form.fin && form.inicio > form.fin) {
      e.fin = 'La fecha de fin debe ser posterior o igual a la de inicio.'
    }
    setErrores(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!validar()) {
      toast.error('Revisa los campos marcados', {
        description: 'Hay datos obligatorios o fechas inválidas por corregir.',
      })
      return
    }
    setGuardando(true)
    setTimeout(() => {
      setGuardando(false)
      toast.success(editar ? 'Obra actualizada' : 'Obra creada', {
        description: `${form.clave} · ${form.nombre} se guardó correctamente.`,
        action: {
          label: 'Ver obras',
          onClick: () => router.push('/proyectos'),
        },
      })
      router.push('/proyectos')
    }, 900)
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Obra', href: '/proyectos' },
          { label: 'Proyectos', href: '/proyectos' },
          { label: editar ? 'Editar obra' : 'Nueva obra' },
        ]}
        title={editar ? `Editar: ${obra?.nombre}` : 'Nueva obra'}
        description={
          editar
            ? 'Actualiza los datos generales de la obra.'
            : 'Registra una obra desde cero o conviértela desde una licitación ganada.'
        }
        action={
          <Button variant="outline" size="sm" render={<Link href="/proyectos" />}>
            <ArrowLeft className="size-4" /> Cancelar
          </Button>
        }
      />

      <div className="flex-1 p-4 sm:p-6">
        <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-3xl">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Datos generales</CardTitle>
              <CardDescription>
                Los campos marcados con asterisco son obligatorios.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <Campo label="Clave de obra" htmlFor="clave" error={errores.clave} required>
                <Input
                  id="clave"
                  value={form.clave}
                  onChange={(e) => set('clave', e.target.value)}
                  placeholder="DB-2025-008"
                  aria-invalid={!!errores.clave}
                />
              </Campo>

              <Campo label="Tipo de obra" htmlFor="tipo" error={errores.tipo} required>
                <Select value={form.tipo} onValueChange={(v) => set('tipo', v)}>
                  <SelectTrigger id="tipo" aria-invalid={!!errores.tipo}>
                    <SelectValue placeholder="Selecciona un tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {tiposObra.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>

              <div className="sm:col-span-2">
                <Campo label="Nombre de la obra" htmlFor="nombre" error={errores.nombre} required>
                  <Input
                    id="nombre"
                    value={form.nombre}
                    onChange={(e) => set('nombre', e.target.value)}
                    placeholder="Rehabilitación de ducto 36”…"
                    aria-invalid={!!errores.nombre}
                  />
                </Campo>
              </div>

              <Campo label="Cliente" htmlFor="cliente" error={errores.cliente} required>
                <Select value={form.cliente} onValueChange={(v) => set('cliente', v)}>
                  <SelectTrigger id="cliente" aria-invalid={!!errores.cliente}>
                    <SelectValue placeholder="Selecciona un cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clientes.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>

              <Campo label="Empresa propietaria" htmlFor="empresa" error={errores.empresaId} required>
                <Select value={form.empresaId} onValueChange={(v) => set('empresaId', v)}>
                  <SelectTrigger id="empresa">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {empresas.map((e) => (
                      <SelectItem key={e.id} value={e.id}>
                        {e.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>

              <div className="sm:col-span-2">
                <Campo label="Ubicación" htmlFor="ubicacion" error={errores.ubicacion} required>
                  <Input
                    id="ubicacion"
                    value={form.ubicacion}
                    onChange={(e) => set('ubicacion', e.target.value)}
                    placeholder="Reforma, Chiapas"
                    aria-invalid={!!errores.ubicacion}
                  />
                </Campo>
              </div>

              <Campo label="Fecha de inicio" htmlFor="inicio" error={errores.inicio} required>
                <Input
                  id="inicio"
                  type="date"
                  value={form.inicio}
                  onChange={(e) => set('inicio', e.target.value)}
                  aria-invalid={!!errores.inicio}
                />
              </Campo>

              <Campo label="Fecha de fin" htmlFor="fin" error={errores.fin} required>
                <Input
                  id="fin"
                  type="date"
                  value={form.fin}
                  onChange={(e) => set('fin', e.target.value)}
                  aria-invalid={!!errores.fin}
                />
              </Campo>

              <Campo label="Residente responsable" htmlFor="residente" error={errores.residente} required>
                <Input
                  id="residente"
                  value={form.residente}
                  onChange={(e) => set('residente', e.target.value)}
                  placeholder="Ing. Nombre Apellido"
                  aria-invalid={!!errores.residente}
                  list="roles-list"
                />
                <datalist id="roles-list">
                  {rolesEquipo.map((r) => (
                    <option key={r} value={r} />
                  ))}
                </datalist>
              </Campo>

              <Campo label="Moneda" htmlFor="moneda">
                <Input id="moneda" value="MXN — Peso mexicano" disabled />
              </Campo>

              <Campo label="Presupuesto (MXN)" htmlFor="presupuesto">
                <Input
                  id="presupuesto"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.presupuesto}
                  onChange={(e) => set('presupuesto', e.target.value)}
                  placeholder="0.00"
                  aria-label="Presupuesto de la obra en pesos mexicanos"
                />
              </Campo>

              <Campo label="Estimado (MXN)" htmlFor="estimado">
                <Input
                  id="estimado"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.estimado}
                  onChange={(e) => set('estimado', e.target.value)}
                  placeholder="0.00"
                  aria-label="Monto estimado de la obra en pesos mexicanos"
                />
              </Campo>

              <Campo label="Facturado (MXN)" htmlFor="facturado">
                <Input
                  id="facturado"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.facturado}
                  onChange={(e) => set('facturado', e.target.value)}
                  placeholder="0.00"
                  aria-label="Monto facturado de la obra en pesos mexicanos"
                />
              </Campo>

              <Campo label="Estatus" htmlFor="estatus">
                <Select value={form.estatus} onValueChange={(v) => set('estatus', v)}>
                  <SelectTrigger id="estatus">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {estatusObra.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Campo>

              <Campo label="Origen de la obra" htmlFor="origen">
                <Select value={form.origen} onValueChange={(v) => set('origen', v)}>
                  <SelectTrigger id="origen">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Desde cero">Creada desde cero</SelectItem>
                    <SelectItem value="Licitación ganada">
                      Convertida desde licitación ganada
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Campo>

              <div className="sm:col-span-2">
                <Campo label="Descripción" htmlFor="descripcion">
                  <Textarea
                    id="descripcion"
                    value={form.descripcion}
                    onChange={(e) => set('descripcion', e.target.value)}
                    placeholder="Alcance general de la obra…"
                    rows={4}
                  />
                </Campo>
              </div>
            </CardContent>
          </Card>

          <div className="mt-4 flex items-center justify-end gap-2">
            <Button type="button" variant="outline" render={<Link href="/proyectos" />}>
              Cancelar
            </Button>
            <Button type="submit" disabled={guardando}>
              <Save className="size-4" />
              {guardando ? 'Guardando…' : editar ? 'Guardar cambios' : 'Crear obra'}
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}

function Campo({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>
      {children}
      {error && (
        <p className={cn('text-xs text-destructive')} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
