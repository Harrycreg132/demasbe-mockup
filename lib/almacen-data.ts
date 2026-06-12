import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Almacenes (por obra y central)
// ─────────────────────────────────────────────────────────────
export type TipoAlmacen = 'obra' | 'central'

export type Almacen = {
  id: string
  nombre: string
  codigo: string
  tipo: TipoAlmacen
  ubicacion: string
  responsable: string
  proyectoId?: string
}

export const almacenes: Almacen[] = [
  {
    id: 'al-c1',
    nombre: 'Almacén Central Cd. del Carmen',
    codigo: 'ALM-CEN-01',
    tipo: 'central',
    ubicacion: 'Parque Industrial Laguna Azul, Campeche',
    responsable: 'C. Jorge Mena',
  },
  {
    id: 'al-1',
    nombre: 'Almacén Obra · Gasoducto Ramal Norte',
    codigo: 'ALM-OB-014',
    tipo: 'obra',
    ubicacion: 'KM 12 Ramal Norte 36"',
    responsable: 'C. Esteban Ríos',
    proyectoId: 'pr-1',
  },
  {
    id: 'al-2',
    nombre: 'Almacén Obra · PTAR Atasta',
    codigo: 'ALM-OB-009',
    tipo: 'obra',
    ubicacion: 'Predio PTAR Atasta Fase II',
    responsable: 'C. Lucía Hernández',
    proyectoId: 'pr-2',
  },
  {
    id: 'al-3',
    nombre: 'Almacén Obra · Plataforma Atasta',
    codigo: 'ALM-OB-031',
    tipo: 'obra',
    ubicacion: 'Patio de fabricación Atasta',
    responsable: 'C. Marco Llanos',
    proyectoId: 'pr-3',
  },
]

export function almacenDe(id: string) {
  return almacenes.find((a) => a.id === id)
}

// ─────────────────────────────────────────────────────────────
// Proyectos / conceptos / frentes para imputación de vales
// ─────────────────────────────────────────────────────────────
export type ProyectoRef = { id: string; nombre: string; codigo: string }

export const proyectos: ProyectoRef[] = [
  { id: 'pr-1', nombre: 'Gasoducto Ramal Norte 36"', codigo: 'DEMASBE-2025-014' },
  { id: 'pr-2', nombre: 'PTAR Atasta Fase II', codigo: 'DEMASBE-2025-009' },
  { id: 'pr-3', nombre: 'Plataforma Atasta', codigo: 'DEMASBE-2024-031' },
]

export type ConceptoRef = {
  id: string
  proyectoId: string
  clave: string
  descripcion: string
}

export const conceptos: ConceptoRef[] = [
  { id: 'c-1', proyectoId: 'pr-1', clave: 'OB-310', descripcion: 'Suministro y tendido de tubería API 5L X65' },
  { id: 'c-2', proyectoId: 'pr-1', clave: 'OB-322', descripcion: 'Recubrimiento anticorrosivo FBE' },
  { id: 'c-3', proyectoId: 'pr-1', clave: 'OB-345', descripcion: 'Válvulas de seccionamiento' },
  { id: 'c-4', proyectoId: 'pr-2', clave: 'PT-120', descripcion: 'Montaje de equipos de bombeo' },
  { id: 'c-5', proyectoId: 'pr-2', clave: 'PT-141', descripcion: 'Membranas de ultrafiltración' },
  { id: 'c-6', proyectoId: 'pr-3', clave: 'PL-205', descripcion: 'Fabricación de estructura A36' },
]

export type FrenteRef = { id: string; proyectoId: string; nombre: string }

export const frentes: FrenteRef[] = [
  { id: 'f-1', proyectoId: 'pr-1', nombre: 'Frente KM 12–18' },
  { id: 'f-2', proyectoId: 'pr-1', nombre: 'Frente KM 18–24' },
  { id: 'f-3', proyectoId: 'pr-2', nombre: 'Línea de proceso' },
  { id: 'f-4', proyectoId: 'pr-2', nombre: 'Obra civil' },
  { id: 'f-5', proyectoId: 'pr-3', nombre: 'Taller de soldadura' },
]

