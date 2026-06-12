import { fmt2, fmtPct, fmtFecha, fmtFechaLarga } from '@/lib/control-obra-data'

export { fmt2, fmtPct, fmtFecha, fmtFechaLarga }

// Proyectos / obras (referencia ligera)
export const proyectosQC: Record<string, { nombre: string; codigo: string }> = {
  'pr-1': { nombre: 'Gasoducto Ramal Norte 36"', codigo: 'OB-2401' },
  'pr-2': { nombre: 'PTAR Atasta Fase II', codigo: 'OB-2402' },
  'pr-3': { nombre: 'Plataforma Atasta', codigo: 'OB-2403' },
}
export function proyectoQCDe(id?: string) {
  return id ? proyectosQC[id] : undefined
}

// ─────────────────────────────────────────────────────────────
// 1) Planes de inspección y pruebas (ITP / PIP)
// ─────────────────────────────────────────────────────────────
// Punto de intervención: H=Hold, W=Witness, R=Review, M=Monitor
export type PuntoIntervencion = 'H' | 'W' | 'R' | 'M'
export type ResponsableITP = 'contratista' | 'cliente' | 'tercero' | 'autoridad'
export type EstadoActividad = 'aprobado' | 'pendiente' | 'en_proceso' | 'rechazado' | 'n_a'

export const puntoMeta: Record<PuntoIntervencion, { label: string; tono: string }> = {
  H: { label: 'Hold (H)', tono: 'destructive' },
  W: { label: 'Witness (W)', tono: 'warning' },
  R: { label: 'Review (R)', tono: 'accent' },
  M: { label: 'Monitor (M)', tono: 'muted' },
}

export const estadoActividadMeta: Record<EstadoActividad, { label: string; tono: string }> = {
  aprobado: { label: 'Aprobado', tono: 'success' },
  pendiente: { label: 'Pendiente', tono: 'muted' },
  en_proceso: { label: 'En proceso', tono: 'warning' },
  rechazado: { label: 'Rechazado', tono: 'destructive' },
  n_a: { label: 'N/A', tono: 'muted' },
}

export type ActividadITP = {
  num: string
  actividad: string
  norma: string
  criterio: string
  registro: string
  contratista: PuntoIntervencion
  cliente: PuntoIntervencion
  tercero: PuntoIntervencion
  estado: EstadoActividad
}

export type PlanITP = {
  id: string
  codigo: string
  rev: string
  titulo: string
  proyectoId: string
  disciplina: string
  estado: 'aprobado' | 'en_revision' | 'borrador'
  fecha: string
  actividades: ActividadITP[]
}

