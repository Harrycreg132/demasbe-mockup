import { fmtFecha } from '@/lib/control-obra-data'

export { fmtFecha }

// Fecha-hora legible para bitácora
export function fmtFechaHora(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// ─────────────────────────────────────────────────────────────
// RBAC · Roles, permisos por módulo y por obra
// ─────────────────────────────────────────────────────────────
export type NivelPermiso = 'ninguno' | 'lectura' | 'edicion' | 'total'

export const modulosSistema = [
  'Comercial / CRM',
  'Presupuestos (APU)',
  'Contratos',
  'Planeación',
  'Control de Obra',
  'Estimaciones',
  'QA/QC',
  'SSPA / HSE',
  'Compras',
  'Almacén',
  'Maquinaria',
  'RH y Nómina',
  'Contabilidad',
  'CFDI / Facturación',
  'Tesorería',
  'Activos Fijos',
  'Administración',
] as const

export type ModuloSistema = (typeof modulosSistema)[number]

export type Rol = {
  id: string
  nombre: string
  descripcion: string
  usuarios: number
  alcance: 'global' | 'por_obra'
  // permiso por módulo
  permisos: Partial<Record<ModuloSistema, NivelPermiso>>
}

export const roles: Rol[] = [
  {
    id: 'rol-1',
    nombre: 'Administrador del sistema',
    descripcion: 'Acceso total a todos los módulos, configuración y seguridad.',
    usuarios: 2,
    alcance: 'global',
    permisos: Object.fromEntries(modulosSistema.map((m) => [m, 'total'])) as Rol['permisos'],
  },
  {
    id: 'rol-2',
    nombre: 'Director de proyecto',
    descripcion: 'Control y aprobación sobre las obras asignadas.',
    usuarios: 4,
    alcance: 'por_obra',
    permisos: {
      'Comercial / CRM': 'lectura',
      'Presupuestos (APU)': 'total',
      Contratos: 'total',
      Planeación: 'total',
      'Control de Obra': 'total',
      Estimaciones: 'total',
      'QA/QC': 'lectura',
      'SSPA / HSE': 'lectura',
      Compras: 'edicion',
      Almacén: 'lectura',
      Maquinaria: 'lectura',
      Contabilidad: 'lectura',
      Tesorería: 'lectura',
    },
  },
  {
    id: 'rol-3',
    nombre: 'Residente de obra',
    descripcion: 'Operación diaria de la obra: avances, estimaciones y almacén.',
    usuarios: 11,
    alcance: 'por_obra',
    permisos: {
      Planeación: 'edicion',
      'Control de Obra': 'edicion',
      Estimaciones: 'edicion',
      'QA/QC': 'edicion',
      'SSPA / HSE': 'edicion',
      Compras: 'edicion',
      Almacén: 'edicion',
      Maquinaria: 'lectura',
    },
  },
  {
    id: 'rol-4',
    nombre: 'Contador',
    descripcion: 'Gestión contable, fiscal y de tesorería.',
    usuarios: 5,
    alcance: 'global',
    permisos: {
      Contabilidad: 'total',
      'CFDI / Facturación': 'total',
      Tesorería: 'total',
      'Activos Fijos': 'total',
      'Control de Obra': 'lectura',
      Compras: 'lectura',
      'RH y Nómina': 'lectura',
    },
  },
  {
    id: 'rol-5',
    nombre: 'Comprador / Procura',
    descripcion: 'Gestión de requisiciones, cotizaciones y órdenes de compra.',
    usuarios: 6,
    alcance: 'global',
    permisos: {
      Compras: 'total',
      Almacén: 'edicion',
      'CFDI / Facturación': 'lectura',
      'Control de Obra': 'lectura',
    },
  },
  {
    id: 'rol-6',
    nombre: 'Auditor (solo lectura)',
    descripcion: 'Acceso de consulta a todos los módulos y a la bitácora.',
    usuarios: 3,
    alcance: 'global',
    permisos: Object.fromEntries(modulosSistema.map((m) => [m, 'lectura'])) as Rol['permisos'],
  },
]

export const nivelPermisoMeta: Record<NivelPermiso, { label: string; tono: string }> = {
  ninguno: { label: 'Sin acceso', tono: 'muted' },
  lectura: { label: 'Lectura', tono: 'accent' },
  edicion: { label: 'Edición', tono: 'warning' },
  total: { label: 'Total', tono: 'success' },
}

// ─────────────────────────────────────────────────────────────
// Usuarios
// ─────────────────────────────────────────────────────────────
export type EstadoUsuario = 'activo' | 'invitado' | 'suspendido'

export type Usuario = {
  id: string
  nombre: string
  iniciales: string
  email: string
  puesto: string
  rolId: string
  obras: string[] // alcance por obra ([] = todas)
  twoFA: boolean
  estado: EstadoUsuario
  ultimoAcceso: string
}

export const usuarios: Usuario[] = [
  {
    id: 'u-1',
    nombre: 'Laura Mendoza',
    iniciales: 'LM',
    email: 'lmendoza@demasbe.mx',
    puesto: 'Directora General',
    rolId: 'rol-1',
    obras: [],
    twoFA: true,
    estado: 'activo',
    ultimoAcceso: '2026-06-11T08:42:00',
  },
  {
    id: 'u-2',
    nombre: 'Carlos Ibáñez',
    iniciales: 'CI',
    email: 'cibanez@demasbe.mx',
    puesto: 'Director de Proyecto',
    rolId: 'rol-2',
    obras: ['Gasoducto Ramal Norte', 'Plataforma Atasta'],
    twoFA: true,
    estado: 'activo',
    ultimoAcceso: '2026-06-11T07:15:00',
  },
  {
    id: 'u-3',
    nombre: 'Sofía Ramírez',
    iniciales: 'SR',
    email: 'sramirez@demasbe.mx',
    puesto: 'Residente de Obra',
    rolId: 'rol-3',
    obras: ['Gasoducto Ramal Norte'],
    twoFA: false,
    estado: 'activo',
    ultimoAcceso: '2026-06-10T18:30:00',
  },
  {
    id: 'u-4',
    nombre: 'Miguel Torres',
    iniciales: 'MT',
    email: 'mtorres@demasbe.mx',
    puesto: 'Contador General',
    rolId: 'rol-4',
    obras: [],
    twoFA: true,
    estado: 'activo',
    ultimoAcceso: '2026-06-11T09:05:00',
  },
  {
    id: 'u-5',
    nombre: 'Ana Lucía Vega',
    iniciales: 'AV',
    email: 'avega@demasbe.mx',
    puesto: 'Jefa de Compras',
    rolId: 'rol-5',
    obras: [],
    twoFA: false,
    estado: 'activo',
    ultimoAcceso: '2026-06-09T16:22:00',
  },
  {
    id: 'u-6',
    nombre: 'Despacho Garza & Asoc.',
    iniciales: 'DG',
    email: 'auditoria@garza.mx',
    puesto: 'Auditor Externo',
    rolId: 'rol-6',
    obras: [],
    twoFA: true,
    estado: 'invitado',
    ultimoAcceso: '2026-06-05T11:00:00',
  },
  {
    id: 'u-7',
    nombre: 'Jorge Peña',
    iniciales: 'JP',
    email: 'jpena@demasbe.mx',
    puesto: 'Residente de Obra',
    rolId: 'rol-3',
    obras: ['Plataforma Atasta'],
    twoFA: false,
    estado: 'suspendido',
    ultimoAcceso: '2026-04-28T14:10:00',
  },
]

export const estadoUsuarioMeta: Record<EstadoUsuario, { label: string; tono: string }> = {
  activo: { label: 'Activo', tono: 'success' },
  invitado: { label: 'Invitado', tono: 'accent' },
  suspendido: { label: 'Suspendido', tono: 'destructive' },
}

export function rolDe(rolId: string): Rol | undefined {
  return roles.find((r) => r.id === rolId)
}

// ─────────────────────────────────────────────────────────────
// Bitácora de auditoría (inmutable)
// ─────────────────────────────────────────��───────────────────
export type AccionAuditoria =
  | 'creacion'
  | 'edicion'
  | 'eliminacion'
  | 'aprobacion'
  | 'acceso'
  | 'configuracion'

export type EventoAuditoria = {
  id: string
  fecha: string
  usuario: string
  iniciales: string
  accion: AccionAuditoria
  modulo: ModuloSistema
  detalle: string
  entidad: string
  ip: string
  hash: string
}

export const eventosAuditoria: EventoAuditoria[] = [
  {
    id: 'ev-1',
    fecha: '2026-06-11T09:05:12',
    usuario: 'Miguel Torres',
    iniciales: 'MT',
    accion: 'aprobacion',
    modulo: 'CFDI / Facturación',
    detalle: 'Autorizó timbrado de CFDI A-1042 por $2,418,500.00',
    entidad: 'CFDI A-1042',
    ip: '189.203.14.22',
    hash: '9f2a…c71b',
  },
  {
    id: 'ev-2',
    fecha: '2026-06-11T08:42:55',
    usuario: 'Laura Mendoza',
    iniciales: 'LM',
    accion: 'configuracion',
    modulo: 'Administración',
    detalle: 'Modificó permisos del rol "Residente de obra" en módulo Compras',
    entidad: 'Rol rol-3',
    ip: '189.203.14.10',
    hash: '3d81…a04f',
  },
  {
    id: 'ev-3',
    fecha: '2026-06-11T07:15:30',
    usuario: 'Carlos Ibáñez',
    iniciales: 'CI',
    accion: 'aprobacion',
    modulo: 'Estimaciones',
    detalle: 'Aprobó estimación EST-08 del Gasoducto Ramal Norte',
    entidad: 'EST-08',
    ip: '201.150.88.4',
    hash: 'b7e0…12dd',
  },
  {
    id: 'ev-4',
    fecha: '2026-06-10T18:31:02',
    usuario: 'Sofía Ramírez',
    iniciales: 'SR',
    accion: 'creacion',
    modulo: 'Almacén',
    detalle: 'Registró vale de salida VS-2291 (cemento, 120 sacos)',
    entidad: 'Vale VS-2291',
    ip: '187.190.42.77',
    hash: '5c44…9e3a',
  },
  {
    id: 'ev-5',
    fecha: '2026-06-10T16:48:19',
    usuario: 'Ana Lucía Vega',
    iniciales: 'AV',
    accion: 'edicion',
    modulo: 'Compras',
    detalle: 'Modificó OC-0455 cambiando proveedor adjudicado',
    entidad: 'OC-0455',
    ip: '189.203.14.31',
    hash: 'a1f9…77c2',
  },
  {
    id: 'ev-6',
    fecha: '2026-06-10T14:02:44',
    usuario: 'Jorge Peña',
    iniciales: 'JP',
    accion: 'acceso',
    modulo: 'Administración',
    detalle: 'Intento de acceso fallido (cuenta suspendida)',
    entidad: 'Sesión',
    ip: '45.12.190.6',
    hash: 'e8b3…40a1',
  },
  {
    id: 'ev-7',
    fecha: '2026-06-09T11:27:08',
    usuario: 'Miguel Torres',
    iniciales: 'MT',
    accion: 'eliminacion',
    modulo: 'Contabilidad',
    detalle: 'Canceló póliza de diario PD-0331 (duplicada)',
    entidad: 'Póliza PD-0331',
    ip: '189.203.14.22',
    hash: 'd4c7…0f5e',
  },
  {
    id: 'ev-8',
    fecha: '2026-06-09T09:10:51',
    usuario: 'Laura Mendoza',
    iniciales: 'LM',
    accion: 'creacion',
    modulo: 'Administración',
    detalle: 'Invitó al usuario "Despacho Garza & Asoc." con rol Auditor',
    entidad: 'Usuario u-6',
    ip: '189.203.14.10',
    hash: '2a6f…b8d9',
  },
  {
    id: 'ev-9',
    fecha: '2026-06-08T17:54:33',
    usuario: 'Carlos Ibáñez',
    iniciales: 'CI',
    accion: 'edicion',
    modulo: 'Planeación',
    detalle: 'Reprogramó la ruta crítica del Gasoducto Ramal Norte (+6 días)',
    entidad: 'Programa PRG-014',
    ip: '201.150.88.4',
    hash: 'c3a8…5b1e',
  },
  {
    id: 'ev-10',
    fecha: '2026-06-08T15:21:09',
    usuario: 'Ana Lucía Vega',
    iniciales: 'AV',
    accion: 'creacion',
    modulo: 'Compras',
    detalle: 'Generó requisición REQ-0788 de acero estructural (24 ton)',
    entidad: 'REQ-0788',
    ip: '189.203.14.31',
    hash: 'f70d…2c46',
  },
  {
    id: 'ev-11',
    fecha: '2026-06-08T10:38:47',
    usuario: 'Miguel Torres',
    iniciales: 'MT',
    accion: 'aprobacion',
    modulo: 'Tesorería',
    detalle: 'Autorizó layout bancario BBVA por $4,120,300.00 (12 pagos)',
    entidad: 'Layout LB-0091',
    ip: '189.203.14.22',
    hash: '8e15…d9a3',
  },
  {
    id: 'ev-12',
    fecha: '2026-06-07T19:02:15',
    usuario: 'Sofía Ramírez',
    iniciales: 'SR',
    accion: 'edicion',
    modulo: 'Control de Obra',
    detalle: 'Actualizó avance físico del frente F-03 a 72%',
    entidad: 'Avance AV-0334',
    ip: '187.190.42.77',
    hash: '1b6c…e802',
  },
  {
    id: 'ev-13',
    fecha: '2026-06-07T13:45:58',
    usuario: 'Laura Mendoza',
    iniciales: 'LM',
    accion: 'configuracion',
    modulo: 'Administración',
    detalle: 'Activó 2FA obligatorio para el rol "Contador"',
    entidad: 'Política SEG-007',
    ip: '189.203.14.10',
    hash: '4f93…6ad7',
  },
  {
    id: 'ev-14',
    fecha: '2026-06-07T09:18:24',
    usuario: 'Despacho Garza & Asoc.',
    iniciales: 'DG',
    accion: 'acceso',
    modulo: 'Contabilidad',
    detalle: 'Consultó balanza de comprobación de mayo 2026',
    entidad: 'Reporte BAL-0526',
    ip: '200.92.118.45',
    hash: 'aa20…7f31',
  },
  {
    id: 'ev-15',
    fecha: '2026-06-06T16:33:41',
    usuario: 'Carlos Ibáñez',
    iniciales: 'CI',
    accion: 'aprobacion',
    modulo: 'Contratos',
    detalle: 'Firmó convenio modificatorio CM-02 de la Plataforma Atasta',
    entidad: 'Contrato CT-0019',
    ip: '201.150.88.4',
    hash: '6d52…0c9b',
  },
  {
    id: 'ev-16',
    fecha: '2026-06-06T11:07:52',
    usuario: 'Ana Lucía Vega',
    iniciales: 'AV',
    accion: 'eliminacion',
    modulo: 'Compras',
    detalle: 'Eliminó cotización COT-0412 capturada por error',
    entidad: 'COT-0412',
    ip: '189.203.14.31',
    hash: 'eb74…1a8f',
  },
  {
    id: 'ev-17',
    fecha: '2026-06-05T18:49:10',
    usuario: 'Miguel Torres',
    iniciales: 'MT',
    accion: 'creacion',
    modulo: 'Activos Fijos',
    detalle: 'Dio de alta retroexcavadora CAT 420F (AF-0078)',
    entidad: 'Activo AF-0078',
    ip: '189.203.14.22',
    hash: '9c08…3e6d',
  },
  {
    id: 'ev-18',
    fecha: '2026-06-05T14:12:36',
    usuario: 'Jorge Peña',
    iniciales: 'JP',
    accion: 'acceso',
    modulo: 'Administración',
    detalle: 'Sesión cerrada por inactividad tras 30 minutos',
    entidad: 'Sesión',
    ip: '45.12.190.6',
    hash: '7a31…b45c',
  },
  {
    id: 'ev-19',
    fecha: '2026-06-04T10:55:03',
    usuario: 'Laura Mendoza',
    iniciales: 'LM',
    accion: 'configuracion',
    modulo: 'Administración',
    detalle: 'Registró nueva empresa "Servicios Integrales DMB" (RESICO)',
    entidad: 'Empresa emp-3',
    ip: '189.203.14.10',
    hash: '0e6b…8d24',
  },
  {
    id: 'ev-20',
    fecha: '2026-06-04T08:27:19',
    usuario: 'Sofía Ramírez',
    iniciales: 'SR',
    accion: 'creacion',
    modulo: 'QA/QC',
    detalle: 'Levantó no conformidad NC-0045 en soldadura de junta J-118',
    entidad: 'NC-0045',
    ip: '187.190.42.77',
    hash: '5249…a1f0',
  },
]

export const accionAuditoriaMeta: Record<AccionAuditoria, { label: string; tono: string }> = {
  creacion: { label: 'Creación', tono: 'success' },
  edicion: { label: 'Edición', tono: 'warning' },
  eliminacion: { label: 'Eliminación', tono: 'destructive' },
  aprobacion: { label: 'Aprobación', tono: 'accent' },
  acceso: { label: 'Acceso', tono: 'muted' },
  configuracion: { label: 'Configuración', tono: 'accent' },
}

// ─────────────────────────────────────────────────────────────
// Multiempresa / multiproyecto
// ─────────────────────────────────────────────────────────────
export type Empresa = {
  id: string
  razonSocial: string
  rfc: string
  regimen: string
  proyectos: number
  usuarios: number
  activa: boolean
}

export const empresas: Empresa[] = [
  {
    id: 'emp-1',
    razonSocial: 'DEMASBE Construcciones, S.A. de C.V.',
    rfc: 'DCO180423K12',
    regimen: 'General de Ley Personas Morales',
    proyectos: 5,
    usuarios: 28,
    activa: true,
  },
  {
    id: 'emp-2',
    razonSocial: 'DEMASBE Infraestructura Marina, S.A. de C.V.',
    rfc: 'DIM200115H44',
    regimen: 'General de Ley Personas Morales',
    proyectos: 2,
    usuarios: 9,
    activa: true,
  },
  {
    id: 'emp-3',
    razonSocial: 'Servicios Integrales DMB, S.A. de C.V.',
    rfc: 'SID210908Q31',
    regimen: 'Simplificado de Confianza (RESICO)',
    proyectos: 1,
    usuarios: 4,
    activa: false,
  },
]

// ─────────────────────────────────────────────────────────────
// Flujos de aprobación
// ─────────────────────────────────────────────────────────────
export type PasoFlujo = {
  rol: string
  estado: 'aprobado' | 'pendiente' | 'en_espera'
}

export type FlujoAprobacion = {
  id: string
  nombre: string
  modulo: ModuloSistema
  disparador: string
  pasos: PasoFlujo[]
  activo: boolean
}

export const flujosAprobacion: FlujoAprobacion[] = [
  {
    id: 'fl-1',
    nombre: 'Orden de compra > $500,000',
    modulo: 'Compras',
    disparador: 'Monto mayor a $500,000 MXN',
    activo: true,
    pasos: [
      { rol: 'Comprador / Procura', estado: 'aprobado' },
      { rol: 'Director de proyecto', estado: 'pendiente' },
      { rol: 'Dirección General', estado: 'en_espera' },
    ],
  },
  {
    id: 'fl-2',
    nombre: 'Estimación de obra',
    modulo: 'Estimaciones',
    disparador: 'Envío de estimación a cliente',
    activo: true,
    pasos: [
      { rol: 'Residente de obra', estado: 'aprobado' },
      { rol: 'Director de proyecto', estado: 'aprobado' },
      { rol: 'Contador', estado: 'pendiente' },
    ],
  },
  {
    id: 'fl-3',
    nombre: 'Pago a proveedor',
    modulo: 'Tesorería',
    disparador: 'Programación de pago en layout bancario',
    activo: true,
    pasos: [
      { rol: 'Contador', estado: 'aprobado' },
      { rol: 'Dirección General', estado: 'pendiente' },
    ],
  },
  {
    id: 'fl-4',
    nombre: 'Alta de proveedor nuevo',
    modulo: 'Compras',
    disparador: 'Registro de proveedor en catálogo',
    activo: false,
    pasos: [
      { rol: 'Comprador / Procura', estado: 'en_espera' },
      { rol: 'Contador', estado: 'en_espera' },
    ],
  },
]

export const pasoFlujoMeta: Record<PasoFlujo['estado'], { label: string; tono: string }> = {
  aprobado: { label: 'Aprobado', tono: 'success' },
  pendiente: { label: 'Pendiente', tono: 'warning' },
  en_espera: { label: 'En espera', tono: 'muted' },
}

// Totales
export function totalUsuariosActivos(): number {
  return usuarios.filter((u) => u.estado === 'activo').length
}
export function totalCon2FA(): number {
  return usuarios.filter((u) => u.twoFA).length
}
export function porcentaje2FA(): number {
  return (totalCon2FA() / usuarios.length) * 100
}