export function proyectoDe(id: string) {
  return proyectos.find((p) => p.id === id)
}
export function conceptoDe(id?: string) {
  return conceptos.find((c) => c.id === id)
}
export function frenteDe(id?: string) {
  return frentes.find((f) => f.id === id)
}

// ─────────────────────────────────────────────────────────────
// Materiales / artículos de inventario
// ─────────────────────────────────────────────────────────────
export type Material = {
  id: string
  sku: string
  descripcion: string
  unidad: string
  categoria: string
  critico: boolean
  costoUnitario: number
  stock: number
  stockMinimo: number
  almacenId: string
}

export const materiales: Material[] = [
  {
    id: 'm-1',
    sku: 'TUB-X65-36',
    descripcion: 'Tubería API 5L X65 Ø36" e=0.625"',
    unidad: 'ton',
    categoria: 'Tubería',
    critico: true,
    costoUnitario: 27_500,
    stock: 214,
    stockMinimo: 60,
    almacenId: 'al-1',
  },
  {
    id: 'm-2',
    sku: 'CRV-36-5D',
    descripcion: 'Curva de inducción 36" R=5D',
    unidad: 'pza',
    categoria: 'Conexiones',
    critico: true,
    costoUnitario: 18_400,
    stock: 18,
    stockMinimo: 6,
    almacenId: 'al-1',
  },
  {
    id: 'm-3',
    sku: 'VLV-36-600',
    descripcion: 'Válvula seccionamiento 36" clase 600',
    unidad: 'pza',
    categoria: 'Válvulas',
    critico: true,
    costoUnitario: 642_000,
    stock: 4,
    stockMinimo: 2,
    almacenId: 'al-c1',
  },
  {
    id: 'm-4',
    sku: 'ELE-7018',
    descripcion: 'Electrodo E7018 Ø3.25 mm',
    unidad: 'kg',
    categoria: 'Consumibles soldadura',
    critico: false,
    costoUnitario: 78,
    stock: 1_240,
    stockMinimo: 400,
    almacenId: 'al-1',
  },
  {
    id: 'm-5',
    sku: 'FBE-PWD',
    descripcion: 'Polvo epóxico FBE (recubrimiento)',
    unidad: 'kg',
    categoria: 'Recubrimientos',
    critico: true,
    costoUnitario: 142,
    stock: 320,
    stockMinimo: 500,
    almacenId: 'al-1',
  },
  {
    id: 'm-6',
    sku: 'PLA-A36-12',
    descripcion: 'Placa de acero A36 e=12 mm',
    unidad: 'ton',
    categoria: 'Acero estructural',
    critico: true,
    costoUnitario: 24_100,
    stock: 47,
    stockMinimo: 15,
    almacenId: 'al-3',
  },
  {
    id: 'm-7',
    sku: 'BOM-150HP',
    descripcion: 'Bomba centrífuga 150 HP',
    unidad: 'pza',
    categoria: 'Equipo',
    critico: false,
    costoUnitario: 1_160_000,
    stock: 2,
    stockMinimo: 1,
    almacenId: 'al-2',
  },
  {
    id: 'm-8',
    sku: 'EPP-CASCO',
    descripcion: 'Casco de seguridad clase E',
    unidad: 'pza',
    categoria: 'EPP',
    critico: false,
    costoUnitario: 320,
    stock: 86,
    stockMinimo: 120,
    almacenId: 'al-c1',
  },
]

export function materialDe(id: string) {
  return materiales.find((m) => m.id === id)
}

export function valorInventario(): number {
  return materiales.reduce((acc, m) => acc + m.stock * m.costoUnitario, 0)
}

// ─────────────────────────────────────────────────────────────
// Vales de entrada / salida imputados a concepto y frente
// ─────────────────────────────────────────────────────────────
export type TipoVale = 'entrada' | 'salida'

export type Vale = {
  id: string
  folio: string
  tipo: TipoVale
  fecha: string
  almacenId: string
  materialId: string
  cantidad: number
  costoUnitario: number
  // Imputación
  proyectoId: string
  conceptoId: string
  frenteId?: string
  // Origen / destino
  referencia: string // OC, requisición o vale de retorno
  responsable: string
  loteId?: string
}

