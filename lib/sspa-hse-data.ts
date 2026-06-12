import { fmt2, fmtPct, fmtFecha, fmtFechaLarga } from '@/lib/control-obra-data'

export { fmt2, fmtPct, fmtFecha, fmtFechaLarga }

// Proyectos / obras (referencia ligera)
export const proyectosHSE: Record<string, { nombre: string; codigo: string }> = {
  'pr-1': { nombre: 'Gasoducto Ramal Norte 36"', codigo: 'OB-2401' },
  'pr-2': { nombre: 'PTAR Atasta Fase II', codigo: 'OB-2402' },
  'pr-3': { nombre: 'Plataforma Atasta', codigo: 'OB-2403' },
}
export function proyectoHSEDe(id?: string) {
  return id ? proyectosHSE[id] : undefined
}

// ─────────────────────────────────────────────────────────────
// Estados de vigencia (compartido)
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
  if (d <= 2) return 'por_vencer'
  return 'vigente'
}
export const vigenciaMeta: Record<EstadoVigencia, { label: string; tono: string }> = {
  vigente: { label: 'Vigente', tono: 'success' },
  por_vencer: { label: 'Por vencer', tono: 'warning' },
  vencida: { label: 'Vencido', tono: 'destructive' },
}

// ─────────────────────────────────────────────────────────────
// Permisos de trabajo (PTW)
// ─────────────────────────────────────────────────────────────
export type TipoPermiso =
  | 'trabajo_caliente'
  | 'espacio_confinado'
  | 'excavacion'
  | 'izaje'
  | 'trabajo_alturas'
  | 'electrico'
export type EstadoPermiso = 'abierto' | 'autorizado' | 'por_autorizar' | 'cerrado' | 'suspendido'

export const tipoPermisoMeta: Record<TipoPermiso, { label: string; tono: string; abrev: string }> = {
  trabajo_caliente: { label: 'Trabajo en caliente', tono: 'destructive', abrev: 'PTC' },
  espacio_confinado: { label: 'Espacio confinado', tono: 'warning', abrev: 'PEC' },
  excavacion: { label: 'Excavación', tono: 'accent', abrev: 'PEX' },
  izaje: { label: 'Izaje / maniobra', tono: 'primary', abrev: 'PIZ' },
  trabajo_alturas: { label: 'Trabajo en alturas', tono: 'warning', abrev: 'PTA' },
  electrico: { label: 'Trabajo eléctrico', tono: 'accent', abrev: 'PTE' },
}

export const estadoPermisoMeta: Record<EstadoPermiso, { label: string; tono: string }> = {
  abierto: { label: 'Abierto', tono: 'success' },
  autorizado: { label: 'Autorizado', tono: 'primary' },
  por_autorizar: { label: 'Por autorizar', tono: 'warning' },
  cerrado: { label: 'Cerrado', tono: 'muted' },
  suspendido: { label: 'Suspendido', tono: 'destructive' },
}

export type Autorizacion = { rol: string; nombre: string; firmado: boolean }

export type PermisoTrabajo = {
  id: string
  folio: string
  tipo: TipoPermiso
  descripcion: string
  proyectoId: string
  frente: string
  ubicacion: string
  responsable: string
  contratista: string
  trabajadores: number
  fechaInicio: string // ISO con hora
  fechaFin: string
  estado: EstadoPermiso
  autorizaciones: Autorizacion[]
  medidas: string[]
}

