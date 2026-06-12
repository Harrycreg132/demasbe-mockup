import {
  Briefcase,
  HardHat,
  ShieldCheck,
  Package,
  Users,
  Wallet,
  BarChart3,
  Settings2,
  type LucideIcon,
  Gauge,
  FileSignature,
  CalendarRange,
  Activity,
  ClipboardCheck,
  FolderArchive,
  ShieldAlert,
  ShoppingCart,
  Warehouse,
  Truck,
  UserCog,
  Calculator,
  ReceiptText,
  Landmark,
  Building2,
  LineChart,
  Users2,
  KeyRound,
  History,
  Cog,
  Handshake,
  FileSpreadsheet,
  Boxes,
} from 'lucide-react'

export type NavItem = {
  title: string
  icon: LucideIcon
  url: string
  badge?: string
}

export type NavGroup = {
  label: string
  icon: LucideIcon
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Comercial',
    icon: Briefcase,
    items: [
      { title: 'CRM', icon: Handshake, url: '/crm' },
      { title: 'Licitaciones', icon: FileSpreadsheet, url: '/licitaciones' },
    ],
  },
  {
    label: 'Obra',
    icon: HardHat,
    items: [
      { title: 'Proyectos', icon: Boxes, url: '/proyectos' },
      { title: 'Presupuestos (APU)', icon: Calculator, url: '/presupuestos' },
      { title: 'Contratos', icon: FileSignature, url: '/contratos' },
      { title: 'Planeación', icon: CalendarRange, url: '/planeacion' },
      { title: 'Control de Obra', icon: Activity, url: '/control-obra' },
      { title: 'Estimaciones', icon: Gauge, url: '/estimaciones', badge: '3' },
    ],
  },
  {
    label: 'Calidad e Ingeniería',
    icon: ClipboardCheck,
    items: [
      { title: 'QA/QC y Dossier', icon: ClipboardCheck, url: '/qa-qc' },
      { title: 'Gestión Documental', icon: FolderArchive, url: '#' },
    ],
  },
  {
    label: 'Seguridad',
    icon: ShieldCheck,
    items: [{ title: 'SSPA / HSE', icon: ShieldAlert, url: '/sspa-hse', badge: '2' }],
  },
  {
    label: 'Suministro',
    icon: Package,
    items: [
      { title: 'Compras / Procura', icon: ShoppingCart, url: '/compras' },
      { title: 'Almacén e Inventario', icon: Warehouse, url: '/almacen' },
      { title: 'Maquinaria y Equipo', icon: Truck, url: '/maquinaria' },
    ],
  },
  {
    label: 'Personas',
    icon: Users,
    items: [{ title: 'RH y Nómina', icon: UserCog, url: '/rh-nomina' }],
  },
  {
    label: 'Finanzas',
    icon: Wallet,
    items: [
      { title: 'Contabilidad', icon: Calculator, url: '/contabilidad' },
      { title: 'CFDI / Facturación', icon: ReceiptText, url: '/cfdi', badge: '5' },
      { title: 'Tesorería', icon: Landmark, url: '/tesoreria' },
      { title: 'Activos Fijos', icon: Building2, url: '/activos-fijos' },
    ],
  },
  {
    label: 'Análisis',
    icon: BarChart3,
    items: [
      { title: 'Reportes', icon: LineChart, url: '#' },
      { title: 'Dashboards (BI)', icon: BarChart3, url: '/', },
    ],
  },
  {
    label: 'Administración',
    icon: Settings2,
    items: [
      { title: 'Usuarios', icon: Users2, url: '/administracion/usuarios' },
      { title: 'Roles y Permisos', icon: KeyRound, url: '/administracion/roles' },
      { title: 'Auditoría', icon: History, url: '/administracion/auditoria' },
      { title: 'Configuración', icon: Cog, url: '/administracion/configuracion' },
    ],
  },
]
