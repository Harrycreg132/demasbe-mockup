# DEMASBE QA Audit Log

## FASE 2: Shell y Navegación

### Errores de Consola (Todas las páginas)
- 🔴 [ALTA] Hydration mismatch: `<button>` dentro de `<button>` en ThemeToggle (TooltipTrigger envuelve Button)
- 🔴 [ALTA] `asChild` prop pasada a elemento DOM (React no reconoce la prop)
- 🔴 [ALTA] Script tag dentro de React component (no ejecutado en cliente)
- 🔴 [ALTA] Next.js Dev Tools overlay interfiere con interacciones de UI (se activa al hacer clic en menú de usuario)

### Topbar
- ✅ Selectores de empresa presentes (3 opciones: DEMASBE Ingeniería y Construcción, DEMASBE Energía, DEMASBE Montajes Industriales)
- 🟡 [MEDIA] Selector de obra muestra 10 opciones (incluye las 3 empresas como opciones de obra, incorrecto)
- ✅ Buscador global presente
- ✅ Toggle tema funciona (oscuro/claro)
- ✅ Notificaciones: popover funciona, muestra 6 notificaciones no leídas
- 🟡 [MEDIA] Menú de usuario: overlay de Next.js Dev Tools se activa al hacer clic, bloqueando el dropdown real
- ✅ Botón de ayuda presente

### Sidebar
- ✅ 9 grupos de navegación presentes: Comercial, Obra, Calidad e Ingeniería, Seguridad, Suministro, Personas, Finanzas, Análisis, Administración
- ✅ Badges correctos: Estimaciones "3", CFDI "5", SSPA/HSE "2"
- 🟡 [MEDIA] Links placeholder con `#`: Gestión Documental, Reportes, Dashboards (BI) breadcrumb apunta a `#`
- ✅ Sidebar colapsable funciona (expanded → collapsed 48px → expanded)

### Navegación Completa — Resumen
| Ruta | Estado | Título | Observaciones |
|------|--------|--------|---------------|
| / | ✅ OK | Plataforma DEMASBE... | Dashboard correcto |
| /crm | ✅ OK | CRM · Clientes... | Correcto |
| /licitaciones | ✅ OK | Licitaciones \| DEMASBE | Correcto |
| /licitaciones/LIC-2024-001 | 🔴 404 | 404: This page... | **Ruta incorrecta en spec** |
| /proyectos | ✅ OK | Proyectos / Obras... | Correcto |
| /proyectos/OB-001 | 🔴 404 | 404: This page... | **Ruta incorrecta en spec, real es /proyectos/obra-001** |
| /proyectos/OB-001/editar | 🔴 404 | 404: This page... | **Ruta incorrecta en spec** |
| /proyectos/nueva | ✅ OK | Nueva obra \| DEMASBE | Correcto |
| /presupuestos | ✅ OK | Presupuestos y Precios Unitarios... | Correcto |
| /contratos | ✅ OK | Contratos \| DEMASBE | Correcto |
| /control-obra | ✅ OK | Control de Obra \| DEMASBE | Correcto |
| /estimaciones | ✅ OK | Estimaciones y Facturación... | Correcto |
| /qa-qc | ✅ OK | Calidad QA/QC y Dossier... | Correcto |
| /sspa-hse | ✅ OK | SSPA / HSE \| DEMASBE | Correcto |
| /compras | ✅ OK | Compras / Procura \| DEMASBE | Correcto |
| /almacen | ✅ OK | Almacén e Inventario \| DEMASBE | Correcto |
| /maquinaria | ✅ OK | Maquinaria, Equipo... | Correcto |
| /rh-nomina | ✅ OK | RH y Nómina \| DEMASBE | Correcto |
| /contabilidad | ✅ OK | Contabilidad \| DEMASBE | Correcto |
| /cfdi | ✅ OK | CFDI / Facturación \| DEMASBE | Correcto |
| /tesoreria | ✅ OK | Tesorería \| DEMASBE | Correcto |
| /activos-fijos | ✅ OK | Activos Fijos \| DEMASBE | Correcto |
| /notificaciones | ✅ OK | Notificaciones \| DEMASBE | "Error" en texto (falso positivo) |
| /planeacion | ✅ OK | Planeación y Programación... | Correcto |
| /administracion | ✅ OK | Usuarios \| DEMASBE | Redirige a /administracion/usuarios ✅ |
| /administracion/usuarios | ✅ OK | Usuarios \| DEMASBE | Correcto |
| /administracion/roles | ✅ OK | Roles y Permisos \| DEMASBE | Correcto |
| /administracion/auditoria | ✅ OK | Auditoría \| DEMASBE | "Error" en texto (falso positivo) |
| /administracion/configuracion | ✅ OK | Configuración \| DEMASBE | Correcto |
| /login | ✅ OK | Plataforma DEMASBE... | Título no específico de login |

### Rutas Correctas Encontradas
- Detalle de licitación: `/licitaciones/lic-001` (no `/licitaciones/LIC-2024-001`)
- Detalle de proyecto: `/proyectos/obra-001` (no `/proyectos/OB-001`)
- Editar proyecto: `/proyectos/obra-001/editar` (no `/proyectos/OB-001/editar`)