export const permisos: PermisoTrabajo[] = [
  {
    id: 'pt-1',
    folio: 'PTC-2406-018',
    tipo: 'trabajo_caliente',
    descripcion: 'Soldadura de junta circunferencial tubería 36" - KM 9+200',
    proyectoId: 'pr-1',
    frente: 'Cruce de cuerpos de agua KM 8-12',
    ubicacion: 'Derecho de vía KM 9+200',
    responsable: 'Ing. Marco Tulio Reyes',
    contratista: 'Soldadura y Montajes del Golfo',
    trabajadores: 6,
    fechaInicio: '2026-06-11T07:00',
    fechaFin: '2026-06-11T15:00',
    estado: 'autorizado',
    autorizaciones: [
      { rol: 'Ejecutante', nombre: 'Saúl Pech Uc', firmado: true },
      { rol: 'Supervisor SSPA', nombre: 'Ing. Laura Méndez', firmado: true },
      { rol: 'Jefe de frente', nombre: 'Ing. Marco Tulio Reyes', firmado: true },
      { rol: 'Vigía / brigada', nombre: 'José Canché May', firmado: false },
    ],
    medidas: ['Extintor PQS 9kg en sitio', 'Vigía de fuego asignado', 'Retiro de material combustible 11 m', 'Detector de gases calibrado'],
  },
  {
    id: 'pt-2',
    folio: 'PEC-2406-009',
    tipo: 'espacio_confinado',
    descripcion: 'Inspección interior y limpieza de tanque sedimentador TS-02',
    proyectoId: 'pr-2',
    frente: 'Tren de tratamiento',
    ubicacion: 'Tanque TS-02',
    responsable: 'Ing. Patricia Solís',
    contratista: 'Personal propio',
    trabajadores: 3,
    fechaInicio: '2026-06-11T08:00',
    fechaFin: '2026-06-11T12:00',
    estado: 'por_autorizar',
    autorizaciones: [
      { rol: 'Ejecutante', nombre: 'Pedro Tun Balam', firmado: true },
      { rol: 'Supervisor SSPA', nombre: 'Ing. Laura Méndez', firmado: false },
      { rol: 'Jefe de frente', nombre: 'Ing. Patricia Solís', firmado: false },
    ],
    medidas: ['Medición de O2/LEL/H2S previa', 'Ventilación forzada', 'Vigía permanente en boca', 'Equipo de rescate y trípode'],
  },
  {
    id: 'pt-3',
    folio: 'PEX-2406-031',
    tipo: 'excavacion',
    descripcion: 'Excavación de zanja para tubería - profundidad 1.8 m',
    proyectoId: 'pr-1',
    frente: 'Tendido KM 12-18',
    ubicacion: 'Derecho de vía KM 14+500',
    responsable: 'Ing. Rosa Itzel Pat',
    contratista: 'Personal propio',
    trabajadores: 8,
    fechaInicio: '2026-06-10T07:00',
    fechaFin: '2026-06-13T17:00',
    estado: 'abierto',
    autorizaciones: [
      { rol: 'Ejecutante', nombre: 'Raúl Domínguez Canul', firmado: true },
      { rol: 'Supervisor SSPA', nombre: 'Ing. Laura Méndez', firmado: true },
      { rol: 'Jefe de frente', nombre: 'Ing. Rosa Itzel Pat', firmado: true },
    ],
    medidas: ['Localización de interferencias (gas/eléctrico)', 'Talud o ademe según P > 1.5 m', 'Señalización y barricadas', 'Acceso/salida cada 7.5 m'],
  },
  {
    id: 'pt-4',
    folio: 'PIZ-2406-022',
    tipo: 'izaje',
    descripcion: 'Izaje de carrete de tubería con grúa 50 t',
    proyectoId: 'pr-3',
    frente: 'Montaje de módulos',
    ubicacion: 'Patio de fabricación',
    responsable: 'Ing. Daniel Aguilar',
    contratista: 'Grúas y Maniobras Peninsulares',
    trabajadores: 5,
    fechaInicio: '2026-06-12T09:00',
    fechaFin: '2026-06-12T13:00',
    estado: 'por_autorizar',
    autorizaciones: [
      { rol: 'Ejecutante / rigger', nombre: 'Felipe Uc Chan', firmado: true },
      { rol: 'Operador de grúa', nombre: 'Mario Coyoc', firmado: true },
      { rol: 'Supervisor SSPA', nombre: 'Ing. Laura Méndez', firmado: false },
      { rol: 'Jefe de frente', nombre: 'Ing. Daniel Aguilar', firmado: false },
    ],
    medidas: ['Plan de izaje aprobado', 'Inspección de eslingas y grilletes', 'Cálculo de capacidad y radio', 'Área restringida acordonada'],
  },
  {
    id: 'pt-5',
    folio: 'PTA-2406-014',
    tipo: 'trabajo_alturas',
    descripcion: 'Montaje de estructura en plataforma a 6 m',
    proyectoId: 'pr-3',
    frente: 'Montaje de módulos',
    ubicacion: 'Módulo M-04 nivel +6.0',
    responsable: 'Ing. Daniel Aguilar',
    contratista: 'Soldadura y Montajes del Golfo',
    trabajadores: 4,
    fechaInicio: '2026-06-09T07:00',
    fechaFin: '2026-06-09T16:00',
    estado: 'cerrado',
    autorizaciones: [
      { rol: 'Ejecutante', nombre: 'Felipe Uc Chan', firmado: true },
      { rol: 'Supervisor SSPA', nombre: 'Ing. Laura Méndez', firmado: true },
      { rol: 'Jefe de frente', nombre: 'Ing. Daniel Aguilar', firmado: true },
    ],
    medidas: ['Arnés de cuerpo completo + doble línea', 'Puntos de anclaje certificados', 'Líneas de vida horizontales', 'Inspección de andamios'],
  },
  {
    id: 'pt-6',
    folio: 'PTC-2406-017',
    tipo: 'trabajo_caliente',
    descripcion: 'Corte con oxicorte de estructura metálica obsoleta',
    proyectoId: 'pr-2',
    frente: 'Obra civil',
    ubicacion: 'Zona de demolición',
    responsable: 'Ing. Patricia Solís',
    contratista: 'Personal propio',
    trabajadores: 2,
    fechaInicio: '2026-06-08T08:00',
    fechaFin: '2026-06-08T11:00',
    estado: 'suspendido',
    autorizaciones: [
      { rol: 'Ejecutante', nombre: 'José Canché May', firmado: true },
      { rol: 'Supervisor SSPA', nombre: 'Ing. Laura Méndez', firmado: false },
    ],
    medidas: ['Suspendido por condición de viento > 40 km/h', 'Reprogramar y revalidar permiso'],
  },
]