export const planesITP: PlanITP[] = [
  {
    id: 'itp-1',
    codigo: 'ITP-OB2401-PIP-001',
    rev: 'B',
    titulo: 'Fabricación y montaje de tubería de proceso 36"',
    proyectoId: 'pr-1',
    disciplina: 'Tubería / Piping',
    estado: 'aprobado',
    fecha: '2026-02-14',
    actividades: [
      { num: '1.0', actividad: 'Recepción de material y revisión de certificados (MTR)', norma: 'API 5L / ASME B31.8', criterio: 'Colada trazable, cert. 3.1 EN 10204', registro: 'Reg. recepción', contratista: 'H', cliente: 'R', tercero: 'M', estado: 'aprobado' },
      { num: '2.0', actividad: 'Calificación de WPS / PQR', norma: 'ASME IX', criterio: 'WPS soportado por PQR', registro: 'WPS/PQR', contratista: 'H', cliente: 'R', tercero: 'R', estado: 'aprobado' },
      { num: '3.0', actividad: 'Calificación de soldadores (WPQ)', norma: 'ASME IX', criterio: 'Vigencia ≤ 6 meses', registro: 'WPQ', contratista: 'H', cliente: 'W', tercero: 'M', estado: 'aprobado' },
      { num: '4.0', actividad: 'Armado y presentación de junta (fit-up)', norma: 'ASME B31.8', criterio: 'Hi-Lo ≤ 1.6 mm', registro: 'Reg. fit-up', contratista: 'H', cliente: 'W', tercero: 'M', estado: 'en_proceso' },
      { num: '5.0', actividad: 'Inspección visual de soldadura (VT)', norma: 'AWS D1.1 / ASME IX', criterio: 'Sin defectos superficiales', registro: 'Reporte VT', contratista: 'H', cliente: 'W', tercero: 'R', estado: 'en_proceso' },
      { num: '6.0', actividad: 'Ensayo radiográfico (RT) 10%', norma: 'ASME V Art. 2', criterio: 'Aceptación B31.8', registro: 'Película + reporte', contratista: 'R', cliente: 'H', tercero: 'H', estado: 'pendiente' },
      { num: '7.0', actividad: 'Prueba hidrostática', norma: 'ASME B31.8', criterio: '1.25 × P diseño, 4 h', registro: 'Carta de presión', contratista: 'R', cliente: 'H', tercero: 'W', estado: 'pendiente' },
      { num: '8.0', actividad: 'Recubrimiento y espesor de película (DFT)', norma: 'SSPC-PA2', criterio: 'DFT 350–450 µm', registro: 'Reporte DFT', contratista: 'H', cliente: 'W', tercero: 'M', estado: 'pendiente' },
    ],
  },
  {
    id: 'itp-2',
    codigo: 'ITP-OB2403-STR-002',
    rev: 'A',
    titulo: 'Fabricación de estructura metálica – plataforma',
    proyectoId: 'pr-3',
    disciplina: 'Estructural / Welding',
    estado: 'en_revision',
    fecha: '2026-04-02',
    actividades: [
      { num: '1.0', actividad: 'Recepción de placa y perfiles (MTR)', norma: 'ASTM A36 / A992', criterio: 'Cert. 3.1, trazabilidad por colada', registro: 'Reg. recepción', contratista: 'H', cliente: 'R', tercero: 'M', estado: 'aprobado' },
      { num: '2.0', actividad: 'Habilitado y dimensional', norma: 'AWS D1.1', criterio: 'Tolerancia ± 3 mm', registro: 'Reporte dimensional', contratista: 'H', cliente: 'M', tercero: 'M', estado: 'aprobado' },
      { num: '3.0', actividad: 'Soldadura estructural', norma: 'AWS D1.1', criterio: 'WPS calificado', registro: 'Mapa de juntas', contratista: 'H', cliente: 'W', tercero: 'R', estado: 'en_proceso' },
      { num: '4.0', actividad: 'Inspección por ultrasonido (UT)', norma: 'AWS D1.1 Anexo', criterio: 'Sin discontinuidades rechazables', registro: 'Reporte UT', contratista: 'R', cliente: 'H', tercero: 'H', estado: 'pendiente' },
      { num: '5.0', actividad: 'Liberación dimensional final', norma: 'AWS D1.1', criterio: 'Plano As-built', registro: 'Reporte', contratista: 'H', cliente: 'W', tercero: 'M', estado: 'pendiente' },
    ],
  },
]

export function resumenITP(plan: PlanITP) {
  const total = plan.actividades.length
  const aprobado = plan.actividades.filter((a) => a.estado === 'aprobado').length
  const enProceso = plan.actividades.filter((a) => a.estado === 'en_proceso').length
  const holds = plan.actividades.filter((a) => a.cliente === 'H' || a.tercero === 'H').length
  return { total, aprobado, enProceso, holds, avance: total ? (aprobado / total) * 100 : 0 }
}

// ─────────────────────────────────────────────────────────────
// 2) Control de soldadura: mapa de juntas
// ─────────────────────────────────────────────────────────────
export type EstadoJunta =
  | 'pendiente'
  | 'armada'
  | 'soldada'
  | 'inspeccionada'
  | 'aceptada'
  | 'reparacion'
  | 'rechazada'

export const estadoJuntaMeta: Record<EstadoJunta, { label: string; tono: string }> = {
  pendiente: { label: 'Pendiente', tono: 'muted' },
  armada: { label: 'Armada (fit-up)', tono: 'accent' },
  soldada: { label: 'Soldada', tono: 'primary' },
  inspeccionada: { label: 'Inspeccionada', tono: 'warning' },
  aceptada: { label: 'Aceptada', tono: 'success' },
  reparacion: { label: 'En reparación', tono: 'warning' },
  rechazada: { label: 'Rechazada', tono: 'destructive' },
}

export type Junta = {
  id: string
  num: string
  proyectoId: string
  linea: string
  diametro: string
  espesor: string
  wps: string
  soldador: string
  soldadorId: string
  coladaId: string
  ndt: ('RT' | 'UT' | 'PT' | 'MT' | 'VT')[]
  fecha: string
  estado: EstadoJunta
}

