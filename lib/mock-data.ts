// Datos de ejemplo realistas para la Plataforma DEMASBE
// Empresa: DEMASBE Ingeniería y Construcción (Villahermosa, Tabasco)

export type Empresa = {
  id: string
  nombre: string
}

export type Obra = {
  id: string
  nombre: string
  cliente: string
  ubicacion: string
  region: string
  estatus: 'En ejecución' | 'Por iniciar' | 'Suspendida' | 'Cerrada'
  avanceFisico: number
  avanceFinanciero: number
  presupuesto: number
  estimado: number
  facturado: number
  inicio: string
  fin: string
}

export const empresas: Empresa[] = [
  { id: 'demasbe', nombre: 'DEMASBE Ingeniería y Construcción' },
  { id: 'demasbe-energia', nombre: 'DEMASBE Energía S.A. de C.V.' },
  { id: 'demasbe-montajes', nombre: 'DEMASBE Montajes Industriales' },
]

export const regiones = [
  'Todas',
  'Tabasco',
  'Campeche',
  'Veracruz',
  'Chiapas',
]

export const periodos = [
  'Este mes',
  'Último trimestre',
  'Año en curso',
  'Acumulado',
]

export const obras: Obra[] = [
  {
    id: 'obra-001',
    nombre: 'Rehabilitación Ducto 36" Cactus–Nuevo PEMEX',
    cliente: 'PEMEX Transformación Industrial',
    ubicacion: 'Reforma, Chiapas',
    region: 'Chiapas',
    estatus: 'En ejecución',
    avanceFisico: 78,
    avanceFinanciero: 71,
    presupuesto: 8_450_000,
    estimado: 6_000_000,
    facturado: 5_420_000,
    inicio: '15/01/2025',
    fin: '30/09/2025',
  },
  {
    id: 'obra-002',
    nombre: 'Plataforma Industrial Compresión Atasta',
    cliente: 'PEMEX Exploración y Producción',
    ubicacion: 'Atasta, Campeche',
    region: 'Campeche',
    estatus: 'En ejecución',
    avanceFisico: 54,
    avanceFinanciero: 49,
    presupuesto: 7_280_000,
    estimado: 3_560_000,
    facturado: 3_320_000,
    inicio: '03/03/2025',
    fin: '20/12/2025',
  },
  {
    id: 'obra-003',
    nombre: 'Subestación Eléctrica 115 kV Dos Bocas',
    cliente: 'Comisión Federal de Electricidad',
    ubicacion: 'Paraíso, Tabasco',
    region: 'Tabasco',
    estatus: 'En ejecución',
    avanceFisico: 62,
    avanceFinanciero: 66,
    presupuesto: 4_820_000,
    estimado: 3_180_000,
    facturado: 2_510_000,
    inicio: '10/02/2025',
    fin: '15/08/2025',
  },
  {
    id: 'obra-004',
    nombre: 'Estructura Metálica Rack de Tuberías Refinería',
    cliente: 'PEMEX Logística',
    ubicacion: 'Dos Bocas, Tabasco',
    region: 'Tabasco',
    estatus: 'En ejecución',
    avanceFisico: 41,
    avanceFinanciero: 38,
    presupuesto: 3_640_000,
    estimado: 1_380_000,
    facturado: 1_180_000,
    inicio: '22/04/2025',
    fin: '30/11/2025',
  },
  {
    id: 'obra-005',
    nombre: 'Obra Civil Patio de Maniobras Coatzacoalcos',
    cliente: 'CFE Generación VI',
    ubicacion: 'Coatzacoalcos, Veracruz',
    region: 'Veracruz',
    estatus: 'Por iniciar',
    avanceFisico: 4,
    avanceFinanciero: 2,
    presupuesto: 2_490_000,
    estimado: 110_000,
    facturado: 0,
    inicio: '02/07/2025',
    fin: '28/02/2026',
  },
  {
    id: 'obra-006',
    nombre: 'Interconexión Ducto 24" Terminal Marítima',
    cliente: 'PEMEX Transformación Industrial',
    ubicacion: 'Cd. del Carmen, Campeche',
    region: 'Campeche',
    estatus: 'En ejecución',
    avanceFisico: 88,
    avanceFinanciero: 84,
    presupuesto: 5_210_000,
    estimado: 4_480_000,
    facturado: 4_380_000,
    inicio: '05/11/2024',
    fin: '30/06/2025',
  },
  {
    id: 'obra-007',
    nombre: 'Tanque de Almacenamiento API-650 20,000 bbl',
    cliente: 'PEMEX Logística',
    ubicacion: 'Villahermosa, Tabasco',
    region: 'Tabasco',
    estatus: 'Suspendida',
    avanceFisico: 33,
    avanceFinanciero: 35,
    presupuesto: 3_730_000,
    estimado: 1_240_000,
    facturado: 1_180_000,
    inicio: '18/12/2024',
    fin: '15/10/2025',
  },
]

// KPIs agregados de Dirección
export const kpis = {
  obrasActivas: obras.filter((o) => o.estatus === 'En ejecución').length,
  avanceFisicoPromedio: Math.round(
    obras
      .filter((o) => o.estatus === 'En ejecución')
      .reduce((a, o) => a + o.avanceFisico, 0) /
      obras.filter((o) => o.estatus === 'En ejecución').length,
  ),
  montoContratado: obras.reduce((a, o) => a + o.presupuesto, 0),
  montoEstimado: obras.reduce((a, o) => a + o.estimado, 0),
  montoFacturado: obras.reduce((a, o) => a + o.facturado, 0),
  margenEstimado: 14.6,
  flujoMes: 1_840_000,
}