export function resumenPermisos() {
  return {
    total: permisos.length,
    abiertos: permisos.filter((p) => p.estado === 'abierto' || p.estado === 'autorizado').length,
    porAutorizar: permisos.filter((p) => p.estado === 'por_autorizar').length,
    suspendidos: permisos.filter((p) => p.estado === 'suspendido').length,
  }
}

// ─────────────────────────────────────────────────────────────
// ATS / AST / JSA, charlas e inspecciones de EPP
// ─────────────────────────────────────────────────────────────
export type Riesgo = 'bajo' | 'medio' | 'alto' | 'critico'
export const riesgoMeta: Record<Riesgo, { label: string; tono: string }> = {
  bajo: { label: 'Bajo', tono: 'success' },
  medio: { label: 'Medio', tono: 'warning' },
  alto: { label: 'Alto', tono: 'destructive' },
  critico: { label: 'Crítico', tono: 'destructive' },
}

export type PasoJSA = { paso: string; peligro: string; control: string; riesgo: Riesgo }

export type AnalisisTrabajo = {
  id: string
  folio: string
  actividad: string
  tipo: 'ATS' | 'JSA'
  proyectoId: string
  frente: string
  elaboradoPor: string
  fecha: string
  participantes: number
  riesgoResidual: Riesgo
  pasos: PasoJSA[]
}

