'use client'

import { useState } from 'react'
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
  roles,
  modulosSistema,
  nivelPermisoMeta,
  type NivelPermiso,
} from '@/lib/admin-data'
import { ShieldCheck } from 'lucide-react'

const tono: Record<string, string> = {
  success: 'border-success/20 bg-success/10 text-success',
  accent: 'border-accent/20 bg-accent/10 text-accent',
  warning: 'border-warning/30 bg-warning/10 text-warning-foreground',
  muted: 'border-border bg-muted text-muted-foreground',
}

export function PermisosRbac() {
  const [rolId, setRolId] = useState(roles[1].id)
  const rol = roles.find((r) => r.id === rolId)!

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRolId(r.id)}
            className={cn(
              'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
              r.id === rolId
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:bg-muted',
            )}
          >
            {r.nombre}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader className="gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="size-4 text-primary" /> {rol.nombre}
              </CardTitle>
              <CardDescription>{rol.descripcion}</CardDescription>
            </div>
            <Badge variant="outline" className={cn('text-[11px]', rol.alcance === 'global' ? tono.accent : tono.warning)}>
              Alcance {rol.alcance === 'global' ? 'global' : 'por obra'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Módulo</TableHead>
                  <TableHead className="text-center">Nivel de acceso</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {modulosSistema.map((mod) => {
                  const nivel: NivelPermiso = rol.permisos[mod] ?? 'ninguno'
                  const meta = nivelPermisoMeta[nivel]
                  return (
                    <TableRow key={mod}>
                      <TableCell className="text-sm font-medium">{mod}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className={cn('text-[11px]', tono[meta.tono])}>
                          {meta.label}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card className="gap-0 py-0">
        <CardContent className="flex flex-wrap items-center gap-4 p-4">
          <span className="text-xs font-medium text-muted-foreground">Niveles de permiso:</span>
          {(Object.keys(nivelPermisoMeta) as NivelPermiso[]).map((k) => (
            <span key={k} className="flex items-center gap-1.5">
              <Badge variant="outline" className={cn('text-[11px]', tono[nivelPermisoMeta[k].tono])}>
                {nivelPermisoMeta[k].label}
              </Badge>
            </span>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