export const juntas: Junta[] = [
  { id: 'j-1', num: 'FW-001', proyectoId: 'pr-1', linea: 'LP-3601', diametro: '36"', espesor: '12.7 mm', wps: 'WPS-001', soldador: 'J. Ramírez', soldadorId: 'SOL-014', coladaId: 'HT-88231', ndt: ['VT', 'RT'], fecha: '2026-05-12', estado: 'aceptada' },
  { id: 'j-2', num: 'FW-002', proyectoId: 'pr-1', linea: 'LP-3601', diametro: '36"', espesor: '12.7 mm', wps: 'WPS-001', soldador: 'J. Ramírez', soldadorId: 'SOL-014', coladaId: 'HT-88231', ndt: ['VT', 'RT'], fecha: '2026-05-13', estado: 'aceptada' },
  { id: 'j-3', num: 'FW-003', proyectoId: 'pr-1', linea: 'LP-3601', diametro: '36"', espesor: '12.7 mm', wps: 'WPS-001', soldador: 'M. Tovar', soldadorId: 'SOL-021', coladaId: 'HT-88245', ndt: ['VT', 'RT'], fecha: '2026-05-15', estado: 'reparacion' },
  { id: 'j-4', num: 'FW-004', proyectoId: 'pr-1', linea: 'LP-3602', diametro: '36"', espesor: '12.7 mm', wps: 'WPS-001', soldador: 'M. Tovar', soldadorId: 'SOL-021', coladaId: 'HT-88245', ndt: ['VT'], fecha: '2026-05-18', estado: 'soldada' },
  { id: 'j-5', num: 'FW-005', proyectoId: 'pr-1', linea: 'LP-3602', diametro: '36"', espesor: '12.7 mm', wps: 'WPS-002', soldador: 'R. Pérez', soldadorId: 'SOL-008', coladaId: 'HT-88260', ndt: ['VT', 'UT'], fecha: '2026-05-20', estado: 'inspeccionada' },
  { id: 'j-6', num: 'FW-006', proyectoId: 'pr-1', linea: 'LP-3602', diametro: '36"', espesor: '12.7 mm', wps: 'WPS-002', soldador: 'R. Pérez', soldadorId: 'SOL-008', coladaId: 'HT-88260', ndt: [], fecha: '2026-05-22', estado: 'armada' },
  { id: 'j-7', num: 'SW-101', proyectoId: 'pr-3', linea: 'EST-N1', diametro: 'PL 16mm', espesor: '16 mm', wps: 'WPS-105', soldador: 'A. Gómez', soldadorId: 'SOL-033', coladaId: 'HT-77120', ndt: ['VT', 'UT'], fecha: '2026-05-24', estado: 'aceptada' },
  { id: 'j-8', num: 'SW-102', proyectoId: 'pr-3', linea: 'EST-N1', diametro: 'PL 16mm', espesor: '16 mm', wps: 'WPS-105', soldador: 'A. Gómez', soldadorId: 'SOL-033', coladaId: 'HT-77120', ndt: ['VT'], fecha: '2026-05-26', estado: 'pendiente' },
]

export function resumenJuntas(pid?: string) {
  const j = pid ? juntas.filter((x) => x.proyectoId === pid) : juntas
  const total = j.length
  const aceptadas = j.filter((x) => x.estado === 'aceptada').length
  const reparacion = j.filter((x) => x.estado === 'reparacion' || x.estado === 'rechazada').length
  const soldadas = j.filter((x) => ['soldada', 'inspeccionada', 'aceptada', 'reparacion'].includes(x.estado)).length
  // % reparación (reparation rate) sobre soldadas
  const tasaReparacion = soldadas ? (reparacion / soldadas) * 100 : 0
  return { total, aceptadas, reparacion, soldadas, tasaReparacion }
}

// ─────────────────────────────────────────────────────────────
// Soldadores calificados (WPQ) + WPS/PQR
// ─────────────────────────────────────────────────────────────
export type EstadoVigencia = 'vigente' | 'por_vencer' | 'vencida'