export const analisis: AnalisisTrabajo[] = [
  {
    id: 'ats-1',
    folio: 'JSA-2406-044',
    actividad: 'Soldadura de tubería en derecho de vía',
    tipo: 'JSA',
    proyectoId: 'pr-1',
    frente: 'Cruce de cuerpos de agua KM 8-12',
    elaboradoPor: 'Ing. Laura Méndez',
    fecha: '2026-06-11',
    participantes: 6,
    riesgoResidual: 'medio',
    pasos: [
      { paso: 'Preparación de junta y precalentamiento', peligro: 'Quemaduras / proyección de chispa', control: 'EPP de soldador, mampara, vigía de fuego', riesgo: 'alto' },
      { paso: 'Aplicación de soldadura', peligro: 'Humos metálicos / radiación UV', control: 'Careta, extracción localizada, distancia', riesgo: 'medio' },
      { paso: 'Inspección y limpieza', peligro: 'Superficie caliente', control: 'Guantes térmicos, señalización', riesgo: 'bajo' },
    ],
  },
  {
    id: 'ats-2',
    folio: 'ATS-2406-061',
    actividad: 'Ingreso a espacio confinado TS-02',
    tipo: 'ATS',
    proyectoId: 'pr-2',
    frente: 'Tren de tratamiento',
    elaboradoPor: 'Ing. Laura Méndez',
    fecha: '2026-06-11',
    participantes: 3,
    riesgoResidual: 'alto',
    pasos: [
      { paso: 'Apertura y bloqueo de energías (LOTO)', peligro: 'Energía residual / arranque accidental', control: 'Candadeo y etiquetado, verificación', riesgo: 'alto' },
      { paso: 'Medición de atmósfera', peligro: 'Atmósfera IDLH / deficiencia O2', control: 'Detector multigás calibrado, ventilación', riesgo: 'critico' },
      { paso: 'Ingreso y trabajo interior', peligro: 'Atrapamiento / colapso', control: 'Vigía, trípode, arnés de rescate', riesgo: 'alto' },
    ],
  },
  {
    id: 'ats-3',
    folio: 'ATS-2406-058',
    actividad: 'Excavación de zanja P=1.8 m',
    tipo: 'ATS',
    proyectoId: 'pr-1',
    frente: 'Tendido KM 12-18',
    elaboradoPor: 'Ing. Rosa Itzel Pat',
    fecha: '2026-06-10',
    participantes: 8,
    riesgoResidual: 'medio',
    pasos: [
      { paso: 'Localización de interferencias', peligro: 'Contacto con ductos/cables', control: 'Detección previa, excavación manual cuidadosa', riesgo: 'alto' },
      { paso: 'Excavación mecánica', peligro: 'Colapso de talud', control: 'Ángulo de reposo o ademe, no acopiar al borde', riesgo: 'medio' },
      { paso: 'Acceso de personal', peligro: 'Caída a distinto nivel', control: 'Rampa/escalera cada 7.5 m, barandal', riesgo: 'bajo' },
    ],
  },
]

export type Charla = {
  id: string
  tema: string
  proyectoId: string
  frente: string
  fecha: string
  responsable: string
  asistentes: number
  duracionMin: number
}

export const charlas: Charla[] = [
  { id: 'ch-1', tema: 'Prevención de golpes de calor', proyectoId: 'pr-1', frente: 'Tendido KM 12-18', fecha: '2026-06-11', responsable: 'Ing. Laura Méndez', asistentes: 24, duracionMin: 15 },
  { id: 'ch-2', tema: 'Manejo manual de cargas', proyectoId: 'pr-2', frente: 'Obra civil', fecha: '2026-06-11', responsable: 'Téc. Omar Ek', asistentes: 18, duracionMin: 10 },
  { id: 'ch-3', tema: 'Uso correcto de arnés y línea de vida', proyectoId: 'pr-3', frente: 'Montaje de módulos', fecha: '2026-06-10', responsable: 'Ing. Laura Méndez', asistentes: 12, duracionMin: 20 },
  { id: 'ch-4', tema: 'Reporte de actos y condiciones inseguras', proyectoId: 'pr-1', frente: 'Cruce de cuerpos de agua KM 8-12', fecha: '2026-06-09', responsable: 'Téc. Omar Ek', asistentes: 30, duracionMin: 15 },
]

