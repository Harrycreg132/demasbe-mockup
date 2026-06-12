import { contrato } from '@/lib/contratos-data'
import { formatMXN, fmt2, fmtPct, fmtFecha } from '@/lib/control-obra-data'

export { formatMXN, fmt2, fmtPct, fmtFecha }

// ─────────────────────────────────────────────────────────────
// Parámetros económicos heredados del contrato
// ─────────────────────────────────────────────────────────────
export const params = {
  pctAmortizacion: contrato.pctAmortizacion, // % a amortizar del anticipo sobre lo ejecutado
  pctRetencion: contrato.pctRetencion, // fondo de garantía
  ivaTasa: 16,
  contrato: contrato.numero,
  cliente: contrato.cliente,
  residente: contrato.residente,
}

// ─────────────────────────────────────────────────────────────
// Conceptos de una estimación: ejecutado × P.U.
// ─────────────────────────────────────────────────────────────
export type ConceptoEstimacion = {
  clave: string
  descripcion: string
  unidad: string
  pu: number
  // Volúmenes
  contratada: number
  estimadoAnterior: number // acumulado en estimaciones previas
  esteperiodo: number // ejecutado en este periodo
}

export function importePeriodo(c: ConceptoEstimacion) {
  return c.esteperiodo * c.pu
}
export function importeAcumulado(c: ConceptoEstimacion) {
  return (c.estimadoAnterior + c.esteperiodo) * c.pu
}
export function avanceConcepto(c: ConceptoEstimacion) {
  return c.contratada ? ((c.estimadoAnterior + c.esteperiodo) / c.contratada) * 100 : 0
}

// ─────────────────────────────────────────────────────────────
// Deductivas / penalizaciones aplicadas a una estimación
// ─────────────────────────────────────────────────────────────
export type Deductiva = {
  id: string
  tipo: 'Deductiva' | 'Penalización'
  concepto: string
  importe: number // siempre positivo, se resta
}

// ─────────────────────────────────────────────────────────────
// Estados del flujo de autorización
// ─────────────────────────────────────────────────────────────
export type EstadoFlujo =
  | 'borrador'
  | 'revision_residente'
  | 'autorizada_residente'
  | 'pendiente_cliente'
  | 'autorizada_cliente'
  | 'facturacion'
  | 'timbrada'

export type PasoFlujo = {
  key: 'residente' | 'cliente' | 'facturacion'
  label: string
  descripcion: string
}

export const pasosFlujo: PasoFlujo[] = [
  {
    key: 'residente',
    label: 'Residente de obra',
    descripcion: 'Revisión y autorización técnica de volúmenes y generadores.',
  },
  {
    key: 'cliente',
    label: 'Autorización del cliente',
    descripcion: 'Evidencia de aprobación del cliente cargada internamente.',
  },
  {
    key: 'facturacion',
    label: 'Facturación',
    descripcion: 'Emisión de CFDI habilitada una vez autorizada la estimación.',
  },
]

// Mapea el estado actual a un índice de paso (0..3) y subestado
export function progresoFlujo(estado: EstadoFlujo): {
  pasoActual: number
  residente: 'completado' | 'activo' | 'pendiente'
  cliente: 'completado' | 'activo' | 'pendiente'
  facturacion: 'completado' | 'activo' | 'pendiente'
} {
  const map: Record<EstadoFlujo, number> = {
    borrador: 0,
    revision_residente: 0,
    autorizada_residente: 1,
    pendiente_cliente: 1,
    autorizada_cliente: 2,
    facturacion: 2,
    timbrada: 3,
  }
  const pasoActual = map[estado]
  const fase = (i: number): 'completado' | 'activo' | 'pendiente' =>
    pasoActual > i ? 'completado' : pasoActual === i ? 'activo' : 'pendiente'
  return {
    pasoActual,
    residente: fase(0),
    cliente: fase(1),
    facturacion: fase(2),
  }
}

// ─────────────────────────────────────────────────────────────
// Soporte fotográfico de un generador
// ─────────────────────────────────────────────────────────────
export type Generador = {
  folio: string
  conceptoClave: string
  descripcion: string
  volumen: number
  unidad: string
  fotos: number
  croquis: boolean
}

// ─────────────────────────────────────────────────────────────
// Evidencia de autorización del cliente
// ─────────────────────────────────────────────────────────────
export type EvidenciaCliente = {
  archivo: string
  tipo: 'Oficio' | 'Correo' | 'Acta' | 'Firma digital'
  cargadoPor: string
  fecha: string
} | null

