'use client'

import { useState } from 'react'
import {
  ChevronsUpDown,
  CircleHelp,
  LogOut,
  Moon,
  Search,
  Shield,
  Sun,
  User,
  KeyRound,
  Check,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { empresas, obras } from '@/lib/mock-data'
import { useObraActiva } from '@/components/obra-activa-context'
import { NotificacionesPopover } from '@/components/notificaciones/notificaciones-popover'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Cambiar tema"
          />
        }
      >
        <Sun className="size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute size-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      </TooltipTrigger>
      <TooltipContent>Cambiar tema</TooltipContent>
    </Tooltip>
  )
}

export function Topbar() {
  const { empresaId, setEmpresaId, obraId, setObraId } = useObraActiva()
  const [empresa, setEmpresa] = useState(empresaId)
  const [obra, setObra] = useState(obraId)

  // Sincronizar con el contexto global
  const handleEmpresaChange = (id: string) => {
    setEmpresa(id)
    setEmpresaId(id)
    // Resetear la obra si no pertenece a la nueva empresa
    setObra(obras[0].id)
    setObraId(obras[0].id)
  }

  const handleObraChange = (id: string) => {
    setObra(id)
    setObraId(id)
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-card px-3 sm:px-4">
      <SidebarTrigger className="text-muted-foreground" />
      <Separator orientation="vertical" className="mr-1 hidden h-6 sm:block" />

      {/* Selector de empresa */}
      <Select value={empresa} onValueChange={handleEmpresaChange}>
        <SelectTrigger
          className="hidden h-9 w-[210px] border-border bg-background md:flex"
          aria-label="Seleccionar empresa"
        >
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

      {/* Selector de obra/proyecto */}
      <Select value={obra} onValueChange={handleObraChange}>
        <SelectTrigger
          className="hidden h-9 w-[230px] border-border bg-background lg:flex"
          aria-label="Seleccionar obra activa"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {obras.map((o) => (
            <SelectItem key={o.id} value={o.id}>
              {o.nombre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Buscador global */}
      <div className="relative ml-auto w-full max-w-xs sm:ml-2 sm:mr-auto">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar obras, contratos, CFDI…"
          className="h-9 bg-background pl-8.5"
          aria-label="Buscador global"
        />
      </div>

      <div className="flex items-center gap-0.5">
        <ThemeToggle />

        {/* Notificaciones */}
        <NotificacionesPopover />

        <Tooltip>
          <TooltipTrigger
            render={<Button variant="ghost" size="icon" aria-label="Ayuda" />}
          >
            <CircleHelp className="size-5" />
          </TooltipTrigger>
          <TooltipContent>Centro de ayuda</TooltipContent>
        </Tooltip>

        <Separator orientation="vertical" className="mx-1 h-6" />

        {/* Menú de usuario */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                className="h-9 gap-2 px-1.5"
                aria-label="Menú de usuario"
              />
            }
          >
            <Avatar className="size-7">
              <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                LG
              </AvatarFallback>
            </Avatar>
            <div className="hidden text-left leading-tight sm:block">
              <p className="text-xs font-medium">Leisdy Gone</p>
              <p className="text-[11px] text-muted-foreground">
                Director General
              </p>
            </div>
            <ChevronsUpDown className="hidden size-3.5 text-muted-foreground sm:block" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" /> Perfil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <KeyRound className="size-4" /> Cambiar contraseña
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Shield className="size-4" /> Autenticación 2FA
              <Check className="ml-auto size-4 text-success" />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              render={<a href="/login" />}
            >
              <LogOut className="size-4" /> Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
