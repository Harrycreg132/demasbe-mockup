import { formatMXN } from '@/lib/mock-data'

export { formatMXN }

// ─────────────────────────────────────────────────────────────
// Helpers de formato
// ─────────────────────────────────────────────────────────────
export function fmt2(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function fmtPU(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function fmtPct(value: number): string {
  return `${new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}%`
}

// ─────────────────────────────────────────────────────────────
// Insumos básicos
// ─────────────────────────────────────────────────────────────
export type TipoInsumo =
  | 'Material'
  | 'Mano de obra'
  | 'Maquinaria'
  | 'Herramienta'

export type Insumo = {
  id: string
  codigo: string
  descripcion: string
  unidad: string
  tipo: TipoInsumo
  costo: number // costo unitario (Material/Herramienta) o costo horario (Mano de obra/Maquinaria)
  // Para mano de obra: Factor de Salario Real
  fsr?: number
  // Para maquinaria: indica si tiene costo horario calculado
  costoHorario?: boolean
}

export const insumos: Insumo[] = [
  // Materiales
  {
    id: 'mat-001',
    codigo: 'MAT-ACER-01',
    descripcion: 'Tubería de acero al carbón API 5L X52, 36"',
    unidad: 'm',
    tipo: 'Material',
    costo: 4280.0,
  },
  {
    id: 'mat-002',
    codigo: 'MAT-ELEC-01',
    descripcion: 'Electrodo de soldadura E7018 ø3.2 mm',
    unidad: 'kg',
    tipo: 'Material',
    costo: 78.5,
  },
  {
    id: 'mat-003',
    codigo: 'MAT-CONC-01',
    descripcion: 'Concreto premezclado f\'c=250 kg/cm²',
    unidad: 'm³',
    tipo: 'Material',
    costo: 2650.0,
  },
  {
    id: 'mat-004',
    codigo: 'MAT-ACER-02',
    descripcion: 'Acero de refuerzo fy=4200 kg/cm²',
    unidad: 'kg',
    tipo: 'Material',
    costo: 26.8,
  },
  {
    id: 'mat-005',
    codigo: 'MAT-PINT-01',
    descripcion: 'Recubrimiento epóxico anticorrosivo',
    unidad: 'L',
    tipo: 'Material',
    costo: 420.0,
  },
  {
    id: 'mat-006',
    codigo: 'MAT-GRAV-01',
    descripcion: 'Material de relleno y compactación',
    unidad: 'm³',
    tipo: 'Material',
    costo: 310.0,
  },
  // Mano de obra (costo horario base + FSR)
  {
    id: 'mo-001',
    codigo: 'MO-SOLD-01',
    descripcion: 'Soldador de tubería 1ª clase',
    unidad: 'jor',
    tipo: 'Mano de obra',
    costo: 92.4,
    fsr: 1.62,
  },
  {
    id: 'mo-002',
    codigo: 'MO-AYUD-01',
    descripcion: 'Ayudante general',
    unidad: 'jor',
    tipo: 'Mano de obra',
    costo: 48.2,
    fsr: 1.58,
  },
  {
    id: 'mo-003',
    codigo: 'MO-OFAL-01',
    descripcion: 'Oficial albañil',
    unidad: 'jor',
    tipo: 'Mano de obra',
    costo: 62.5,
    fsr: 1.6,
  },
  {
    id: 'mo-004',
    codigo: 'MO-CABO-01',
    descripcion: 'Cabo de oficios',
    unidad: 'jor',
    tipo: 'Mano de obra',
    costo: 71.0,
    // Sin FSR cargado -> debe disparar advertencia
  },
  // Maquinaria
  {
    id: 'maq-001',
    codigo: 'MAQ-RETR-01',
    descripcion: 'Retroexcavadora CAT 320 (costo horario)',
    unidad: 'h',
    tipo: 'Maquinaria',
    costo: 985.0,
    costoHorario: true,
  },
  {
    id: 'maq-002',
    codigo: 'MAQ-PLAN-01',
    descripcion: 'Planta de soldadura 400 A',
    unidad: 'h',
    tipo: 'Maquinaria',
    costo: 142.0,
    costoHorario: true,
  },
  {
    id: 'maq-003',
    codigo: 'MAQ-GRUA-01',
    descripcion: 'Grúa hidráulica 50 ton',
    unidad: 'h',
    tipo: 'Maquinaria',
    costo: 1850.0,
    // costoHorario no calculado -> advertencia
    costoHorario: false,
  },
  {
    id: 'maq-004',
    codigo: 'MAQ-VIBR-01',
    descripcion: 'Vibrador de concreto a gasolina',
    unidad: 'h',
    tipo: 'Maquinaria',
    costo: 38.0,
    costoHorario: true,
  },
  // Herramienta
  {
    id: 'her-001',
    codigo: 'HER-MENO-01',
    descripcion: 'Herramienta menor (% de mano de obra)',
    unidad: '%',
    tipo: 'Herramienta',
    costo: 3.0, // porcentaje sobre mano de obra
  },
  {
    id: 'her-002',
    codigo: 'HER-EQSEG-01',
    descripcion: 'Equipo de seguridad y EPP por jornada',
    unidad: 'jor',
    tipo: 'Herramienta',
    costo: 54.0,
  },
]

export function getInsumo(id: string) {
  return insumos.find((i) => i.id === id)
}

// Costo efectivo de un insumo (aplica FSR a mano de obra)
export function costoEfectivo(insumo: Insumo): number {
  if (insumo.tipo === 'Mano de obra' && insumo.fsr) {
    return insumo.costo * insumo.fsr
  }
  return insumo.costo
}

// ─────────────────────────────────────────────────────────────
// Análisis de Precio Unitario (APU)
// ─────────────────────────────────────────────────────────────
export type PartidaAPU = {
  insumoId: string
  // cantidad / rendimiento por unidad del concepto
  cantidad: number
}

export type SobrecostosAPU = {
  indirectos: number // %
  financiamiento: number // %
  utilidad: number // %
  cargosAdicionales: number // %
}

export type ConceptoAPU = {
  partidas: PartidaAPU[]
  sobrecostos: SobrecostosAPU
}

// ─────────────────────────────────────────────────────────────
// Catálogo de conceptos (jerárquico)
// ─────────────────────────────────────────────────────────────
export type Concepto = {
  id: string
  clave: string
  nivel: number // 0 = partida, 1 = subpartida, 2 = concepto
  esTitulo: boolean
  descripcion: string
  unidad: string
  cantidad: number
  apu?: ConceptoAPU
}

export const conceptos: Concepto[] = [
  {
    id: 'c-1',
    clave: '1',
    nivel: 0,
    esTitulo: true,
    descripcion: 'Obra civil y terracerías',
    unidad: '',
    cantidad: 0,
  },
  {
    id: 'c-1-1',
    clave: '1.1',
    nivel: 1,
    esTitulo: false,
    descripcion: 'Excavación en zanja con retroexcavadora, material tipo II',
    unidad: 'm³',
    cantidad: 1840,
    apu: {
      partidas: [
        { insumoId: 'maq-001', cantidad: 0.045 },
        { insumoId: 'mo-002', cantidad: 0.06 },
        { insumoId: 'her-001', cantidad: 0 },
      ],
      sobrecostos: {
        indirectos: 18,
        financiamiento: 2.5,
        utilidad: 10,
        cargosAdicionales: 0.5,
      },
    },
  },
  {
    id: 'c-1-2',
    clave: '1.2',
    nivel: 1,
    esTitulo: false,
    descripcion: 'Relleno y compactación al 90% Proctor',
    unidad: 'm³',
    cantidad: 1520,
    apu: {
      partidas: [
        { insumoId: 'mat-006', cantidad: 1.25 },
        { insumoId: 'mo-002', cantidad: 0.08 },
        { insumoId: 'maq-004', cantidad: 0.04 },
        { insumoId: 'her-001', cantidad: 0 },
      ],
      sobrecostos: {
        indirectos: 18,
        financiamiento: 2.5,
        utilidad: 10,
        cargosAdicionales: 0.5,
      },
    },
  },
  {
    id: 'c-1-3',
    clave: '1.3',
    nivel: 1,
    esTitulo: false,
    descripcion: 'Concreto f\'c=250 kg/cm² en cimentación, incluye armado',
    unidad: 'm³',
    cantidad: 320,
    apu: {
      partidas: [
        { insumoId: 'mat-003', cantidad: 1.05 },
        { insumoId: 'mat-004', cantidad: 95 },
        { insumoId: 'mo-003', cantidad: 0.85 },
        { insumoId: 'mo-002', cantidad: 1.2 },
        { insumoId: 'maq-004', cantidad: 0.3 },
        { insumoId: 'her-001', cantidad: 0 },
        { insumoId: 'her-002', cantidad: 0.15 },
      ],
      sobrecostos: {
        indirectos: 18,
        financiamiento: 2.5,
        utilidad: 11,
        cargosAdicionales: 0.5,
      },
    },
  },
  {
    id: 'c-2',
    clave: '2',
    nivel: 0,
    esTitulo: true,
    descripcion: 'Mecánica e instalación de tubería',
    unidad: '',
    cantidad: 0,
  },
  {
    id: 'c-2-1',
    clave: '2.1',
    nivel: 1,
    esTitulo: false,
    descripcion: 'Suministro y tendido de tubería de acero 36" API 5L X52',
    unidad: 'm',
    cantidad: 1280,
    apu: {
      partidas: [
        { insumoId: 'mat-001', cantidad: 1.02 },
        { insumoId: 'mo-001', cantidad: 0.12 },
        { insumoId: 'mo-002', cantidad: 0.24 },
        { insumoId: 'maq-003', cantidad: 0.05 },
        { insumoId: 'her-001', cantidad: 0 },
        { insumoId: 'her-002', cantidad: 0.36 },
      ],
      sobrecostos: {
        indirectos: 20,
        financiamiento: 3,
        utilidad: 12,
        cargosAdicionales: 0.5,
      },
    },
  },
  {
    id: 'c-2-2',
    clave: '2.2',
    nivel: 1,
    esTitulo: false,
    descripcion: 'Soldadura circunferencial de junta a tope, tubería 36"',
    unidad: 'jta',
    cantidad: 142,
    apu: {
      partidas: [
        { insumoId: 'mat-002', cantidad: 4.8 },
        { insumoId: 'mo-001', cantidad: 1.8 },
        { insumoId: 'mo-002', cantidad: 1.8 },
        { insumoId: 'maq-002', cantidad: 6.5 },
        { insumoId: 'her-001', cantidad: 0 },
        { insumoId: 'her-002', cantidad: 0.5 },
      ],
      sobrecostos: {
        indirectos: 20,
        financiamiento: 3,
        utilidad: 12,
        cargosAdicionales: 0.5,
      },
    },
  },
  {
    id: 'c-2-3',
    clave: '2.3',
    nivel: 1,
    esTitulo: false,
    descripcion: 'Aplicación de recubrimiento anticorrosivo epóxico',
    unidad: 'm²',
    cantidad: 3650,
    apu: {
      partidas: [
        { insumoId: 'mat-005', cantidad: 0.28 },
        { insumoId: 'mo-002', cantidad: 0.06 },
        { insumoId: 'mo-004', cantidad: 0.03 },
        { insumoId: 'her-001', cantidad: 0 },
      ],
      sobrecostos: {
        indirectos: 20,
        financiamiento: 3,
        utilidad: 12,
        cargosAdicionales: 0.5,
      },
    },
  },
]

// ─────────────────────────────────────────────────────────────
// Cálculo del APU
// ─────────────────────────────────────────────────────────────
export type RenglonCalculo = {
  insumo: Insumo
  cantidad: number
  costoUnitario: number
  importe: number
  advertencia?: string
}

export type CategoriaCalculo = {
  tipo: TipoInsumo
  renglones: RenglonCalculo[]
  subtotal: number
}

export type APUCalculo = {
  categorias: CategoriaCalculo[]
  costoDirecto: number
  importeIndirectos: number
  importeFinanciamiento: number
  importeUtilidad: number
  importeCargos: number
  precioUnitario: number
  advertencias: string[]
}

const ORDEN_CATEGORIAS: TipoInsumo[] = [
  'Material',
  'Mano de obra',
  'Maquinaria',
  'Herramienta',
]

export function calcularAPU(apu: ConceptoAPU): APUCalculo {
  const advertencias: string[] = []

  // Subtotal de mano de obra (para herramienta menor como %)
  let subtotalMO = 0
  for (const p of apu.partidas) {
    const ins = getInsumo(p.insumoId)
    if (ins && ins.tipo === 'Mano de obra') {
      subtotalMO += costoEfectivo(ins) * p.cantidad
    }
  }

  const categorias: CategoriaCalculo[] = ORDEN_CATEGORIAS.map((tipo) => {
    const renglones: RenglonCalculo[] = []
    for (const p of apu.partidas) {
      const ins = getInsumo(p.insumoId)
      if (!ins || ins.tipo !== tipo) continue

      let costoUnitario = costoEfectivo(ins)
      let importe = costoUnitario * p.cantidad
      let advertencia: string | undefined

      // Herramienta menor expresada como % de mano de obra
      if (ins.tipo === 'Herramienta' && ins.unidad === '%') {
        costoUnitario = ins.costo
        importe = (subtotalMO * ins.costo) / 100
      }

      // Validaciones
      if (ins.tipo === 'Mano de obra' && !ins.fsr) {
        advertencia = 'Falta FSR (Factor de Salario Real)'
        advertencias.push(`${ins.descripcion}: falta FSR`)
      }
      if (ins.tipo === 'Maquinaria' && ins.costoHorario === false) {
        advertencia = 'Falta costo horario calculado'
        advertencias.push(`${ins.descripcion}: falta costo horario`)
      }

      renglones.push({
        insumo: ins,
        cantidad: p.cantidad,
        costoUnitario,
        importe,
        advertencia,
      })
    }
    const subtotal = renglones.reduce((a, r) => a + r.importe, 0)
    return { tipo, renglones, subtotal }
  }).filter((c) => c.renglones.length > 0)

  const costoDirecto = categorias.reduce((a, c) => a + c.subtotal, 0)
  const importeIndirectos = costoDirecto * (apu.sobrecostos.indirectos / 100)
  const subtotal1 = costoDirecto + importeIndirectos
  const importeFinanciamiento =
    subtotal1 * (apu.sobrecostos.financiamiento / 100)
  const subtotal2 = subtotal1 + importeFinanciamiento
  const importeUtilidad = subtotal2 * (apu.sobrecostos.utilidad / 100)
  const subtotal3 = subtotal2 + importeUtilidad
  const importeCargos = subtotal3 * (apu.sobrecostos.cargosAdicionales / 100)
  const precioUnitario = subtotal3 + importeCargos

  return {
    categorias,
    costoDirecto,
    importeIndirectos,
    importeFinanciamiento,
    importeUtilidad,
    importeCargos,
    precioUnitario,
    advertencias,
  }
}

// Precio unitario redondeado a 2 decimales
export function precioUnitario(concepto: Concepto): number {
  if (!concepto.apu) return 0
  return Math.round(calcularAPU(concepto.apu).precioUnitario * 100) / 100
}

export function importeConcepto(concepto: Concepto): number {
  if (concepto.esTitulo) return importeTitulo(concepto)
  return Math.round(precioUnitario(concepto) * concepto.cantidad * 100) / 100
}

// Importe de un título = suma de sus conceptos hijos
function importeTitulo(titulo: Concepto): number {
  return conceptos
    .filter((c) => !c.esTitulo && c.clave.startsWith(titulo.clave + '.'))
    .reduce((a, c) => a + importeConcepto(c), 0)
}

export function totalPresupuesto(): number {
  return conceptos
    .filter((c) => !c.esTitulo)
    .reduce((a, c) => a + importeConcepto(c), 0)
}

// ─────────────────────────────────────────────────────────────
// Matriz de explosión de insumos
// ─────────────────────────────────────────────────────────────
export type ExplosionRenglon = {
  insumo: Insumo
  cantidadTotal: number
  costoUnitario: number
  importe: number
}

export function explosionInsumos(): ExplosionRenglon[] {
  const acumulado = new Map<string, number>()

  for (const c of conceptos) {
    if (c.esTitulo || !c.apu) continue
    for (const p of c.apu.partidas) {
      const ins = getInsumo(p.insumoId)
      if (!ins || ins.unidad === '%') continue
      const total = (acumulado.get(ins.id) ?? 0) + p.cantidad * c.cantidad
      acumulado.set(ins.id, total)
    }
  }

  const renglones: ExplosionRenglon[] = []
  for (const [id, cantidadTotal] of acumulado) {
    const ins = getInsumo(id)!
    const costoUnitario = costoEfectivo(ins)
    renglones.push({
      insumo: ins,
      cantidadTotal,
      costoUnitario,
      importe: cantidadTotal * costoUnitario,
    })
  }

  return renglones.sort((a, b) => b.importe - a.importe)
}

// ─────────────────────────────────────────────────────────────
// Comparativo de versiones: base vs propuesta vs objetivo
// ─────────────────────────────────────────────────────────────
export type VersionConcepto = {
  clave: string
  descripcion: string
  base: number
  propuesta: number
  objetivo: number
}

export const comparativoVersiones: VersionConcepto[] = [
  {
    clave: '1.1',
    descripcion: 'Excavación en zanja',
    base: 312_400,
    propuesta: 298_700,
    objetivo: 285_000,
  },
  {
    clave: '1.2',
    descripcion: 'Relleno y compactación',
    base: 268_900,
    propuesta: 274_300,
    objetivo: 255_000,
  },
  {
    clave: '1.3',
    descripcion: 'Concreto en cimentación',
    base: 1_184_500,
    propuesta: 1_142_800,
    objetivo: 1_095_000,
  },
  {
    clave: '2.1',
    descripcion: 'Suministro y tendido de tubería 36"',
    base: 6_842_000,
    propuesta: 6_640_500,
    objetivo: 6_380_000,
  },
  {
    clave: '2.2',
    descripcion: 'Soldadura circunferencial',
    base: 1_528_300,
    propuesta: 1_472_900,
    objetivo: 1_390_000,
  },
  {
    clave: '2.3',
    descripcion: 'Recubrimiento anticorrosivo',
    base: 542_600,
    propuesta: 561_200,
    objetivo: 515_000,
  },
]

export function totalesVersiones() {
  return comparativoVersiones.reduce(
    (acc, v) => ({
      base: acc.base + v.base,
      propuesta: acc.propuesta + v.propuesta,
      objetivo: acc.objetivo + v.objetivo,
    }),
    { base: 0, propuesta: 0, objetivo: 0 },
  )
}
