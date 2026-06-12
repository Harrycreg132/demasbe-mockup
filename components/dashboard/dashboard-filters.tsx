'use client'

import { Building2, CalendarRange, MapPin, SlidersHorizontal } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { empresas, regiones, periodos, obras } from '@/lib/mock-data'

type FiltersProps = {
  empresa: string
  setEmpresa: (v: string) => void
  obra: string
  setObra: (v: string) => void
  region: string
  setRegion: (v: string) => void
  periodo: string
  setPeriodo: (v: string) => void
}

export function DashboardFilters({
  empresa,
  setEmpresa,
  obra,
  setObra,
  region,
  setRegion,
  periodo,
  setPeriodo,
}: FiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-card p-2.5">
      <span className="flex items-center gap-1.5 px-1 text-xs font-medium text-muted-foreground">
        <SlidersHorizontal className="size-3.5" /> Filtros
      </span>

      <Select value={empresa} onValueChange={setEmpresa}>
        <SelectTrigger className="h-8 w-auto gap-1.5 text-xs" aria-label="Empresa">
          <Building2 className="size-3.5 text-muted-foreground" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {empresas.map((e) => (
            <SelectItem key={e.id} value={e.id} className="text-xs">
              {e.nombre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={obra} onValueChange={setObra}>
        <SelectTrigger className="h-8 w-auto gap-1.5 text-xs" aria-label="Obra">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todas" className="text-xs">
            Todas las obras
          </SelectItem>
          {obras.map((o) => (
            <SelectItem key={o.id} value={o.id} className="text-xs">
              {o.nombre.length > 36 ? o.nombre.slice(0, 36) + '…' : o.nombre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={region} onValueChange={setRegion}>
        <SelectTrigger className="h-8 w-auto gap-1.5 text-xs" aria-label="Región">
          <MapPin className="size-3.5 text-muted-foreground" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {regiones.map((r) => (
            <SelectItem key={r} value={r} className="text-xs">
              {r}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={periodo} onValueChange={setPeriodo}>
        <SelectTrigger className="h-8 w-auto gap-1.5 text-xs" aria-label="Periodo">
          <CalendarRange className="size-3.5 text-muted-foreground" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {periodos.map((p) => (
            <SelectItem key={p} value={p} className="text-xs">
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
