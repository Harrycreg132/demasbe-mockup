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
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import {
  usuarios,
  roles,
  rolDe,
  estadoUsuarioMeta,
  totalUsuariosActivos,
  totalCon2FA,
  porcentaje2FA,
  fmtFechaHora,
  type Usuario,
} from '@/lib/admin-data'
import { Users2, ShieldCheck, ShieldOff, KeyRound } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function UsuariosRoles() {
  const sin2FA = usuarios.length - totalCon2FA()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ResumenCard icon={Users2} label="Usuarios activos" valor={`${totalUsuariosActivos()}`} sub={`${usuarios.length} en total`} t="success" />
        <ResumenCard icon={KeyRound} label="Roles definidos" valor={`${roles.length}`} sub="con permisos RBAC" t="accent" />
        <ResumenCard icon={ShieldCheck} label="Con 2FA activo" valor={`${totalCon2FA()}`} sub={`${porcentaje2FA().toFixed(0)}% de la base`} t="success" />
        <ResumenCard icon={ShieldOff} label="Sin 2FA" valor={`${sin2FA}`} sub="requieren refuerzo" t="warning" />
      </div>

      <Card className="gap-0 py-0">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">Cobertura de doble factor (2FA)</p>
              <p className="text-xs text-muted-foreground">
                {totalCon2FA()} de {usuarios.length} cuentas protegidas con autenticación de dos factores
              </p>
            </div>
            <span className="text-2xl font-bold tabular-nums">{porcentaje2FA().toFixed(0)}%</span>
          </div>
          <Progress value={porcentaje2FA()} className="mt-3 h-2" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {roles.map((r) => (
          <Card key={r.id} className="gap-2">
            <CardHeader className="gap-1">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm leading-tight">{r.nombre}</CardTitle>
                <Badge variant="outline" className={cn('shrink-0 text-[11px]', r.alcance === 'global' ? tono.accent : tono.warning)}>
                  {r.alcance === 'global' ? 'Global' : 'Por obra'}
                </Badge>
              </div>
              <CardDescription className="text-xs">{r.descripcion}</CardDescription>
            </CardHeader>
            <CardContent>
              <span className="text-xs text-muted-foreground">
                {r.usuarios} usuario{r.usuarios !== 1 ? 's' : ''} asignado{r.usuarios !== 1 ? 's' : ''}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="gap-1">
          <CardTitle className="text-base">Directorio de usuarios</CardTitle>
          <CardDescription>Cuentas, rol asignado, alcance por obra y estado de seguridad</CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Alcance (obras)</TableHead>
                  <TableHead>2FA</TableHead>
                  <TableHead>Último acceso</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usuarios.map((u) => (
                  <UsuarioRow key={u.id} usuario={u} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function UsuarioRow({ usuario: u }: { usuario: Usuario }) {
  const rol = rolDe(u.rolId)
  const m = estadoUsuarioMeta[u.estado]
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">
            {u.iniciales}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight">{u.nombre}</p>
            <p className="text-[11px] text-muted-foreground">{u.puesto} · {u.email}</p>
          </div>
        </div>
      </TableCell>
      <TableCell className="text-sm">{rol?.nombre}</TableCell>
      <TableCell className="text-xs text-muted-foreground">
        {u.obras.length === 0 ? 'Todas las obras' : u.obras.join(', ')}
      </TableCell>
      <TableCell>
        {u.twoFA ? (
          <Badge variant="outline" className={cn('gap-1 text-[11px]', tono.success)}>
            <ShieldCheck className="size-3" /> Activo
          </Badge>
        ) : (
          <Badge variant="outline" className={cn('gap-1 text-[11px]', tono.warning)}>
            <ShieldOff className="size-3" /> Inactivo
          </Badge>
        )}
      </TableCell>
      <TableCell className="text-xs text-muted-foreground tabular-nums">{fmtFechaHora(u.ultimoAcceso)}</TableCell>
      <TableCell>
        <Badge variant="outline" className={cn('text-[11px]', tono[m.tono])}>
          {m.label}
        </Badge>
      </TableCell>
    </TableRow>
  )
}

function ResumenCard({
  icon: Icon,
  label,
  valor,
  sub,
  t,
}: {
  icon: typeof Users2
  label: string
  valor: string
  sub: string
  t: string
}) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex items-center gap-3 p-4">
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', tono[t])}>
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="text-xl font-bold tabular-nums">{valor}</p>
          <p className="text-[11px] text-muted-foreground">{sub}</p>
        </div>
      </CardContent>
    </Card>
  )
}