export function diasParaVencer(fechaISO: string) {
  const hoy = new Date('2026-06-11')
  const f = new Date(fechaISO)
  return Math.round((f.getTime() - hoy.getTime()) / 86_400_000)
}
export function estadoVigencia(fechaISO: string): EstadoVigencia {
  const d = diasParaVencer(fechaISO)
  if (d < 0) return 'vencida'
  if (d <= 15) return 'por_vencer'
  return 'vigente'
}
export const vigenciaMeta: Record<EstadoVigencia, { label: string; tono: string }> = {
  vigente: { label: 'Vigente', tono: 'success' },
  por_vencer: { label: 'Por vencer', tono: 'warning' },
  vencida: { label: 'Vencida', tono: 'destructive' },
}

export type Soldador = {
  id: string
  nombre: string
  estampa: string
  procesos: string
  posiciones: string
  espesorRango: string
  wpsAsignados: string[]
  ultimaSoldadura: string
  vence: string
}

export const soldadores: Soldador[] = [
  { id: 'SOL-014', nombre: 'José Ramírez', estampa: 'JR-14', procesos: 'GTAW + SMAW', posiciones: '6G', espesorRango: '3–25 mm', wpsAsignados: ['WPS-001', 'WPS-002'], ultimaSoldadura: '2026-05-30', vence: '2026-08-30' },
  { id: 'SOL-021', nombre: 'Mario Tovar', estampa: 'MT-21', procesos: 'SMAW', posiciones: '6G', espesorRango: '5–25 mm', wpsAsignados: ['WPS-001'], ultimaSoldadura: '2026-05-28', vence: '2026-06-20' },
  { id: 'SOL-008', nombre: 'Raúl Pérez', estampa: 'RP-08', procesos: 'GTAW + GMAW', posiciones: '6G', espesorRango: '3–20 mm', wpsAsignados: ['WPS-002'], ultimaSoldadura: '2026-05-21', vence: '2026-06-18' },
  { id: 'SOL-033', nombre: 'Alberto Gómez', estampa: 'AG-33', procesos: 'FCAW', posiciones: '3G/4G', espesorRango: '6–40 mm', wpsAsignados: ['WPS-105'], ultimaSoldadura: '2026-05-26', vence: '2026-04-30' },
]

export type WPS = {
  id: string
  codigo: string
  pqr: string
  proceso: string
  metalBase: string
  rangoEspesor: string
  posicion: string
  estado: 'calificado' | 'vencido' | 'en_calificacion'
}

export const wpsList: WPS[] = [
  { id: 'w-1', codigo: 'WPS-001', pqr: 'PQR-001', proceso: 'GTAW (raíz) + SMAW (relleno)', metalBase: 'API 5L X52', rangoEspesor: '3–25 mm', posicion: '6G', estado: 'calificado' },
  { id: 'w-2', codigo: 'WPS-002', pqr: 'PQR-002', proceso: 'GTAW + GMAW', metalBase: 'API 5L X52', rangoEspesor: '3–20 mm', posicion: '6G', estado: 'calificado' },
  { id: 'w-3', codigo: 'WPS-105', pqr: 'PQR-105', proceso: 'FCAW', metalBase: 'ASTM A36 / A992', rangoEspesor: '6–40 mm', posicion: '3G/4G', estado: 'calificado' },
  { id: 'w-4', codigo: 'WPS-210', pqr: 'PQR-210', proceso: 'SMAW', metalBase: 'ASTM A106 Gr.B', rangoEspesor: '5–30 mm', posicion: '6G', estado: 'en_calificacion' },
]

// Lotes de material por colada (mill / heat)
export type LoteColada = {
  id: string
  coladaId: string
  material: string
  norma: string
  fabricante: string
  certificado: string
  cantidad: string
  proyectoId: string
  liberado: boolean
}

export const lotesColada: LoteColada[] = [
  { id: 'lc-1', coladaId: 'HT-88231', material: 'Tubería API 5L X52 36"×12.7mm', norma: 'API 5L PSL2', fabricante: 'Tenaris TAMSA', certificado: 'MTR-3.1-88231', cantidad: '12 tramos', proyectoId: 'pr-1', liberado: true },
  { id: 'lc-2', coladaId: 'HT-88245', material: 'Tubería API 5L X52 36"×12.7mm', norma: 'API 5L PSL2', fabricante: 'Tenaris TAMSA', certificado: 'MTR-3.1-88245', cantidad: '10 tramos', proyectoId: 'pr-1', liberado: true },
  { id: 'lc-3', coladaId: 'HT-88260', material: 'Codo 36" LR ASTM A234 WPB', norma: 'ASTM A234', fabricante: 'Bonney Forge', certificado: 'MTR-3.1-88260', cantidad: '6 pzas', proyectoId: 'pr-1', liberado: true },
  { id: 'lc-4', coladaId: 'HT-77120', material: 'Placa ASTM A36 16mm', norma: 'ASTM A36', fabricante: 'AHMSA', certificado: 'MTR-3.1-77120', cantidad: '4.2 ton', proyectoId: 'pr-3', liberado: false },
]