// ─────────────────────────────────────────────────────────────
// CFDI
// ─────────────────────────────────────────────────────────────
export type EstadoCFDI =
  | 'no_generado'
  | 'pendiente_timbrado'
  | 'timbrado'
  | 'cancelado'

export type CFDI = {
  estado: EstadoCFDI
  uuid?: string
  folioFiscal?: string
  serie?: string
  fechaTimbrado?: string
  pac?: string
  errorPac?: string
}

// ─────────────────────────────────────────────────────────────
// Estimación completa
// ─────────────────────────────────────────────────────────────
export type Estimacion = {
  id: string
  numero: number
  folio: string
  periodoInicio: string
  periodoFin: string
  estado: EstadoFlujo
  elaboradaPor: string
  conceptos: ConceptoEstimacion[]
  deductivas: Deductiva[]
  generadores: Generador[]
  evidenciaCliente: EvidenciaCliente
  autorizacionResidente: { por: string; fecha: string } | null
  cfdi: CFDI
}

export const estimaciones: Estimacion[] = [
  {
    id: 'est-006',
    numero: 6,
    folio: 'EST-2025-006',
    periodoInicio: '2025-05-26',
    periodoFin: '2025-06-09',
    estado: 'revision_residente',
    elaboradaPor: 'Ing. C. Vargas',
    autorizacionResidente: null,
    evidenciaCliente: null,
    conceptos: [
      {
        clave: 'A-210',
        descripcion: 'Excavación en zanja para tubería 36"',
        unidad: 'm³',
        pu: 285.5,
        contratada: 58000,
        estimadoAnterior: 48200,
        esteperiodo: 4120,
      },
      {
        clave: 'A-320',
        descripcion: 'Suministro y tendido de tubería API 5L X52 36"',
        unidad: 'm',
        pu: 2640,
        contratada: 42000,
        estimadoAnterior: 29400,
        esteperiodo: 2180,
      },
      {
        clave: 'A-330',
        descripcion: 'Soldadura circunferencial de juntas',
        unidad: 'jta',
        pu: 4180,
        contratada: 3500,
        estimadoAnterior: 2310,
        esteperiodo: 286,
      },
      {
        clave: 'A-410',
        descripcion: 'Relleno y compactación de zanja',
        unidad: 'm³',
        pu: 198.75,
        contratada: 55000,
        estimadoAnterior: 41100,
        esteperiodo: 3850,
      },
    ],
    deductivas: [
      {
        id: 'd-1',
        tipo: 'Penalización',
        concepto: 'Atraso parcial en tramo 5 (3 días × 0.1% s/avance)',
        importe: 28450,
      },
      {
        id: 'd-2',
        tipo: 'Deductiva',
        concepto: 'Material no conforme reemplazado (junta J-1182)',
        importe: 12600,
      },
    ],
    generadores: [
      {
        folio: 'GEN-2025-0418',
        conceptoClave: 'A-210',
        descripcion: 'Excavación zanja km 22+400 a km 24+100',
        volumen: 4120,
        unidad: 'm³',
        fotos: 8,
        croquis: true,
      },
      {
        folio: 'GEN-2025-0419',
        conceptoClave: 'A-320',
        descripcion: 'Tendido de tubería tramo 6 sección B',
        volumen: 2180,
        unidad: 'm',
        fotos: 12,
        croquis: true,
      },
      {
        folio: 'GEN-2025-0420',
        conceptoClave: 'A-330',
        descripcion: 'Soldadura de juntas J-1170 a J-1456',
        volumen: 286,
        unidad: 'jta',
        fotos: 6,
        croquis: false,
      },
      {
        folio: 'GEN-2025-0421',
        conceptoClave: 'A-410',
        descripcion: 'Relleno y compactación km 22+400 a km 24+100',
        volumen: 3850,
        unidad: 'm³',
        fotos: 5,
        croquis: true,
      },
    ],
    cfdi: { estado: 'no_generado' },
  },
  {
    id: 'est-005',
    numero: 5,
    folio: 'EST-2025-005',
    periodoInicio: '2025-05-11',
    periodoFin: '2025-05-25',
    estado: 'pendiente_cliente',
    elaboradaPor: 'Ing. C. Vargas',
    autorizacionResidente: { por: 'Ing. Laura Méndez Tovar', fecha: '2025-05-28' },
    evidenciaCliente: null,
    conceptos: [
      {
        clave: 'A-210',
        descripcion: 'Excavación en zanja para tubería 36"',
        unidad: 'm³',
        pu: 285.5,
        contratada: 58000,
        estimadoAnterior: 44000,
        esteperiodo: 4200,
      },
      {
        clave: 'A-320',
        descripcion: 'Suministro y tendido de tubería API 5L X52 36"',
        unidad: 'm',
        pu: 2640,
        contratada: 42000,
        estimadoAnterior: 26800,
        esteperiodo: 2600,
      },
    ],
    deductivas: [],
    generadores: [
      {
        folio: 'GEN-2025-0410',
        conceptoClave: 'A-210',
        descripcion: 'Excavación zanja km 20+100 a km 22+400',
        volumen: 4200,
        unidad: 'm³',
        fotos: 7,
        croquis: true,
      },
      {
        folio: 'GEN-2025-0411',
        conceptoClave: 'A-320',
        descripcion: 'Tendido de tubería tramo 6 sección A',
        volumen: 2600,
        unidad: 'm',
        fotos: 10,
        croquis: true,
      },
    ],
    cfdi: { estado: 'no_generado' },
  },
  {
    id: 'est-004',
    numero: 4,
    folio: 'EST-2025-004',
    periodoInicio: '2025-04-26',
    periodoFin: '2025-05-10',
    estado: 'autorizada_cliente',
    elaboradaPor: 'Ing. C. Vargas',
    autorizacionResidente: { por: 'Ing. Laura Méndez Tovar', fecha: '2025-05-13' },
    evidenciaCliente: {
      archivo: 'Oficio-PEMEX-DG-0442.pdf',
      tipo: 'Oficio',
      cargadoPor: 'Ing. C. Vargas',
      fecha: '2025-05-15',
    },
    conceptos: [
      {
        clave: 'A-210',
        descripcion: 'Excavación en zanja para tubería 36"',
        unidad: 'm³',
        pu: 285.5,
        contratada: 58000,
        estimadoAnterior: 39800,
        esteperiodo: 4200,
      },
      {
        clave: 'A-320',
        descripcion: 'Suministro y tendido de tubería API 5L X52 36"',
        unidad: 'm',
        pu: 2640,
        contratada: 42000,
        estimadoAnterior: 24100,
        esteperiodo: 2700,
      },
    ],
    deductivas: [],
    generadores: [
      {
        folio: 'GEN-2025-0398',
        conceptoClave: 'A-210',
        descripcion: 'Excavación zanja km 18+000 a km 20+100',
        volumen: 4200,
        unidad: 'm³',
        fotos: 9,
        croquis: true,
      },
    ],
    cfdi: { estado: 'no_generado' },
  },
  {
    id: 'est-003',
    numero: 3,
    folio: 'EST-2025-003',
    periodoInicio: '2025-04-11',
    periodoFin: '2025-04-25',
    estado: 'timbrada',
    elaboradaPor: 'Ing. C. Vargas',
    autorizacionResidente: { por: 'Ing. Laura Méndez Tovar', fecha: '2025-04-28' },
    evidenciaCliente: {
      archivo: 'Acta-conciliacion-EST003.pdf',
      tipo: 'Acta',
      cargadoPor: 'Ing. C. Vargas',
      fecha: '2025-04-30',
    },
    conceptos: [
      {
        clave: 'A-210',
        descripcion: 'Excavación en zanja para tubería 36"',
        unidad: 'm³',
        pu: 285.5,
        contratada: 58000,
        estimadoAnterior: 35900,
        esteperiodo: 3900,
      },
      {
        clave: 'A-320',
        descripcion: 'Suministro y tendido de tubería API 5L X52 36"',
        unidad: 'm',
        pu: 2640,
        contratada: 42000,
        estimadoAnterior: 21500,
        esteperiodo: 2600,
      },
    ],
    deductivas: [],
    generadores: [
      {
        folio: 'GEN-2025-0381',
        conceptoClave: 'A-210',
        descripcion: 'Excavación zanja km 15+800 a km 18+000',
        volumen: 3900,
        unidad: 'm³',
        fotos: 8,
        croquis: true,
      },
    ],
    cfdi: {
      estado: 'timbrado',
      uuid: 'A1B2C3D4-5E6F-7890-ABCD-EF1234567890',
      folioFiscal: 'F-1043',
      serie: 'EST',
      fechaTimbrado: '2025-05-02',
      pac: 'Finkok PAC',
    },
  },
  {
    id: 'est-002',
    numero: 2,
    folio: 'EST-2025-002',
    periodoInicio: '2025-03-26',
    periodoFin: '2025-04-10',
    estado: 'facturacion',
    elaboradaPor: 'Ing. C. Vargas',
    autorizacionResidente: { por: 'Ing. Laura Méndez Tovar', fecha: '2025-04-13' },
    evidenciaCliente: {
      archivo: 'Correo-aprobacion-EST002.pdf',
      tipo: 'Correo',
      cargadoPor: 'Ing. C. Vargas',
      fecha: '2025-04-15',
    },
    conceptos: [
      {
        clave: 'A-210',
        descripcion: 'Excavación en zanja para tubería 36"',
        unidad: 'm³',
        pu: 285.5,
        contratada: 58000,
        estimadoAnterior: 32100,
        esteperiodo: 3800,
      },
    ],
    deductivas: [],
    generadores: [
      {
        folio: 'GEN-2025-0364',
        conceptoClave: 'A-210',
        descripcion: 'Excavación zanja km 13+600 a km 15+800',
        volumen: 3800,
        unidad: 'm³',
        fotos: 6,
        croquis: true,
      },
    ],
    cfdi: {
      estado: 'pendiente_timbrado',
      pac: 'Finkok PAC',
      errorPac:
        'Timeout en conexión con el PAC (HTTP 504). El CFDI quedó en cola para reintento automático.',
    },
  },
]