export type InspeccionEPP = {
  id: string
  proyectoId: string
  frente: string
  fecha: string
  inspector: string
  revisados: number
  conformes: number
  hallazgos: string
}

export const inspeccionesEPP: InspeccionEPP[] = [
  { id: 'epp-1', proyectoId: 'pr-1', frente: 'Cruce de cuerpos de agua KM 8-12', fecha: '2026-06-11', inspector: 'Téc. Omar Ek', revisados: 24, conformes: 22, hallazgos: '2 caretas de soldador con cristal dañado' },
  { id: 'epp-2', proyectoId: 'pr-2', frente: 'Tren de tratamiento', fecha: '2026-06-10', inspector: 'Ing. Laura Méndez', revisados: 18, conformes: 18, hallazgos: 'Sin hallazgos' },
  { id: 'epp-3', proyectoId: 'pr-3', frente: 'Montaje de módulos', fecha: '2026-06-09', inspector: 'Téc. Omar Ek', revisados: 12, conformes: 9, hallazgos: '3 arneses fuera de fecha de inspección' },
]

// ─────────────────────────────────────────────────────────────
// Incidentes / casi-accidentes e indicadores
// ─────────────────────────────────────────────────────────────
export type ClaseIncidente =
  | 'casi_accidente'
  | 'primeros_auxilios'
  | 'trabajo_restringido'
  | 'tiempo_perdido'
  | 'dano_material'
  | 'ambiental'
export type Severidad = 'leve' | 'moderada' | 'grave'

export const claseIncidenteMeta: Record<ClaseIncidente, { label: string; tono: string }> = {
  casi_accidente: { label: 'Casi-accidente', tono: 'warning' },
  primeros_auxilios: { label: 'Primeros auxilios', tono: 'accent' },
  trabajo_restringido: { label: 'Trabajo restringido', tono: 'warning' },
  tiempo_perdido: { label: 'Tiempo perdido (LTI)', tono: 'destructive' },
  dano_material: { label: 'Daño material', tono: 'muted' },
  ambiental: { label: 'Ambiental', tono: 'primary' },
}
export const severidadMeta: Record<Severidad, { label: string; tono: string }> = {
  leve: { label: 'Leve', tono: 'success' },
  moderada: { label: 'Moderada', tono: 'warning' },
  grave: { label: 'Grave', tono: 'destructive' },
}

export type Incidente = {
  id: string
  folio: string
  clase: ClaseIncidente
  severidad: Severidad
  descripcion: string
  proyectoId: string
  frente: string
  fecha: string
  diasPerdidos: number
  estadoInvestigacion: 'abierta' | 'en_proceso' | 'cerrada'
  causaRaiz?: string
  accionCorrectiva?: string
}

