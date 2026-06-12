import { formatMXN } from '@/lib/mock-data'

export { formatMXN }

// ─────────────────────────────────────────────────────────────
// CRM · Clientes / Prospectos
// ─────────────────────────────────────────────────────────────
export type ClasificacionCliente = 'Cliente' | 'Prospecto' | 'Inactivo'

export type Cliente = {
  id: string
  razonSocial: string
  rfc: string
  contacto: string
  cargo: string
  email: string
  telefono: string
  clasificacion: ClasificacionCliente
  sector: string
  licitaciones: number
}

export const clientes: Cliente[] = [
  {
    id: 'cli-001',
    razonSocial: 'Petróleos Mexicanos (PEMEX)',
    rfc: 'PEP-810101-AB1',
    contacto: 'Ing. Margarita Solís',
    cargo: 'Gerente de Proyectos',
    email: 'm.solis@pemex.mx',
    telefono: '993 312 4500',
    clasificacion: 'Cliente',
    sector: 'Petróleo y Gas',
    licitaciones: 6,
  },
  {
    id: 'cli-002',
    razonSocial: 'Comisión Federal de Electricidad',
    rfc: 'CFE-370814-QI0',
    contacto: 'Lic. Roberto Méndez',
    cargo: 'Jefe de Adquisiciones',
    email: 'r.mendez@cfe.mx',
    telefono: '55 5229 4400',
    clasificacion: 'Cliente',
    sector: 'Energía Eléctrica',
    licitaciones: 4,
  },
  {
    id: 'cli-003',
    razonSocial: 'Grupo Constructor del Sureste S.A. de C.V.',
    rfc: 'GCS-050620-7Y3',
    contacto: 'Arq. Daniela Ferrer',
    cargo: 'Directora de Operaciones',
    email: 'd.ferrer@gcsureste.com',
    telefono: '981 116 7820',
    clasificacion: 'Cliente',
    sector: 'Construcción',
    licitaciones: 3,
  },
  {
    id: 'cli-004',
    razonSocial: 'Secretaría de Infraestructura del Estado',
    rfc: 'SIE-021115-DE4',
    contacto: 'Ing. Hugo Palafox',
    cargo: 'Coordinador de Obra Pública',
    email: 'h.palafox@infra.gob.mx',
    telefono: '993 310 9090',
    clasificacion: 'Prospecto',
    sector: 'Gobierno',
    licitaciones: 2,
  },
  {
    id: 'cli-005',
    razonSocial: 'Operadora Industrial del Golfo S.A.',
    rfc: 'OIG-140322-LM8',
    contacto: 'Ing. Patricia Lugo',
    cargo: 'Gerente de Compras',
    email: 'p.lugo@oigolfo.com',
    telefono: '938 124 5567',
    clasificacion: 'Prospecto',
    sector: 'Industrial',
    licitaciones: 1,
  },
  {
    id: 'cli-006',
    razonSocial: 'Transportadora de Gas Natural del Bajío',
    rfc: 'TGN-160708-RT2',
    contacto: 'Lic. Andrés Quiroz',
    cargo: 'Director Comercial',
    email: 'a.quiroz@tgnbajio.mx',
    telefono: '442 290 1180',
    clasificacion: 'Inactivo',
    sector: 'Petróleo y Gas',
    licitaciones: 2,
  },
]

// ─────────────────────────────────────────────────────────────
// Licitaciones
// ─────────────────────────────────────────────────────────────
export type EstatusLicitacion = 'En proceso' | 'Ganada' | 'Perdida'

export type DocumentoLic = {
  nombre: string
  tipo: 'Técnica' | 'Económica' | 'Legal'
  tamano: string
  fecha: string
}

export type Garantia = {
  tipo: string
  afianzadora: string
  monto: number
  vigencia: string
  estatus: 'Vigente' | 'Por emitir' | 'Vencida'
}

export type Licitacion = {
  id: string
  numero: string
  cliente: string
  clienteId: string
  obra: string
  modalidad: string
  ubicacion: string
  publicacion: string
  presentacion: string
  fallo: string
  estatus: EstatusLicitacion
  monto: number
  responsable: string
  documentos: DocumentoLic[]
  garantias: Garantia[]
  // propuesta técnica/económica
  partidas: { concepto: string; importe: number }[]
}

