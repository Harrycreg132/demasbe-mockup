import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Proyectos y conceptos para imputación de la compra
// ─────────────────────────────────────────────────────────────
export type Proyecto = {
  id: string
  nombre: string
  codigo: string
}

export const proyectos: Proyecto[] = [
  { id: 'pr-1', nombre: 'Gasoducto Ramal Norte 36"', codigo: 'DEMASBE-2025-014' },
  { id: 'pr-2', nombre: 'PTAR Atasta Fase II', codigo: 'DEMASBE-2025-009' },
  { id: 'pr-3', nombre: 'Plataforma Atasta', codigo: 'DEMASBE-2024-031' },
]

export type ConceptoImputable = {
  id: string
  proyectoId: string
  clave: string
  descripcion: string
}

export const conceptos: ConceptoImputable[] = [
  { id: 'c-1', proyectoId: 'pr-1', clave: 'OB-310', descripcion: 'Suministro de tubería API 5L X65' },
  { id: 'c-2', proyectoId: 'pr-1', clave: 'OB-322', descripcion: 'Recubrimiento anticorrosivo FBE' },
  { id: 'c-3', proyectoId: 'pr-1', clave: 'OB-345', descripcion: 'Válvulas de seccionamiento' },
  { id: 'c-4', proyectoId: 'pr-2', clave: 'PT-120', descripcion: 'Equipos de bombeo y soplado' },
  { id: 'c-5', proyectoId: 'pr-2', clave: 'PT-141', descripcion: 'Membranas de ultrafiltración' },
  { id: 'c-6', proyectoId: 'pr-3', clave: 'PL-205', descripcion: 'Estructura metálica grado A36' },
]

export function proyectoDe(id: string) {
  return proyectos.find((p) => p.id === id)
}
export function conceptoDe(id: string) {
  return conceptos.find((c) => c.id === id)
}

// ─────────────────────────────────────────────────────────────
// Flujo de procura (stepper)
// ─────────────────────────────────────────────────────────────
export type PasoProcura =
  | 'requisicion'
  | 'cotizacion'
  | 'orden'
  | 'recepcion'
  | 'factura'
  | 'pago'

export const pasosProcura: {
  key: PasoProcura
  label: string
  descripcion: string
}[] = [
  { key: 'requisicion', label: 'Requisición', descripcion: 'Solicitud de obra' },
  { key: 'cotizacion', label: 'Cotización', descripcion: 'Comparativo de proveedores' },
  { key: 'orden', label: 'Orden de compra', descripcion: 'Adjudicación y OC' },
  { key: 'recepcion', label: 'Recepción', descripcion: 'Entrada a almacén' },
  { key: 'factura', label: 'Factura', descripcion: 'CFDI del proveedor' },
  { key: 'pago', label: 'Pago', descripcion: 'Liquidación a tesorería' },
]

export function indicePaso(p: PasoProcura): number {
  return pasosProcura.findIndex((x) => x.key === p)
}

export type FaseEstado = 'completado' | 'activo' | 'pendiente'

export function faseDePaso(actual: PasoProcura, paso: PasoProcura): FaseEstado {
  const a = indicePaso(actual)
  const i = indicePaso(paso)
  if (i < a) return 'completado'
  if (i === a) return 'activo'
  return 'pendiente'
}

// ─────────────────────────────────────────────────────────────
// Proveedores · scorecard, opinión 32-D, lista 69-B
// ─────────────────────────────────────────────────────────────
export type Opinion32D = 'positiva' | 'negativa' | 'sin_obligaciones' | 'no_localizado'
export type Estatus69B =
  | 'sin_coincidencia'
  | 'presunto'
  | 'definitivo'
  | 'desvirtuado'

export type Proveedor = {
  id: string
  razonSocial: string
  rfc: string
  giro: string
  contacto: string
  // Scorecard 0-100
  scoreCalidad: number
  scoreEntrega: number
  scorePrecio: number
  scoreDocumental: number
  ordenesTotales: number
  montoAcumulado: number
  // Cumplimiento fiscal
  opinion32D: Opinion32D
  fecha32D: string
  estatus69B: Estatus69B
}