// ─────────────────────────────────────────────────────────────
// 3) Ensayos NDT (RT/UT/PT) y prueba hidrostática
// ─────────────────────────────────────────────────────────────
export type TipoNDT = 'RT' | 'UT' | 'PT' | 'MT' | 'VT'
export type ResultadoNDT = 'aceptado' | 'rechazado' | 'pendiente'

export const tipoNDTMeta: Record<TipoNDT, { label: string; tono: string }> = {
  RT: { label: 'Radiografía (RT)', tono: 'primary' },
  UT: { label: 'Ultrasonido (UT)', tono: 'accent' },
  PT: { label: 'Líq. penetrantes (PT)', tono: 'warning' },
  MT: { label: 'Partículas mag. (MT)', tono: 'warning' },
  VT: { label: 'Visual (VT)', tono: 'muted' },
}
export const resultadoNDTMeta: Record<ResultadoNDT, { label: string; tono: string }> = {
  aceptado: { label: 'Aceptado', tono: 'success' },
  rechazado: { label: 'Rechazado', tono: 'destructive' },
  pendiente: { label: 'Pendiente', tono: 'muted' },
}

export type EnsayoNDT = {
  id: string
  reporte: string
  tipo: TipoNDT
  juntaNum: string
  proyectoId: string
  tecnico: string
  norma: string
  fecha: string
  resultado: ResultadoNDT
  hallazgo: string
}

export const ensayosNDT: EnsayoNDT[] = [
  { id: 'n-1', reporte: 'RT-0451', tipo: 'RT', juntaNum: 'FW-001', proyectoId: 'pr-1', tecnico: 'NDT Nivel II – C. Luna', norma: 'ASME V Art. 2', fecha: '2026-05-12', resultado: 'aceptado', hallazgo: 'Sin indicaciones' },
  { id: 'n-2', reporte: 'RT-0452', tipo: 'RT', juntaNum: 'FW-002', proyectoId: 'pr-1', tecnico: 'NDT Nivel II – C. Luna', norma: 'ASME V Art. 2', fecha: '2026-05-13', resultado: 'aceptado', hallazgo: 'Porosidad dispersa dentro de norma' },
  { id: 'n-3', reporte: 'RT-0453', tipo: 'RT', juntaNum: 'FW-003', proyectoId: 'pr-1', tecnico: 'NDT Nivel II – C. Luna', norma: 'ASME V Art. 2', fecha: '2026-05-16', resultado: 'rechazado', hallazgo: 'Falta de fusión 18 mm (NCR-018)' },
  { id: 'n-4', reporte: 'UT-0120', tipo: 'UT', juntaNum: 'FW-005', proyectoId: 'pr-1', tecnico: 'NDT Nivel II – S. Mena', norma: 'ASME V Art. 4', fecha: '2026-05-20', resultado: 'pendiente', hallazgo: 'En evaluación' },
  { id: 'n-5', reporte: 'UT-0210', tipo: 'UT', juntaNum: 'SW-101', proyectoId: 'pr-3', tecnico: 'NDT Nivel II – S. Mena', norma: 'AWS D1.1', fecha: '2026-05-24', resultado: 'aceptado', hallazgo: 'Sin discontinuidades' },
  { id: 'n-6', reporte: 'PT-0066', tipo: 'PT', juntaNum: 'FW-005', proyectoId: 'pr-1', tecnico: 'NDT Nivel II – S. Mena', norma: 'ASME V Art. 6', fecha: '2026-05-20', resultado: 'aceptado', hallazgo: 'Sin indicaciones lineales' },
]

export function resumenNDT(pid?: string) {
  const e = pid ? ensayosNDT.filter((x) => x.proyectoId === pid) : ensayosNDT
  const total = e.length
  const aceptados = e.filter((x) => x.resultado === 'aceptado').length
  const rechazados = e.filter((x) => x.resultado === 'rechazado').length
  const pendientes = e.filter((x) => x.resultado === 'pendiente').length
  const evaluados = aceptados + rechazados
  const tasaRechazo = evaluados ? (rechazados / evaluados) * 100 : 0
  return { total, aceptados, rechazados, pendientes, tasaRechazo }
}