export const vales: Vale[] = [
  {
    id: 'v-1',
    folio: 'VE-2026-0312',
    tipo: 'entrada',
    fecha: '2026-06-02',
    almacenId: 'al-1',
    materialId: 'm-1',
    cantidad: 320,
    costoUnitario: 27_500,
    proyectoId: 'pr-1',
    conceptoId: 'c-1',
    referencia: 'OC-2026-0098',
    responsable: 'C. Esteban Ríos',
    loteId: 'lt-1',
  },
  {
    id: 'v-2',
    folio: 'VS-2026-0489',
    tipo: 'salida',
    fecha: '2026-06-05',
    almacenId: 'al-1',
    materialId: 'm-1',
    cantidad: 106,
    costoUnitario: 27_500,
    proyectoId: 'pr-1',
    conceptoId: 'c-1',
    frenteId: 'f-1',
    referencia: 'Tendido KM 12–14',
    responsable: 'Ing. R. Salazar',
    loteId: 'lt-1',
  },
  {
    id: 'v-3',
    folio: 'VE-2026-0318',
    tipo: 'entrada',
    fecha: '2026-06-03',
    almacenId: 'al-1',
    materialId: 'm-2',
    cantidad: 24,
    costoUnitario: 18_400,
    proyectoId: 'pr-1',
    conceptoId: 'c-1',
    referencia: 'OC-2026-0098',
    responsable: 'C. Esteban Ríos',
    loteId: 'lt-2',
  },
  {
    id: 'v-4',
    folio: 'VS-2026-0502',
    tipo: 'salida',
    fecha: '2026-06-06',
    almacenId: 'al-1',
    materialId: 'm-2',
    cantidad: 6,
    costoUnitario: 18_400,
    proyectoId: 'pr-1',
    conceptoId: 'c-1',
    frenteId: 'f-1',
    referencia: 'Armado de curvas',
    responsable: 'Ing. R. Salazar',
    loteId: 'lt-2',
  },
  {
    id: 'v-5',
    folio: 'VS-2026-0511',
    tipo: 'salida',
    fecha: '2026-06-07',
    almacenId: 'al-1',
    materialId: 'm-4',
    cantidad: 180,
    costoUnitario: 78,
    proyectoId: 'pr-1',
    conceptoId: 'c-1',
    frenteId: 'f-1',
    referencia: 'Soldadura juntas',
    responsable: 'C. Esteban Ríos',
  },
  {
    id: 'v-6',
    folio: 'VE-2026-0301',
    tipo: 'entrada',
    fecha: '2026-05-28',
    almacenId: 'al-3',
    materialId: 'm-6',
    cantidad: 60,
    costoUnitario: 24_100,
    proyectoId: 'pr-3',
    conceptoId: 'c-6',
    referencia: 'OC-2026-0085',
    responsable: 'C. Marco Llanos',
    loteId: 'lt-3',
  },
  {
    id: 'v-7',
    folio: 'VS-2026-0498',
    tipo: 'salida',
    fecha: '2026-06-04',
    almacenId: 'al-3',
    materialId: 'm-6',
    cantidad: 13,
    costoUnitario: 24_100,
    proyectoId: 'pr-3',
    conceptoId: 'c-6',
    frenteId: 'f-5',
    referencia: 'Habilitado de placa',
    responsable: 'C. Marco Llanos',
    loteId: 'lt-3',
  },
  {
    id: 'v-8',
    folio: 'VS-2026-0520',
    tipo: 'salida',
    fecha: '2026-06-08',
    almacenId: 'al-2',
    materialId: 'm-7',
    cantidad: 1,
    costoUnitario: 1_160_000,
    proyectoId: 'pr-2',
    conceptoId: 'c-4',
    frenteId: 'f-3',
    referencia: 'Montaje reactor biológico',
    responsable: 'C. Lucía Hernández',
  },
]

export function valesDe(filtro: (v: Vale) => boolean) {
  return vales.filter(filtro)
}

export const valeTonoTipo: Record<TipoVale, string> = {
  entrada: 'success',
  salida: 'accent',
}