export const proveedores: Proveedor[] = [
  {
    id: 'pv-1',
    razonSocial: 'Aceros y Tuberías del Golfo SA de CV',
    rfc: 'ATG980415H23',
    giro: 'Tubería y acero estructural',
    contacto: 'Lic. Verónica Padilla',
    scoreCalidad: 94,
    scoreEntrega: 88,
    scorePrecio: 79,
    scoreDocumental: 96,
    ordenesTotales: 42,
    montoAcumulado: 18_450_000,
    opinion32D: 'positiva',
    fecha32D: '2026-05-28',
    estatus69B: 'sin_coincidencia',
  },
  {
    id: 'pv-2',
    razonSocial: 'Recubrimientos Industriales Peninsular',
    rfc: 'RIP050822KX1',
    giro: 'Recubrimientos y pintura industrial',
    contacto: 'Ing. Marco Tovar',
    scoreCalidad: 90,
    scoreEntrega: 72,
    scorePrecio: 85,
    scoreDocumental: 70,
    ordenesTotales: 19,
    montoAcumulado: 6_320_000,
    opinion32D: 'sin_obligaciones',
    fecha32D: '2026-05-30',
    estatus69B: 'sin_coincidencia',
  },
  {
    id: 'pv-3',
    razonSocial: 'Comercializadora Valvulera del Sureste',
    rfc: 'CVS120311MM8',
    giro: 'Válvulas y conexiones',
    contacto: 'C. Rubén Estrada',
    scoreCalidad: 76,
    scoreEntrega: 61,
    scorePrecio: 92,
    scoreDocumental: 48,
    ordenesTotales: 11,
    montoAcumulado: 3_980_000,
    opinion32D: 'negativa',
    fecha32D: '2026-04-12',
    estatus69B: 'presunto',
  },
  {
    id: 'pv-4',
    razonSocial: 'Equipos Hidráulicos y Bombeo MX',
    rfc: 'EHB991027PL5',
    giro: 'Equipo de bombeo',
    contacto: 'Ing. Daniela Cruz',
    scoreCalidad: 88,
    scoreEntrega: 91,
    scorePrecio: 74,
    scoreDocumental: 89,
    ordenesTotales: 27,
    montoAcumulado: 11_700_000,
    opinion32D: 'positiva',
    fecha32D: '2026-06-02',
    estatus69B: 'sin_coincidencia',
  },
  {
    id: 'pv-5',
    razonSocial: 'Suministros Generales del Carmen',
    rfc: 'SGC160708TT0',
    giro: 'Materiales y consumibles',
    contacto: 'C. Patricia Núñez',
    scoreCalidad: 64,
    scoreEntrega: 58,
    scorePrecio: 88,
    scoreDocumental: 35,
    ordenesTotales: 7,
    montoAcumulado: 1_240_000,
    opinion32D: 'no_localizado',
    fecha32D: '2026-03-19',
    estatus69B: 'definitivo',
  },
]

export function proveedorDe(id: string) {
  return proveedores.find((p) => p.id === id)
}

export function scoreGlobal(p: Proveedor): number {
  return Math.round(
    p.scoreCalidad * 0.3 +
      p.scoreEntrega * 0.3 +
      p.scorePrecio * 0.2 +
      p.scoreDocumental * 0.2,
  )
}

export const opinion32DMeta: Record<
  Opinion32D,
  { label: string; tono: string }
> = {
  positiva: { label: 'Positiva', tono: 'success' },
  sin_obligaciones: { label: 'Sin obligaciones', tono: 'accent' },
  negativa: { label: 'Negativa', tono: 'destructive' },
  no_localizado: { label: 'No localizado', tono: 'warning' },
}

export const estatus69BMeta: Record<
  Estatus69B,
  { label: string; tono: string; alerta: boolean }
> = {
  sin_coincidencia: { label: 'Sin coincidencia 69-B', tono: 'success', alerta: false },
  desvirtuado: { label: 'Desvirtuado', tono: 'accent', alerta: false },
  presunto: { label: 'Presunto (EFOS)', tono: 'warning', alerta: true },
  definitivo: { label: 'Definitivo (EFOS)', tono: 'destructive', alerta: true },
}