export type PruebaHidro = {
  id: string
  reporte: string
  sistema: string
  proyectoId: string
  presionDiseno: number
  presionPrueba: number
  duracion: string
  medio: string
  fecha: string
  resultado: 'aprobada' | 'fallida' | 'programada'
}

export const pruebasHidro: PruebaHidro[] = [
  { id: 'h-1', reporte: 'PH-001', sistema: 'LP-3601 tramo 0+000 a 1+200', proyectoId: 'pr-1', presionDiseno: 70, presionPrueba: 87.5, duracion: '4 h', medio: 'Agua tratada', fecha: '2026-05-28', resultado: 'aprobada' },
  { id: 'h-2', reporte: 'PH-002', sistema: 'LP-3602 tramo 1+200 a 2+400', proyectoId: 'pr-1', presionDiseno: 70, presionPrueba: 87.5, duracion: '4 h', medio: 'Agua tratada', fecha: '2026-06-15', resultado: 'programada' },
  { id: 'h-3', reporte: 'PH-PTAR-01', sistema: 'Tren de aireación TA-01', proyectoId: 'pr-2', presionDiseno: 6, presionPrueba: 9, duracion: '2 h', medio: 'Agua', fecha: '2026-05-10', resultado: 'aprobada' },
]

// ─────────────────────────────────────────────────────────────
// No Conformidades (NCR)
// ─────────────────────────────────────────────────────────────
export type EstadoNCR = 'abierta' | 'en_disposicion' | 'cerrada'
export type DisposicionNCR = 'reparar' | 'rechazar' | 'usar_como_esta' | 'retrabajo' | 'pendiente'

export const estadoNCRMeta: Record<EstadoNCR, { label: string; tono: string }> = {
  abierta: { label: 'Abierta', tono: 'destructive' },
  en_disposicion: { label: 'En disposición', tono: 'warning' },
  cerrada: { label: 'Cerrada', tono: 'success' },
}
export const disposicionMeta: Record<DisposicionNCR, { label: string; tono: string }> = {
  reparar: { label: 'Reparar', tono: 'warning' },
  rechazar: { label: 'Rechazar', tono: 'destructive' },
  usar_como_esta: { label: 'Usar como está', tono: 'accent' },
  retrabajo: { label: 'Retrabajo', tono: 'warning' },
  pendiente: { label: 'Pendiente', tono: 'muted' },
}

export type NCR = {
  id: string
  folio: string
  proyectoId: string
  titulo: string
  origen: string
  descripcion: string
  norma: string
  disposicion: DisposicionNCR
  responsable: string
  fechaApertura: string
  fechaCierre?: string
  estado: EstadoNCR
}

export const ncrs: NCR[] = [
  { id: 'ncr-1', folio: 'NCR-018', proyectoId: 'pr-1', titulo: 'Falta de fusión en junta FW-003', origen: 'RT-0453', descripcion: 'Indicación de falta de fusión de 18 mm en raíz, fuera de criterio ASME B31.8.', norma: 'ASME B31.8', disposicion: 'reparar', responsable: 'QC – L. Ortega', fechaApertura: '2026-05-16', estado: 'en_disposicion' },
  { id: 'ncr-2', folio: 'NCR-019', proyectoId: 'pr-1', titulo: 'Espesor de recubrimiento bajo', origen: 'Inspección DFT', descripcion: 'DFT promedio 310 µm, por debajo del mínimo 350 µm en 3 puntos.', norma: 'SSPC-PA2', disposicion: 'retrabajo', responsable: 'QC – L. Ortega', fechaApertura: '2026-05-22', estado: 'abierta' },
  { id: 'ncr-3', folio: 'NCR-015', proyectoId: 'pr-3', titulo: 'Desalineación en placa base', origen: 'Reporte dimensional', descripcion: 'Hi-Lo de 2.1 mm excede tolerancia. Evaluado por ingeniería.', norma: 'AWS D1.1', disposicion: 'usar_como_esta', responsable: 'QC – D. Soto', fechaApertura: '2026-04-28', fechaCierre: '2026-05-08', estado: 'cerrada' },
  { id: 'ncr-4', folio: 'NCR-012', proyectoId: 'pr-1', titulo: 'Certificado de material faltante', origen: 'Recepción', descripcion: 'Lote de bridas sin MTR 3.1. Se solicitó al proveedor.', norma: 'EN 10204', disposicion: 'reparar', responsable: 'Procura', fechaApertura: '2026-04-10', fechaCierre: '2026-04-25', estado: 'cerrada' },
]