export const incidentes: Incidente[] = [
  {
    id: 'inc-1',
    folio: 'NM-2406-051',
    clase: 'casi_accidente',
    severidad: 'moderada',
    descripcion: 'Caída de herramienta desde nivel +6 m sin personal debajo',
    proyectoId: 'pr-3',
    frente: 'Montaje de módulos',
    fecha: '2026-06-09',
    diasPerdidos: 0,
    estadoInvestigacion: 'cerrada',
    causaRaiz: 'Falta de amarre de herramienta en altura',
    accionCorrectiva: 'Implementar porta-herramientas con cordón; reforzar charla',
  },
  {
    id: 'inc-2',
    folio: 'PA-2406-012',
    clase: 'primeros_auxilios',
    severidad: 'leve',
    descripcion: 'Laceración menor en mano durante manejo de tubería',
    proyectoId: 'pr-1',
    frente: 'Tendido KM 12-18',
    fecha: '2026-06-07',
    diasPerdidos: 0,
    estadoInvestigacion: 'cerrada',
    causaRaiz: 'Guante inadecuado para manejo de borde vivo',
    accionCorrectiva: 'Dotar de guantes anticorte nivel 5',
  },
  {
    id: 'inc-3',
    folio: 'LTI-2405-003',
    clase: 'tiempo_perdido',
    severidad: 'grave',
    descripcion: 'Esguince de tobillo por tropiezo en terreno irregular',
    proyectoId: 'pr-1',
    frente: 'Cruce de cuerpos de agua KM 8-12',
    fecha: '2026-05-28',
    diasPerdidos: 8,
    estadoInvestigacion: 'en_proceso',
    causaRaiz: 'Orden y limpieza deficiente, falta de señalización',
    accionCorrectiva: 'Programa de housekeeping y delimitación de senderos',
  },
  {
    id: 'inc-4',
    folio: 'DM-2406-007',
    clase: 'dano_material',
    severidad: 'moderada',
    descripcion: 'Daño a defensa de camioneta al maniobrar en patio',
    proyectoId: 'pr-2',
    frente: 'Obra civil',
    fecha: '2026-06-05',
    diasPerdidos: 0,
    estadoInvestigacion: 'cerrada',
    causaRaiz: 'Falta de guía en reversa',
    accionCorrectiva: 'Obligatorio guía en maniobras de reversa',
  },
  {
    id: 'inc-5',
    folio: 'NM-2406-049',
    clase: 'casi_accidente',
    severidad: 'leve',
    descripcion: 'Contacto evitado con línea eléctrica aérea por pluma de grúa',
    proyectoId: 'pr-3',
    frente: 'Montaje de módulos',
    fecha: '2026-06-04',
    diasPerdidos: 0,
    estadoInvestigacion: 'abierta',
  },
]

// Indicadores HSE — base de 200,000 horas (estándar OSHA)
export type IndicadoresHSE = {
  horasHombre: number
  horasSinAccidente: number
  registrables: number // OSHA recordables
  ltis: number // lost time injuries
  casiAccidentes: number
  trir: number // Total Recordable Incident Rate
  ltifr: number // Lost Time Injury Frequency Rate
  diasPerdidos: number
}

export function calcularIndicadores(): IndicadoresHSE {
  const horasHombre = 486_400
  const registrables = incidentes.filter(
    (i) => i.clase === 'tiempo_perdido' || i.clase === 'trabajo_restringido' || i.clase === 'primeros_auxilios',
  ).length
  const ltis = incidentes.filter((i) => i.clase === 'tiempo_perdido').length
  const casiAccidentes = incidentes.filter((i) => i.clase === 'casi_accidente').length
  const diasPerdidos = incidentes.reduce((s, i) => s + i.diasPerdidos, 0)
  const trir = (registrables * 200_000) / horasHombre
  const ltifr = (ltis * 200_000) / horasHombre
  return {
    horasHombre,
    horasSinAccidente: 312_500,
    registrables,
    ltis,
    casiAccidentes,
    trir,
    ltifr,
    diasPerdidos,
  }
}

// Tendencia TRIR mensual (12 meses móviles)
export const tendenciaTRIR: { mes: string; trir: number; registrables: number }[] = [
  { mes: 'Jul', trir: 2.1, registrables: 2 },
  { mes: 'Ago', trir: 1.9, registrables: 1 },
  { mes: 'Sep', trir: 2.4, registrables: 2 },
  { mes: 'Oct', trir: 1.6, registrables: 1 },
  { mes: 'Nov', trir: 1.2, registrables: 1 },
  { mes: 'Dic', trir: 1.4, registrables: 1 },
  { mes: 'Ene', trir: 1.1, registrables: 1 },
  { mes: 'Feb', trir: 0.9, registrables: 0 },
  { mes: 'Mar', trir: 1.3, registrables: 1 },
  { mes: 'Abr', trir: 1.0, registrables: 1 },
  { mes: 'May', trir: 1.5, registrables: 2 },
  { mes: 'Jun', trir: 1.23, registrables: 1 },
]