// ─────────────────────────────────────────────────────────────
// Trazabilidad de materiales críticos · lotes / colada / mill cert
// ─────────────────────────────────────────────────────────────
export type EstadoCertificado = 'liberado' | 'pendiente' | 'rechazado'

export type Lote = {
  id: string
  folioLote: string
  materialId: string
  numeroColada: string // heat number
  fabricante: string
  paisOrigen: string
  norma: string // p.ej. API 5L PSL2
  millCert: string // número de certificado de calidad
  estadoCertificado: EstadoCertificado
  fechaRecepcion: string
  cantidadRecibida: number
  cantidadDisponible: number
  almacenId: string
  // Composición / pruebas del mill certificate
  pruebas: { nombre: string; valor: string; resultado: 'cumple' | 'no_cumple' }[]
}

export const lotes: Lote[] = [
  {
    id: 'lt-1',
    folioLote: 'LOTE-X65-2606-A',
    materialId: 'm-1',
    numeroColada: 'HT-884512',
    fabricante: 'TenarisTamsa',
    paisOrigen: 'México',
    norma: 'API 5L PSL2 X65',
    millCert: 'MTC-TT-2026-44871',
    estadoCertificado: 'liberado',
    fechaRecepcion: '2026-06-02',
    cantidadRecibida: 320,
    cantidadDisponible: 214,
    almacenId: 'al-1',
    pruebas: [
      { nombre: 'Límite de fluencia (MPa)', valor: '472', resultado: 'cumple' },
      { nombre: 'Resistencia a la tensión (MPa)', valor: '561', resultado: 'cumple' },
      { nombre: 'Carbono equivalente (CE)', valor: '0.41', resultado: 'cumple' },
      { nombre: 'Impacto Charpy a 0°C (J)', valor: '128', resultado: 'cumple' },
    ],
  },
  {
    id: 'lt-2',
    folioLote: 'LOTE-CRV-2606-B',
    materialId: 'm-2',
    numeroColada: 'HT-779001',
    fabricante: 'Forjas del Bajío',
    paisOrigen: 'México',
    norma: 'ASME B16.49',
    millCert: 'MTC-FB-2026-1190',
    estadoCertificado: 'liberado',
    fechaRecepcion: '2026-06-03',
    cantidadRecibida: 24,
    cantidadDisponible: 18,
    almacenId: 'al-1',
    pruebas: [
      { nombre: 'Límite de fluencia (MPa)', valor: '458', resultado: 'cumple' },
      { nombre: 'Dureza (HRC)', valor: '21', resultado: 'cumple' },
      { nombre: 'Inspección por ultrasonido', valor: 'Sin indicaciones', resultado: 'cumple' },
    ],
  },
  {
    id: 'lt-3',
    folioLote: 'LOTE-A36-2605-C',
    materialId: 'm-6',
    numeroColada: 'HT-552310',
    fabricante: 'AHMSA',
    paisOrigen: 'México',
    norma: 'ASTM A36',
    millCert: 'MTC-AH-2026-3320',
    estadoCertificado: 'pendiente',
    fechaRecepcion: '2026-05-28',
    cantidadRecibida: 60,
    cantidadDisponible: 47,
    almacenId: 'al-3',
    pruebas: [
      { nombre: 'Límite de fluencia (MPa)', valor: '255', resultado: 'cumple' },
      { nombre: 'Resistencia a la tensión (MPa)', valor: '410', resultado: 'cumple' },
      { nombre: 'Análisis químico (S/P)', valor: 'En laboratorio', resultado: 'cumple' },
    ],
  },
  {
    id: 'lt-4',
    folioLote: 'LOTE-VLV-2605-D',
    materialId: 'm-3',
    numeroColada: 'HT-610077',
    fabricante: 'Velan Valve',
    paisOrigen: 'Canadá',
    norma: 'API 6D',
    millCert: 'MTC-VV-2026-0091',
    estadoCertificado: 'rechazado',
    fechaRecepcion: '2026-05-30',
    cantidadRecibida: 4,
    cantidadDisponible: 4,
    almacenId: 'al-c1',
    pruebas: [
      { nombre: 'Prueba hidrostática cuerpo', valor: 'Fuga sello secundario', resultado: 'no_cumple' },
      { nombre: 'Torque de operación', valor: 'Dentro de rango', resultado: 'cumple' },
      { nombre: 'Trazabilidad de colada', valor: 'Completa', resultado: 'cumple' },
    ],
  },
]