export const licitaciones: Licitacion[] = [
  {
    id: 'lic-001',
    numero: 'LPN-2025-018',
    cliente: 'Petróleos Mexicanos (PEMEX)',
    clienteId: 'cli-001',
    obra: 'Construcción de ducto 36" Cactus–Nuevo PEMEX',
    modalidad: 'Licitación Pública Nacional',
    ubicacion: 'Reforma, Chiapas',
    publicacion: '2025-03-04',
    presentacion: '2025-04-02',
    fallo: '2025-04-18',
    estatus: 'Ganada',
    monto: 8_450_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '4.2 MB', fecha: '2025-03-28' },
      { nombre: 'Propuesta Económica.xlsx', tipo: 'Económica', tamano: '880 KB', fecha: '2025-03-29' },
      { nombre: 'Acta Constitutiva.pdf', tipo: 'Legal', tamano: '2.1 MB', fecha: '2025-03-20' },
    ],
    garantias: [
      { tipo: 'Seriedad de propuesta', afianzadora: 'Afianzadora Aserta', monto: 422_500, vigencia: '2025-06-30', estatus: 'Vigente' },
      { tipo: 'Cumplimiento de contrato', afianzadora: 'Afianzadora Aserta', monto: 845_000, vigencia: '2026-04-30', estatus: 'Vigente' },
    ],
    partidas: [
      { concepto: 'Suministro de tubería API 5L X52', importe: 3_120_000 },
      { concepto: 'Soldadura y montaje', importe: 2_480_000 },
      { concepto: 'Obra civil y derecho de vía', importe: 1_650_000 },
      { concepto: 'Pruebas, indirectos y utilidad', importe: 1_200_000 },
    ],
  },
  {
    id: 'lic-002',
    numero: 'LPI-2025-007',
    cliente: 'Comisión Federal de Electricidad',
    clienteId: 'cli-002',
    obra: 'Subestación eléctrica encapsulada 115 kV',
    modalidad: 'Licitación Pública Internacional',
    ubicacion: 'Villahermosa, Tabasco',
    publicacion: '2025-04-10',
    presentacion: '2025-05-12',
    fallo: '2025-05-30',
    estatus: 'En proceso',
    monto: 7_280_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '6.8 MB', fecha: '2025-05-08' },
      { nombre: 'Propuesta Económica.xlsx', tipo: 'Económica', tamano: '1.1 MB', fecha: '2025-05-09' },
    ],
    garantias: [
      { tipo: 'Seriedad de propuesta', afianzadora: 'Fianzas Atlas', monto: 364_000, vigencia: '2025-07-15', estatus: 'Vigente' },
      { tipo: 'Cumplimiento de contrato', afianzadora: 'Fianzas Atlas', monto: 728_000, vigencia: '2026-05-30', estatus: 'Por emitir' },
    ],
    partidas: [
      { concepto: 'Equipo encapsulado GIS 115 kV', importe: 3_640_000 },
      { concepto: 'Obra civil y cimentaciones', importe: 1_820_000 },
      { concepto: 'Montaje electromecánico', importe: 1_092_000 },
      { concepto: 'Pruebas, indirectos y utilidad', importe: 728_000 },
    ],
  },
  {
    id: 'lic-003',
    numero: 'INV-2025-031',
    cliente: 'Grupo Constructor del Sureste S.A. de C.V.',
    clienteId: 'cli-003',
    obra: 'Rack de tuberías de proceso planta Atasta',
    modalidad: 'Invitación a 3',
    ubicacion: 'Carmen, Campeche',
    publicacion: '2025-05-02',
    presentacion: '2025-05-20',
    fallo: '2025-06-04',
    estatus: 'En proceso',
    monto: 4_820_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '3.4 MB', fecha: '2025-05-16' },
      { nombre: 'Propuesta Económica.xlsx', tipo: 'Económica', tamano: '720 KB', fecha: '2025-05-17' },
    ],
    garantias: [
      { tipo: 'Seriedad de propuesta', afianzadora: 'Afianzadora Aserta', monto: 241_000, vigencia: '2025-07-31', estatus: 'Vigente' },
    ],
    partidas: [
      { concepto: 'Estructura metálica y soportería', importe: 2_180_000 },
      { concepto: 'Tubería de proceso y accesorios', importe: 1_550_000 },
      { concepto: 'Pintura y protección anticorrosiva', importe: 620_000 },
      { concepto: 'Indirectos y utilidad', importe: 470_000 },
    ],
  },
  {
    id: 'lic-004',
    numero: 'LPN-2025-009',
    cliente: 'Secretaría de Infraestructura del Estado',
    clienteId: 'cli-004',
    obra: 'Rehabilitación de camino rural km 0+000 al 12+400',
    modalidad: 'Licitación Pública Nacional',
    ubicacion: 'Macuspana, Tabasco',
    publicacion: '2025-02-12',
    presentacion: '2025-03-10',
    fallo: '2025-03-26',
    estatus: 'Perdida',
    monto: 3_640_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '2.9 MB', fecha: '2025-03-06' },
      { nombre: 'Propuesta Económica.xlsx', tipo: 'Económica', tamano: '640 KB', fecha: '2025-03-07' },
    ],
    garantias: [
      { tipo: 'Seriedad de propuesta', afianzadora: 'Fianzas Atlas', monto: 182_000, vigencia: '2025-05-26', estatus: 'Vencida' },
    ],
    partidas: [
      { concepto: 'Terracerías y subrasante', importe: 1_460_000 },
      { concepto: 'Pavimento asfáltico', importe: 1_280_000 },
      { concepto: 'Obras de drenaje', importe: 540_000 },
      { concepto: 'Indirectos y utilidad', importe: 360_000 },
    ],
  },
  {
    id: 'lic-005',
    numero: 'INV-2025-044',
    cliente: 'Operadora Industrial del Golfo S.A.',
    clienteId: 'cli-005',
    obra: 'Interconexión de tubería 24" en patio de tanques',
    modalidad: 'Invitación a 3',
    ubicacion: 'Dos Bocas, Tabasco',
    publicacion: '2025-05-19',
    presentacion: '2025-06-09',
    fallo: '2025-06-23',
    estatus: 'En proceso',
    monto: 3_730_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '3.1 MB', fecha: '2025-06-05' },
    ],
    garantias: [
      { tipo: 'Seriedad de propuesta', afianzadora: 'Afianzadora Aserta', monto: 186_500, vigencia: '2025-08-23', estatus: 'Por emitir' },
    ],
    partidas: [
      { concepto: 'Suministro de tubería y accesorios', importe: 1_640_000 },
      { concepto: 'Soldadura y pruebas no destructivas', importe: 1_120_000 },
      { concepto: 'Obra civil', importe: 560_000 },
      { concepto: 'Indirectos y utilidad', importe: 410_000 },
    ],
  },
  {
    id: 'lic-006',
    numero: 'LPN-2024-052',
    cliente: 'Petróleos Mexicanos (PEMEX)',
    clienteId: 'cli-001',
    obra: 'Mantenimiento de plataforma marina Atasta',
    modalidad: 'Licitación Pública Nacional',
    ubicacion: 'Sonda de Campeche',
    publicacion: '2024-11-08',
    presentacion: '2024-12-05',
    fallo: '2024-12-19',
    estatus: 'Ganada',
    monto: 5_210_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '5.5 MB', fecha: '2024-12-01' },
      { nombre: 'Propuesta Económica.xlsx', tipo: 'Económica', tamano: '960 KB', fecha: '2024-12-02' },
      { nombre: 'Contrato adjudicado.pdf', tipo: 'Legal', tamano: '3.0 MB', fecha: '2024-12-20' },
    ],
    garantias: [
      { tipo: 'Cumplimiento de contrato', afianzadora: 'Fianzas Atlas', monto: 521_000, vigencia: '2025-12-19', estatus: 'Vigente' },
      { tipo: 'Vicios ocultos', afianzadora: 'Fianzas Atlas', monto: 260_500, vigencia: '2026-06-19', estatus: 'Vigente' },
    ],
    partidas: [
      { concepto: 'Andamiaje y accesos', importe: 1_040_000 },
      { concepto: 'Reparación estructural', importe: 2_280_000 },
      { concepto: 'Recubrimientos marinos', importe: 1_150_000 },
      { concepto: 'Indirectos y utilidad', importe: 740_000 },
    ],
  },
  {
    id: 'lic-007',
    numero: 'INV-2024-038',
    cliente: 'Transportadora de Gas Natural del Bajío',
    clienteId: 'cli-006',
    obra: 'Estación de regulación y medición de gas',
    modalidad: 'Invitación a 3',
    ubicacion: 'El Marqués, Querétaro',
    publicacion: '2024-09-16',
    presentacion: '2024-10-04',
    fallo: '2024-10-21',
    estatus: 'Perdida',
    monto: 2_490_000,
    responsable: 'Leisdy Gone',
    documentos: [
      { nombre: 'Propuesta Técnica.pdf', tipo: 'Técnica', tamano: '2.4 MB', fecha: '2024-09-30' },
    ],
    garantias: [],
    partidas: [
      { concepto: 'Skid de regulación', importe: 1_240_000 },
      { concepto: 'Obra civil y caseta', importe: 680_000 },
      { concepto: 'Instrumentación y control', importe: 360_000 },
      { concepto: 'Indirectos y utilidad', importe: 210_000 },
    ],
  },
]

export function getLicitacion(id: string) {
  return licitaciones.find((l) => l.id === id)
}

// Tablero histórico de adjudicación
export function licitacionesStats() {
  const ganadas = licitaciones.filter((l) => l.estatus === 'Ganada')
  const perdidas = licitaciones.filter((l) => l.estatus === 'Perdida')
  const enProceso = licitaciones.filter((l) => l.estatus === 'En proceso')
  const resueltas = ganadas.length + perdidas.length
  const tasaAdjudicacion = resueltas
    ? Math.round((ganadas.length / resueltas) * 100)
    : 0
  return {
    ganadas: ganadas.length,
    perdidas: perdidas.length,
    enProceso: enProceso.length,
    tasaAdjudicacion,
    montoGanado: ganadas.reduce((a, l) => a + l.monto, 0),
    montoPerdido: perdidas.reduce((a, l) => a + l.monto, 0),
    montoEnProceso: enProceso.reduce((a, l) => a + l.monto, 0),
  }
}