// ─────────────────────────────────────────────────────────────
// Cotizaciones · cuadro comparativo
// ─────────────────────────────────────────────────────────────
export type PartidaCotizada = {
  proveedorId: string
  precioUnitario: number
  tiempoEntregaDias: number
  condicionesPago: string
  incluyeFlete: boolean
}

export type PartidaComparativo = {
  id: string
  descripcion: string
  unidad: string
  cantidad: number
  cotizaciones: PartidaCotizada[]
}

export type Comparativo = {
  proveedoresParticipantes: string[]
  partidas: PartidaComparativo[]
}

// ─────────────────────────────────────────────────────────────
// Requisiciones / Órdenes en flujo
// ─────────────────────────────────────────────────────────────
export type Requisicion = {
  id: string
  folio: string
  descripcion: string
  proyectoId: string
  conceptoId: string
  solicitante: string
  fechaSolicitud: string
  pasoActual: PasoProcura
  montoEstimado: number
  ocFolio?: string
  proveedorAdjudicadoId?: string
  comparativo?: Comparativo
  bitacora: { paso: PasoProcura; fecha: string; usuario: string; nota: string }[]
}

export const requisiciones: Requisicion[] = [
  {
    id: 'rq-1',
    folio: 'REQ-2026-0142',
    descripcion: 'Tubería API 5L X65 Ø36" para tramo KM 12–18',
    proyectoId: 'pr-1',
    conceptoId: 'c-1',
    solicitante: 'Ing. R. Salazar',
    fechaSolicitud: '2026-05-20',
    pasoActual: 'recepcion',
    montoEstimado: 8_950_000,
    ocFolio: 'OC-2026-0098',
    proveedorAdjudicadoId: 'pv-1',
    comparativo: {
      proveedoresParticipantes: ['pv-1', 'pv-3', 'pv-5'],
      partidas: [
        {
          id: 'p-1',
          descripcion: 'Tubería API 5L X65 Ø36" e=0.625"',
          unidad: 'ton',
          cantidad: 320,
          cotizaciones: [
            {
              proveedorId: 'pv-1',
              precioUnitario: 27_500,
              tiempoEntregaDias: 35,
              condicionesPago: '30 días',
              incluyeFlete: true,
            },
            {
              proveedorId: 'pv-3',
              precioUnitario: 26_900,
              tiempoEntregaDias: 60,
              condicionesPago: 'Contado',
              incluyeFlete: false,
            },
            {
              proveedorId: 'pv-5',
              precioUnitario: 25_800,
              tiempoEntregaDias: 75,
              condicionesPago: 'Anticipo 50%',
              incluyeFlete: false,
            },
          ],
        },
        {
          id: 'p-2',
          descripcion: 'Curvas de inducción 36" R=5D',
          unidad: 'pza',
          cantidad: 24,
          cotizaciones: [
            {
              proveedorId: 'pv-1',
              precioUnitario: 18_400,
              tiempoEntregaDias: 35,
              condicionesPago: '30 días',
              incluyeFlete: true,
            },
            {
              proveedorId: 'pv-3',
              precioUnitario: 19_900,
              tiempoEntregaDias: 60,
              condicionesPago: 'Contado',
              incluyeFlete: false,
            },
            {
              proveedorId: 'pv-5',
              precioUnitario: 17_200,
              tiempoEntregaDias: 80,
              condicionesPago: 'Anticipo 50%',
              incluyeFlete: false,
            },
          ],
        },
      ],
    },
    bitacora: [
      { paso: 'requisicion', fecha: '2026-05-20', usuario: 'Ing. R. Salazar', nota: 'Requisición generada desde Control de Obra.' },
      { paso: 'cotizacion', fecha: '2026-05-23', usuario: 'Compras', nota: '3 proveedores invitados a cotizar.' },
      { paso: 'orden', fecha: '2026-05-28', usuario: 'Gerencia', nota: 'Adjudicado a Aceros y Tuberías del Golfo.' },
    ],
  },
  {
    id: 'rq-2',
    folio: 'REQ-2026-0150',
    descripcion: 'Recubrimiento anticorrosivo FBE para 320 ton de tubería',
    proyectoId: 'pr-1',
    conceptoId: 'c-2',
    solicitante: 'Ing. M. Cordero',
    fechaSolicitud: '2026-05-26',
    pasoActual: 'cotizacion',
    montoEstimado: 2_180_000,
    comparativo: {
      proveedoresParticipantes: ['pv-2', 'pv-5'],
      partidas: [
        {
          id: 'p-1',
          descripcion: 'Aplicación FBE espesor 350 µm',
          unidad: 'm²',
          cantidad: 4_200,
          cotizaciones: [
            {
              proveedorId: 'pv-2',
              precioUnitario: 410,
              tiempoEntregaDias: 25,
              condicionesPago: '45 días',
              incluyeFlete: true,
            },
            {
              proveedorId: 'pv-5',
              precioUnitario: 375,
              tiempoEntregaDias: 40,
              condicionesPago: 'Anticipo 30%',
              incluyeFlete: false,
            },
          ],
        },
      ],
    },
    bitacora: [
      { paso: 'requisicion', fecha: '2026-05-26', usuario: 'Ing. M. Cordero', nota: 'Requisición generada.' },
      { paso: 'cotizacion', fecha: '2026-05-29', usuario: 'Compras', nota: '2 proveedores invitados a cotizar.' },
    ],
  },
  {
    id: 'rq-3',
    folio: 'REQ-2026-0133',
    descripcion: 'Bombas centrífugas 150 HP para reactores biológicos',
    proyectoId: 'pr-2',
    conceptoId: 'c-4',
    solicitante: 'Ing. D. Cruz',
    fechaSolicitud: '2026-04-30',
    pasoActual: 'pago',
    montoEstimado: 4_650_000,
    ocFolio: 'OC-2026-0071',
    proveedorAdjudicadoId: 'pv-4',
    bitacora: [
      { paso: 'requisicion', fecha: '2026-04-30', usuario: 'Ing. D. Cruz', nota: 'Requisición generada.' },
      { paso: 'cotizacion', fecha: '2026-05-04', usuario: 'Compras', nota: 'Comparativo evaluado.' },
      { paso: 'orden', fecha: '2026-05-09', usuario: 'Gerencia', nota: 'Adjudicado a Equipos Hidráulicos y Bombeo MX.' },
      { paso: 'recepcion', fecha: '2026-05-25', usuario: 'Almacén', nota: 'Recepción total con QA/QC liberado.' },
      { paso: 'factura', fecha: '2026-05-27', usuario: 'Contabilidad', nota: 'CFDI validado y conciliado con OC.' },
    ],
  },
  {
    id: 'rq-4',
    folio: 'REQ-2026-0155',
    descripcion: 'Válvulas de seccionamiento 36" clase 600',
    proyectoId: 'pr-1',
    conceptoId: 'c-3',
    solicitante: 'Ing. R. Salazar',
    fechaSolicitud: '2026-06-03',
    pasoActual: 'requisicion',
    montoEstimado: 5_320_000,
    bitacora: [
      { paso: 'requisicion', fecha: '2026-06-03', usuario: 'Ing. R. Salazar', nota: 'Requisición en validación de presupuesto.' },
    ],
  },
]

export function requisicionDe(id: string) {
  return requisiciones.find((r) => r.id === id)
}

export const pasoMeta: Record<PasoProcura, { tono: string }> = {
  requisicion: { tono: 'muted' },
  cotizacion: { tono: 'accent' },
  orden: { tono: 'primary' },
  recepcion: { tono: 'accent' },
  factura: { tono: 'warning' },
  pago: { tono: 'success' },
}

// Evalúa la mejor cotización por partida (menor precio total)
export function mejorCotizacion(partida: PartidaComparativo): string {
  let mejorId = partida.cotizaciones[0]?.proveedorId
  let mejorPrecio = Infinity
  for (const c of partida.cotizaciones) {
    if (c.precioUnitario < mejorPrecio) {
      mejorPrecio = c.precioUnitario
      mejorId = c.proveedorId
    }
  }
  return mejorId
}

export function totalCotizacionProveedor(
  comparativo: Comparativo,
  proveedorId: string,
): number {
  let total = 0
  for (const partida of comparativo.partidas) {
    const cot = partida.cotizaciones.find((c) => c.proveedorId === proveedorId)
    if (cot) total += cot.precioUnitario * partida.cantidad
  }
  return total
}