// Curva S por obra: programado vs real vs estimado (acumulado %)
export const curvaSPorObra: Record<
  string,
  { mes: string; programado: number; real: number; estimado: number }[]
> = {
  'obra-001': [
    { mes: 'Ene', programado: 8, real: 6, estimado: 5 },
    { mes: 'Feb', programado: 20, real: 18, estimado: 16 },
    { mes: 'Mar', programado: 34, real: 31, estimado: 29 },
    { mes: 'Abr', programado: 48, real: 45, estimado: 42 },
    { mes: 'May', programado: 62, real: 60, estimado: 56 },
    { mes: 'Jun', programado: 74, real: 78, estimado: 71 },
  ],
  'obra-002': [
    { mes: 'Ene', programado: 0, real: 0, estimado: 0 },
    { mes: 'Feb', programado: 6, real: 5, estimado: 4 },
    { mes: 'Mar', programado: 18, real: 15, estimado: 13 },
    { mes: 'Abr', programado: 31, real: 28, estimado: 25 },
    { mes: 'May', programado: 45, real: 42, estimado: 38 },
    { mes: 'Jun', programado: 58, real: 54, estimado: 49 },
  ],
  'obra-003': [
    { mes: 'Ene', programado: 4, real: 3, estimado: 3 },
    { mes: 'Feb', programado: 16, real: 14, estimado: 15 },
    { mes: 'Mar', programado: 30, real: 28, estimado: 30 },
    { mes: 'Abr', programado: 44, real: 43, estimado: 46 },
    { mes: 'May', programado: 56, real: 55, estimado: 58 },
    { mes: 'Jun', programado: 66, real: 62, estimado: 66 },
  ],
  'obra-006': [
    { mes: 'Ene', programado: 42, real: 40, estimado: 38 },
    { mes: 'Feb', programado: 55, real: 53, estimado: 50 },
    { mes: 'Mar', programado: 67, real: 65, estimado: 62 },
    { mes: 'Abr', programado: 78, real: 76, estimado: 73 },
    { mes: 'May', programado: 85, real: 84, estimado: 80 },
    { mes: 'Jun', programado: 92, real: 88, estimado: 84 },
  ],
}

// Ingresos / flujo de efectivo últimos 6 meses (MXN)
export const flujoMensual = [
  { mes: 'Ene', ingresos: 1_120_000, egresos: 940_000 },
  { mes: 'Feb', ingresos: 1_470_000, egresos: 1_210_000 },
  { mes: 'Mar', ingresos: 1_390_000, egresos: 1_330_000 },
  { mes: 'Abr', ingresos: 1_840_000, egresos: 1_490_000 },
  { mes: 'May', ingresos: 1_680_000, egresos: 1_520_000 },
  { mes: 'Jun', ingresos: 1_910_000, egresos: 1_540_000 },
]

export type Alerta = {
  id: string
  tipo: 'estimacion' | 'cfdi' | 'sspa' | 'soldador' | 'colada'
  titulo: string
  detalle: string
  obra: string
  severidad: 'alta' | 'media' | 'baja'
}

export const alertas: Alerta[] = [
  {
    id: 'al-1',
    tipo: 'estimacion',
    titulo: '3 estimaciones por autorizar',
    detalle: 'Estimación #14 ducto 36" por $0.6M MDP',
    obra: 'Ducto 36" Cactus',
    severidad: 'alta',
  },
  {
    id: 'al-2',
    tipo: 'cfdi',
    titulo: '5 CFDI pendientes de timbrar',
    detalle: 'Vencen el 30/06/2025',
    obra: 'Plataforma Atasta',
    severidad: 'alta',
  },
  {
    id: 'al-3',
    tipo: 'sspa',
    titulo: '2 permisos SSPA por vencer',
    detalle: 'Permiso de trabajo en caliente vence en 3 días',
    obra: 'Rack de Tuberías',
    severidad: 'media',
  },
  {
    id: 'al-4',
    tipo: 'soldador',
    titulo: '4 certificaciones de soldadores por vencer',
    detalle: 'WPS API 1104 vence 15/07/2025',
    obra: 'Interconexión 24"',
    severidad: 'media',
  },
  {
    id: 'al-5',
    tipo: 'colada',
    titulo: '1 material sin certificado de colada',
    detalle: 'Tubería ASTM A106 Gr.B lote L-2291',
    obra: 'Plataforma Atasta',
    severidad: 'baja',
  },
]

// Formato moneda MXN
export function formatMXN(value: number, compact = false): string {
  if (compact) {
    // Notación compacta: $184.5 M en lugar de $184,520,000 — con espacio antes del sufijo
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value)
  }
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    notation: 'standard',
    maximumFractionDigits: 0,
  }).format(value)
}

export function desviacion(o: Obra): {
  valor: number
  estado: 'success' | 'warning' | 'destructive'
} {
  const valor = o.avanceFisico - o.avanceFinanciero
  const abs = Math.abs(valor)
  const estado = abs <= 4 ? 'success' : abs <= 10 ? 'warning' : 'destructive'
  return { valor, estado }
}