// ─────────────────────────────────────────────────────────────
// Cálculos de una estimación (carátula)
// ─────────────────────────────────────────────────────────────
export type CaratulaCalculo = {
  importeBruto: number
  amortizacion: number
  retencion: number
  deductivasTotal: number
  penalizacionesTotal: number
  subtotal: number
  iva: number
  total: number
}

export function calcularCaratula(e: Estimacion): CaratulaCalculo {
  const importeBruto = e.conceptos.reduce((s, c) => s + importePeriodo(c), 0)
  const amortizacion = (importeBruto * params.pctAmortizacion) / 100
  const retencion = (importeBruto * params.pctRetencion) / 100
  const penalizacionesTotal = e.deductivas
    .filter((d) => d.tipo === 'Penalización')
    .reduce((s, d) => s + d.importe, 0)
  const deductivasTotal = e.deductivas
    .filter((d) => d.tipo === 'Deductiva')
    .reduce((s, d) => s + d.importe, 0)
  const subtotal =
    importeBruto - amortizacion - retencion - penalizacionesTotal - deductivasTotal
  const iva = (subtotal * params.ivaTasa) / 100
  const total = subtotal + iva
  return {
    importeBruto,
    amortizacion,
    retencion,
    deductivasTotal,
    penalizacionesTotal,
    subtotal,
    iva,
    total,
  }
}