export function resumenNCR(pid?: string) {
  const n = pid ? ncrs.filter((x) => x.proyectoId === pid) : ncrs
  return {
    total: n.length,
    abiertas: n.filter((x) => x.estado === 'abierta').length,
    enDisposicion: n.filter((x) => x.estado === 'en_disposicion').length,
    cerradas: n.filter((x) => x.estado === 'cerrada').length,
  }
}

// ─────────────────────────────────────────────────────────────
// 4) Dossier / Data Book de calidad
// ─────────────────────────────────────────────────────────────
export type EstadoSeccion = 'completo' | 'parcial' | 'pendiente'

export const estadoSeccionMeta: Record<EstadoSeccion, { label: string; tono: string }> = {
  completo: { label: 'Completo', tono: 'success' },
  parcial: { label: 'Parcial', tono: 'warning' },
  pendiente: { label: 'Pendiente', tono: 'muted' },
}

export type SeccionDossier = {
  id: string
  num: string
  seccion: string
  descripcion: string
  documentos: number
  recopilados: number
  estado: EstadoSeccion
}

export const seccionesDossier: SeccionDossier[] = [
  { id: 'd-1', num: '01', seccion: 'Índice y alcance', descripcion: 'Carátula, índice maestro y alcance del data book', documentos: 3, recopilados: 3, estado: 'completo' },
  { id: 'd-2', num: '02', seccion: 'Planes ITP/PIP aprobados', descripcion: 'Planes de inspección y pruebas con sellos', documentos: 4, recopilados: 4, estado: 'completo' },
  { id: 'd-3', num: '03', seccion: 'Certificados de material (MTR)', descripcion: 'Mill test reports por colada', documentos: 18, recopilados: 16, estado: 'parcial' },
  { id: 'd-4', num: '04', seccion: 'WPS / PQR / WPQ', descripcion: 'Procedimientos y calificaciones de soldadura', documentos: 12, recopilados: 12, estado: 'completo' },
  { id: 'd-5', num: '05', seccion: 'Mapa de juntas y registros de soldadura', descripcion: 'Weld map, registros de fit-up y soldadura', documentos: 8, recopilados: 6, estado: 'parcial' },
  { id: 'd-6', num: '06', seccion: 'Reportes de ensayos NDT', descripcion: 'RT, UT, PT, MT con películas e interpretación', documentos: 24, recopilados: 20, estado: 'parcial' },
  { id: 'd-7', num: '07', seccion: 'Pruebas hidrostáticas', descripcion: 'Cartas de presión y protocolos', documentos: 3, recopilados: 1, estado: 'parcial' },
  { id: 'd-8', num: '08', seccion: 'Recubrimientos y pintura', descripcion: 'Reportes DFT, adherencia y certificados', documentos: 6, recopilados: 5, estado: 'parcial' },
  { id: 'd-9', num: '09', seccion: 'No conformidades (NCR)', descripcion: 'NCR con disposición y evidencia de cierre', documentos: 4, recopilados: 2, estado: 'parcial' },
  { id: 'd-10', num: '10', seccion: 'Planos As-Built', descripcion: 'Planos conforme a obra firmados', documentos: 9, recopilados: 0, estado: 'pendiente' },
  { id: 'd-11', num: '11', seccion: 'Certificados de calibración', descripcion: 'Equipos de medición y prueba', documentos: 7, recopilados: 7, estado: 'completo' },
  { id: 'd-12', num: '12', seccion: 'Liberación final y dossier de cierre', descripcion: 'Acta de aceptación y carta de garantía', documentos: 2, recopilados: 0, estado: 'pendiente' },
]

export function resumenDossier() {
  const totalDocs = seccionesDossier.reduce((s, x) => s + x.documentos, 0)
  const recopilados = seccionesDossier.reduce((s, x) => s + x.recopilados, 0)
  const completas = seccionesDossier.filter((x) => x.estado === 'completo').length
  return {
    totalDocs,
    recopilados,
    completas,
    secciones: seccionesDossier.length,
    avance: totalDocs ? (recopilados / totalDocs) * 100 : 0,
  }
}
