'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

type Step = 'credenciales' | '2fa'

export function LoginForm() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('credenciales')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ usuario?: string; password?: string }>(
    {},
  )
  const [credError, setCredError] = useState(false)

  // 2FA
  const [codigo, setCodigo] = useState<string[]>(['', '', '', '', '', ''])
  const [codeError, setCodeError] = useState(false)
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  function validarCredenciales() {
    const next: typeof errors = {}
    if (!usuario.trim()) next.usuario = 'Ingresa tu usuario o correo corporativo.'
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(usuario) && usuario.length < 4)
      next.usuario = 'Usuario o correo no válido.'
    if (!password) next.password = 'Ingresa tu contraseña.'
    else if (password.length < 6)
      next.password = 'La contraseña debe tener al menos 6 caracteres.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmitCredenciales(e: React.FormEvent) {
    e.preventDefault()
    setCredError(false)
    if (!validarCredenciales()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      // Demo: credenciales incorrectas si la contraseña es "error"
      if (password === 'error') {
        setCredError(true)
        return
      }
      setStep('2fa')
      toast.success('Credenciales verificadas', {
        description: 'Enviamos un código a tu app de autenticación.',
      })
    }, 900)
  }

  function onChangeCodigo(i: number, value: string) {
    const v = value.replace(/\D/g, '').slice(-1)
    const next = [...codigo]
    next[i] = v
    setCodigo(next)
    setCodeError(false)
    if (v && i < 5) inputsRef.current[i + 1]?.focus()
  }

  function onKeyDownCodigo(i: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !codigo[i] && i > 0)
      inputsRef.current[i - 1]?.focus()
  }

  function onSubmit2FA(e: React.FormEvent) {
    e.preventDefault()
    const code = codigo.join('')
    if (code.length < 6) {
      setCodeError(true)
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      // Demo: código válido = 123456
      if (code !== '123456') {
        setCodeError(true)
        setCodigo(['', '', '', '', '', ''])
        inputsRef.current[0]?.focus()
        return
      }
      toast.success('Acceso autorizado', {
        description: 'Bienvenido a la Plataforma DEMASBE.',
      })
      router.push('/')
    }, 900)
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex size-16 items-center justify-center overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-border">
          <Image
            src="/images/demasbe-logo.png"
            alt="Logotipo DEMASBE"
            width={64}
            height={64}
            className="size-full object-contain"
            priority
          />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Plataforma DEMASBE</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gestión Integral de Obra · Ingeniería y Construcción
        </p>
      </div>

      <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
        {step === 'credenciales' ? (
          <form onSubmit={onSubmitCredenciales} noValidate className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">Iniciar sesión</h2>
              <p className="text-sm text-muted-foreground">
                Acceso exclusivo para personal interno.
              </p>
            </div>

            {credError && (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>Credenciales incorrectas</AlertTitle>
                <AlertDescription>
                  Verifica tu usuario y contraseña e inténtalo de nuevo.
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="usuario">Usuario o correo corporativo</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="usuario"
                  type="text"
                  autoComplete="username"
                  placeholder="nombre@demasbe.com.mx"
                  className="pl-9"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  aria-invalid={!!errors.usuario}
                  aria-describedby="usuario-error"
                />
              </div>
              {errors.usuario && (
                <p id="usuario-error" className="text-xs text-destructive">
                  {errors.usuario}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Contraseña</Label>
                <button
                  type="button"
                  className="text-xs font-medium text-primary hover:underline"
                  onClick={() => toast.info('Función no disponible en demo.')}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="pl-9 pr-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={!!errors.password}
                  aria-describedby="password-error"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPwd ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPwd ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="text-xs text-destructive">
                  {errors.password}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Verificando…
                </>
              ) : (
                <>
                  Continuar <ArrowRight className="size-4" />
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Demo: usa cualquier usuario. Contraseña{' '}
              <span className="font-mono">error</span> simula fallo.
            </p>
          </form>
        ) : (
          <form onSubmit={onSubmit2FA} noValidate className="space-y-5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="-ml-2 h-8 text-muted-foreground"
              onClick={() => {
                setStep('credenciales')
                setCodigo(['', '', '', '', '', ''])
                setCodeError(false)
              }}
            >
              <ArrowLeft className="size-4" /> Volver
            </Button>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <ShieldCheck className="size-6" />
              </div>
              <h2 className="text-lg font-semibold">Verificación en dos pasos</h2>
              <p className="text-sm text-muted-foreground">
                Ingresa el código de 6 dígitos de tu app de autenticación.
              </p>
            </div>

            {codeError && (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertDescription>
                  Código incorrecto o incompleto. Inténtalo de nuevo.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex justify-center gap-2">
              {codigo.map((d, i) => (
                <Input
                  key={i}
                  ref={(el) => {
                    inputsRef.current[i] = el
                  }}
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  onChange={(e) => onChangeCodigo(i, e.target.value)}
                  onKeyDown={(e) => onKeyDownCodigo(i, e)}
                  className="size-12 text-center text-lg font-semibold"
                  aria-label={`Dígito ${i + 1}`}
                  aria-invalid={codeError}
                />
              ))}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Validando…
                </>
              ) : (
                'Verificar y entrar'
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              ¿No recibiste el código?{' '}
              <button
                type="button"
                className="font-medium text-primary hover:underline"
                onClick={() =>
                  toast.info('Código reenviado a tu app de autenticación.')
                }
              >
                Reenviar
              </button>
              {' · '}Demo: <span className="font-mono">123456</span>
            </p>
          </form>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} DEMASBE Ingeniería y Construcción ·
        Villahermosa, Tabasco
      </p>
    </div>
  )
}