export function estimacionTotalFotos(e: Estimacion) {
  return e.generadores.reduce((s, g) => s + g.fotos, 0)
}

// ─────────────────────────────────────────────────────────────
// Etiquetas de estado de flujo
// ─────────────────────────────────────────────────────────────
export const estadoFlujoMeta: Record<
  EstadoFlujo,
  { label: string; tono: 'muted' | 'accent' | 'primary' | 'success' | 'warning' }
> = {
  borrador: { label: 'Borrador', tono: 'muted' },
  revision_residente: { label: 'En revisión · Residente', tono: 'warning' },
  autorizada_residente: { label: 'Autorizada por residente', tono: 'primary' },
  pendiente_cliente: { label: 'Pendiente autorización cliente', tono: 'accent' },
  autorizada_cliente: { label: 'Autorizada por cliente', tono: 'primary' },
  facturacion: { label: 'En facturación', tono: 'accent' },
  timbrada: { label: 'Timbrada', tono: 'success' },
}

export const cfdiMeta: Record<
  EstadoCFDI,
  { label: string; tono: 'muted' | 'accent' | 'success' | 'destructive' | 'warning' }
> = {
  no_generado: { label: 'CFDI no generado', tono: 'muted' },
  pendiente_timbrado: { label: 'Pendiente de timbrado', tono: 'warning' },
  timbrado: { label: 'Timbrado', tono: 'success' },
  cancelado: { label: 'Cancelado', tono: 'destructive' },
}

// La facturación (CFDI) sólo se habilita tras autorización del cliente
export function puedeFacturar(e: Estimacion): boolean {
  return (
    e.estado === 'autorizada_cliente' ||
    e.estado === 'facturacion' ||
    e.estado === 'timbrada'
  )
}