export function loteDe(id?: string) {
  return lotes.find((l) => l.id === id)
}
export function lotesDeMaterial(materialId: string) {
  return lotes.filter((l) => l.materialId === materialId)
}

export const certificadoMeta: Record<
  EstadoCertificado,
  { label: string; tono: string }
> = {
  liberado: { label: 'Certificado liberado', tono: 'success' },
  pendiente: { label: 'Certificado pendiente', tono: 'warning' },
  rechazado: { label: 'No conforme', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Inventario físico · conteo, diferencias y mermas
// ─────────────────────────────────────────────────────────────
export type CausaMerma =
  | 'deterioro'
  | 'desperdicio'
  | 'extravio'
  | 'ajuste'
  | 'devolucion'

export type ConteoFisico = {
  id: string
  materialId: string
  almacenId: string
  stockTeorico: number
  stockFisico: number
  fechaConteo: string
  contador: string
  causa?: CausaMerma
  observacion?: string
}

export const conteos: ConteoFisico[] = [
  {
    id: 'cf-1',
    materialId: 'm-1',
    almacenId: 'al-1',
    stockTeorico: 214,
    stockFisico: 214,
    fechaConteo: '2026-06-09',
    contador: 'C. Esteban Ríos',
  },
  {
    id: 'cf-2',
    materialId: 'm-4',
    almacenId: 'al-1',
    stockTeorico: 1_240,
    stockFisico: 1_192,
    fechaConteo: '2026-06-09',
    contador: 'C. Esteban Ríos',
    causa: 'desperdicio',
    observacion: 'Consumo no documentado en soldadura de campo.',
  },
  {
    id: 'cf-3',
    materialId: 'm-5',
    almacenId: 'al-1',
    stockTeorico: 360,
    stockFisico: 320,
    fechaConteo: '2026-06-09',
    contador: 'C. Esteban Ríos',
    causa: 'deterioro',
    observacion: 'Polvo FBE endurecido por humedad fuera de especificación.',
  },
  {
    id: 'cf-4',
    materialId: 'm-6',
    almacenId: 'al-3',
    stockTeorico: 47,
    stockFisico: 47,
    fechaConteo: '2026-06-08',
    contador: 'C. Marco Llanos',
  },
  {
    id: 'cf-5',
    materialId: 'm-8',
    almacenId: 'al-c1',
    stockTeorico: 92,
    stockFisico: 86,
    fechaConteo: '2026-06-07',
    contador: 'C. Jorge Mena',
    causa: 'extravio',
    observacion: 'EPP no devuelto por personal dado de baja.',
  },
  {
    id: 'cf-6',
    materialId: 'm-2',
    almacenId: 'al-1',
    stockTeorico: 17,
    stockFisico: 18,
    fechaConteo: '2026-06-09',
    contador: 'C. Esteban Ríos',
    causa: 'ajuste',
    observacion: 'Curva devuelta de frente sin vale de retorno.',
  },
]

export const causaMermaMeta: Record<CausaMerma, { label: string; tono: string }> = {
  deterioro: { label: 'Deterioro', tono: 'destructive' },
  desperdicio: { label: 'Desperdicio', tono: 'warning' },
  extravio: { label: 'Extravío', tono: 'destructive' },
  ajuste: { label: 'Ajuste', tono: 'accent' },
  devolucion: { label: 'Devolución', tono: 'success' },
}

export function diferenciaConteo(c: ConteoFisico): number {
  return c.stockFisico - c.stockTeorico
}

export function valorMerma(c: ConteoFisico): number {
  const m = materialDe(c.materialId)
  if (!m) return 0
  return Math.abs(Math.min(0, diferenciaConteo(c))) * m.costoUnitario
}

export function totalMermas(): number {
  return conteos.reduce((acc, c) => acc + valorMerma(c), 0)
}
