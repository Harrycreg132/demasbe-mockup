# 🏗️ DEMASBE — Reporte Completo de QA / Auditoría UI-UX

**Fecha:** 2026-06-11  
**Auditor:** QA Engineer Senior  
**Scope:** Mockup funcional ERP DEMASBE — Gestión Integral de Obra  
**Total de páginas visitadas:** 30+  
**Total de interacciones probadas:** 80+

---

## 6.1 Resumen Ejecutivo

| Métrica | Valor |
|---------|-------|
| Páginas visitadas | 30 |
| Interacciones probadas | ~85 |
| 🟢 Problemas baja severidad | 8 |
| 🟡 Problemas media severidad | 12 |
| 🔴 Problemas alta severidad | 4 |
| **Estado general** | **Beta** — Listo para stakeholders con reservas, NO para producción |

**Veredicto rápido:** El mockup es visualmente impresionante, con datos mock ricos y una arquitectura de navegación bien pensada. Sin embargo, tiene **errores de React hydration críticos** que deben corregirse antes de cualquier presentación formal, y varias **rutas de detalle faltantes** (licitaciones y proyectos). Es adecuado para demos internas y validación de concepto, pero requiere trabajo de estabilización antes de pasar a producción.

---

## 6.2 Lista de Problemas

### 🔴 [ALTA] Hydration mismatch: `<button>` anidado en `<button>`
- **Ruta:** Todas las páginas (`/`, `/crm`, `/proyectos`, etc.)
- **Componente:** `ThemeToggle` (`components/ui/button.tsx`)
- **Problema:** El `TooltipTrigger` de Base UI renderiza un `<button>` que envuelve el componente `<Button>` de shadcn, generando `<button><button>...</button></button>`. React lanza error de hydration en SSR.
- **Reproducción:** 1. Abrir cualquier página. 2. Abrir consola del navegador. 3. Ver error "In HTML, `<button>` cannot be a descendant of `<button>`".
- **Sugerencia:** Eliminar el `TooltipTrigger` alrededor del `ThemeToggle` o usar `asChild={true}` correctamente para evitar doble botón. Corregir en `components/topbar.tsx`.
- **Evidencia:** Screenshot `console-errors-dashboard.yml` y overlay de Next.js Dev Tools.

### 🔴 [ALTA] Prop `asChild` filtrada al DOM
- **Ruta:** Todas las páginas
- **Componente:** Varios componentes Base UI / shadcn
- **Problema:** React advierte "React does not recognize the `asChild` prop on a DOM element". Esto indica que `asChild` no se está consumiendo y llega al DOM.
- **Reproducción:** Abrir consola en cualquier página.
- **Sugerencia:** Revisar todos los usos de `asChild` en Tooltip, Select, y otros primitivos. Asegurar que la prop se desestructura antes de pasar al elemento DOM.

### 🔴 [ALTA] Script tag dentro de componente React
- **Ruta:** Todas las páginas
- **Componente:** Desconocido (probablemente analytics o configuración)
- **Problema:** "Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client."
- **Sugerencia:** Mover los `<script>` fuera del árbol de React o usar `dangerouslySetInnerHTML` con `<template>` según la sugerencia de React.

### 🔴 [ALTA] Overlay de Next.js Dev Tools interfiere con interacciones
- **Ruta:** Todas las páginas en modo desarrollo
- **Componente:** Next.js Dev Tools (versión 16.2.6)
- **Problema:** El botón "Open issues overlay" captura clics y despliega un modal de errores que bloquea la UI. Al hacer clic en el menú de usuario, se abre el overlay en lugar del dropdown.
- **Reproducción:** Hacer clic en el avatar "LG" del topbar → se abre overlay de errores en lugar del menú de usuario.
- **Sugerencia:** Corregir los errores subyacentes para que el overlay no tenga issues que mostrar, o deshabilitar Next.js Dev Tools en builds de demo.

---

### 🟡 [MEDIA] Rutas de detalle incorrectas en especificación
- **Ruta esperada:** `/licitaciones/LIC-2024-001`
- **Ruta real:** `/licitaciones/lic-001`
- **Problema:** La especificación de pruebas indica rutas que no existen. Los detalles de licitaciones usan IDs `lic-001` a `lic-007`.
- **Sugerencia:** Actualizar la documentación de pruebas o implementar redirecciones de las rutas antiguas a las nuevas.

### 🟡 [MEDIA] Rutas de proyecto incorrectas en especificación
- **Ruta esperada:** `/proyectos/OB-001`, `/proyectos/OB-001/editar`
- **Ruta real:** `/proyectos/obra-001`, `/proyectos/obra-001/editar`
- **Problema:** Los IDs de obra usan prefijo `obra-` no `OB-`.
- **Sugerencia:** Actualizar documentación o normalizar IDs.

### 🟡 [MEDIA] Selector de obra muestra empresas como opciones
- **Ruta:** `/` (Dashboard)
- **Componente:** Selector de obra activa (Topbar)
- **Problema:** El dropdown de "Seleccionar obra activa" muestra 10 opciones: las 3 empresas + 7 obras. Las empresas no deberían aparecer en el selector de obra.
- **Reproducción:** Hacer clic en el selector de obra del topbar.
- **Sugerencia:** Filtrar las opciones para excluir empresas del selector de obra.

### 🟡 [MEDIA] Nomenclatura de tabs inconsistente vs. especificación
- **Ruta:** `/proyectos/obra-001`
- **Problema:** Los tabs se llaman "Resumen", "Estructura (WBS)", "Módulos de la obra" en lugar de "Información", "WBS", "Hitos" como indica el spec.
- **Sugerencia:** Alinear nombres de tabs con la terminología del dominio usada en el spec.

### 🟡 [MEDIA] Tabs faltantes o renombrados en varios módulos
- **Licitaciones:** Falta tab "Estadísticas" (spec indica 2 tabs: Licitaciones y Estadísticas)
- **Compras:** Falta tab "Catálogo de Proveedores" (spec indica 4 tabs, solo hay 3)
- **SSPA/HSE:** Tabs renombrados y fusionados: "ATS/JSA, charlas y EPP" combina 2 tabs del spec.
- **Maquinaria:** "Combustible y vigencias" vs "Combustible y Rendimiento" en spec.
- **Contabilidad:** Nombres abreviados: "CxC / CxP" vs "Cartera CxC/CxP" en spec.

### 🟡 [MEDIA] Formato de moneda inconsistente
- **Ruta:** `/contratos`
- **Problema:** El monto se muestra como "$184,520,000M" (coma + M al final), lo cual es confuso. Debería ser "$184.5 M" o "$184,520,000 MXN".
- **Sugerencia:** Unificar formato de moneda a `$#,###,###.## M` o `$#,###,### MXN`.

### 🟡 [MEDIA] Título de /login no específico
- **Ruta:** `/login`
- **Problema:** El título de pestaña es "Plataforma DEMASBE | Gestión Integral de Obra" igual que el dashboard, en lugar de "Iniciar sesión | DEMASBE".
- **Sugerencia:** Cambiar el `<title>` de la página de login.

### 🟡 [MEDIA] Tab "Bandeja6" en Notificaciones
- **Ruta:** `/notificaciones`
- **Problema:** El tab se llama "Bandeja6" en lugar de "Bandeja". El número de notificaciones no leídas se concatenó al label del tab.
- **Sugerencia:** Separar el badge del label del tab.

### 🟡 [MEDIA] Breadcrumbs con links a "#"
- **Ruta:** Varias (`/`, `/licitaciones`, `/proyectos`)
- **Problema:** Los breadcrumbs de primer nivel apuntan a `#` (ej: "Análisis", "Comercial", "Obra") en lugar de rutas reales.
- **Sugerencia:** Definir rutas padre reales o remover el atributo href de los breadcrumbs sin ruta.

---

### 🟢 [BAJA] Links placeholder con `#` en sidebar
- **Ruta:** Sidebar global
- **Problema:** "Gestión Documental" y "Reportes" apuntan a `#`. No generan error 404 pero tampoco navegan.
- **Sugerencia:** Agregar tooltip "Próximamente" o deshabilitar visualmente los items no implementados.

### 🟢 [BAJA] Formulario /proyectos/nueva sin campos de monto
- **Ruta:** `/proyectos/nueva`
- **Problema:** El spec menciona "montos" como campo del formulario, pero solo hay Moneda (disabled MXN) sin inputs para presupuesto o monto contratado.
- **Sugerencia:** Agregar campos de monto si son requeridos en el flujo de alta de obra.

### 🟢 [BAJA] Dashboards (BI) breadcrumb apunta a `#`
- **Ruta:** `/`
- **Problema:** Aunque el sidebar link apunta a `/`, el breadcrumb "Dashboards (BI)" apunta a `#`.
- **Sugerencia:** Sincronizar breadcrumb con la ruta real.

### 🟢 [BAJA] Snapshot de accesibilidad truncado en algunas páginas
- **Ruta:** `/login`, `/proyectos`, etc.
- **Problema:** El snapshot de Playwright a veces no captura todo el contenido de la página (archivos de <100 líneas para páginas complejas).
- **Nota:** Esto es un comportamiento del MCP de Playwright, no un bug de la aplicación. Se mitigó con evaluaciones JS.

---

## 6.3 Problemas de Consistencia

| Área | Inconsistencia | Severidad |
|------|---------------|-----------|
| **Nomenclatura tabs** | "Resumen" vs "Información", "Estructura (WBS)" vs "WBS", "Módulos de la obra" vs "Hitos" | 🟡 |
| **Nombres de módulos en títulos** | Algunos muy largos ("Presupuestos y Precios Unitarios (APU)") vs otros cortos ("Contratos") | 🟢 |
| **Formato de moneda** | "$184,520,000M" vs "$8.5 M" vs "$110 k" — falta estandarización | 🟡 |
| **Fechas** | "04 mar 2025" (dd MMM yyyy) consistente en licitaciones, pero en alertas usa "30/06/2025" (dd/mm/yyyy) | 🟡 |
| **Breadcrumbs** | Algunos links a `#`, otros a rutas reales | 🟡 |
| **Status badges** | "En ejecución", "Por iniciar", "Suspendida", "Ganada", "Perdida" — colores semánticos presentes pero no verificados exhaustivamente | 🟢 |
| **Badges en sidebar** | "3", "5", "2" — correctos y consistentes | ✅ |

---

## 6.4 Problemas de UI/UX

| Problema | Ubicación | Severidad |
|----------|-----------|-----------|
| Overlay de Next.js Dev Tools bloquea interacciones | Global | 🔴 |
| Selector de obra mezcla empresas y obras | Topbar | 🟡 |
| Tab "Bandeja6" mal formateado | /notificaciones | 🟡 |
| Foco visible presente pero outline usa color `oklab` extraño | Global | 🟢 |
| Sidebar colapsa correctamente a 48px con iconos | Global | ✅ |
| Mobile: sidebar oculto, sin scroll horizontal | 375px viewport | ✅ |
| Tabs cambian contenido correctamente | Todos los módulos | ✅ |
| Login: validación funciona con campos vacíos | /login | ✅ |

---

## 6.5 Problemas de Datos Mock

| Problema | Ubicación | Severidad |
|----------|-----------|-----------|
| Monto de contrato formateado como "$184,520,000M" | /contratos | 🟡 |
| Selector de obra incluye empresas como opciones | Topbar | 🟡 |
| Tabla de RH/Nómina muestra 5 filas (spec pide 7 empleados) | /rh-nomina | 🟢 |
| Estimaciones muestra 5 items (spec pide 5 estimaciones) | /estimaciones | ✅ |
| Licitaciones muestra 7 filas (spec pide 7) | /licitaciones | ✅ |
| Proyectos muestra 7 obras (spec pide 7) | /proyectos | ✅ |
| QA/QC: 8 juntas en soldadura (spec pide 8), 6 NDTs (spec pide 6) | /qa-qc | ✅ |
| Usuarios: 7 filas (spec pide 7) | /administracion/usuarios | ✅ |
| Roles: 17 módulos (spec pide 17) | /administracion/roles | ✅ |

---

## 6.6 Recomendaciones de Mejora

1. **Corregir hydration errors ANTES de cualquier demo** — los errores de `<button>` anidado y `asChild` son visibles en consola y activan el overlay de Next.js Dev Tools, arruinando la experiencia.

2. **Normalizar rutas de detalle** — Implementar redirecciones de `/licitaciones/LIC-2024-001` → `/licitaciones/lic-001` y `/proyectos/OB-001` → `/proyectos/obra-001`, o documentar las rutas correctas.

3. **Estandarizar formato de moneda** — Usar una función helper única: `$#,###,###.## M` o `$#,###,### MXN`.

4. **Separar badges de labels en tabs** — El "6" de notificaciones no debe concatenarse al label "Bandeja".

5. **Deshabilitar visualmente links no implementados** — "Gestión Documental", "Reportes" deberían mostrarse como disabled con tooltip "Próximamente".

6. **Agregar campos de monto al formulario de nueva obra** — Si el flujo de negocio lo requiere.

7. **Corregir títulos de página** — Login debería tener título específico.

8. **Verificar contraste en tema oscuro** — Tomar screenshots de todas las páginas en dark mode antes de la presentación.

9. **Implementar tab "Estadísticas" en Licitaciones** — El spec lo requiere.

10. **Agregar "Catálogo de Proveedores" en Compras** — El spec lo requiere.

---

## 6.7 Veredicto Final

### ¿El mockup está listo para presentar a stakeholders tal cual?
**Sí, con reservas.** Es visualmente atractivo, navegable, y los datos mock son ricos y convincentes. La navegación entre módulos funciona bien. Sin embargo:

- **NO mostrar con la consola abierta** — los hydration errors son evidentes.
- **Evitar hacer clic en el menú de usuario** — el overlay de Next.js Dev Tools se abre y arruina la demo.
- **Evitar navegar a rutas de detalle antiguas** — usar `/licitaciones/lic-001` y `/proyectos/obra-001`.

### ¿Qué se necesita corregir ANTES de una presentación formal?
1. 🔴 Corregir hydration errors (button anidado, asChild).
2. 🔴 Deshabilitar o mitigar el overlay de Next.js Dev Tools.
3. 🟡 Corregir tab "Bandeja6" → "Bandeja".
4. 🟡 Estandarizar formato de moneda en /contratos.
5. 🟡 Corregir título de /login.
6. 🟢 Deshabilitar visualmente links a "#" en sidebar.

**Tiempo estimado:** 4-8 horas de trabajo frontend.

### ¿Qué se necesita para migrar de mockup a aplicación de producción?
1. **Backend real:** APIs REST/GraphQL para todos los módulos.
2. **Autenticación:** JWT/OAuth2 con manejo de sesiones.
3. **Base de datos:** Modelo relacional para obras, contratos, estimaciones, etc.
4. **Pruebas:** Unit tests para componentes, integration tests para APIs.
5. **Optimización:** Code splitting, lazy loading de módulos pesados (Gantt, gráficas).
6. **Accesibilidad:** ARIA labels completos, skip links, focus trapping en modales.
7. **Seguridad:** Sanitización de inputs, CSRF tokens, rate limiting.
8. **Observabilidad:** Logging de errores, métricas de performance.
9. **Documentación:** Storybook para componentes, OpenAPI para backends.

**Tiempo estimado:** 3-6 meses con equipo de 3-5 desarrolladores.

---

## Anexos: Screenshots Capturados

- `dashboard-light.png` — Dashboard en tema claro
- `dashboard-dark.png` / `dashboard-dark-verify.png` — Dashboard en tema oscuro
- `dashboard-mobile.png` — Dashboard en viewport 375px
- `proyectos-dark.png` — Proyectos en tema oscuro
- `presupuestos-dark.png` — Presupuestos en tema oscuro
- `notificaciones-click.png` — Popover de notificaciones abierto
- `menu-usuario.png` — Menú de usuario (con overlay de dev tools visible)
- `login-validation.png` — Formulario de login con validación de errores
- `screenshot-crm.png` — CRM
- `screenshot-licitaciones.png` — Licitaciones
- `screenshot-proyectos.png` — Proyectos
- `screenshot-proyectos_nueva.png` — Nueva obra
- `screenshot-presupuestos.png` — Presupuestos
- `screenshot-contratos.png` — Contratos
- `screenshot-estimaciones.png` — Estimaciones
- `screenshot-qa-qc.png` — QA/QC
- `screenshot-compras.png` — Compras
- `screenshot-almacen.png` — Almacén
- `screenshot-rh-nomina.png` — RH/Nómina
- `screenshot-cfdi.png` — CFDI
- `screenshot-notificaciones.png` — Notificaciones
- `screenshot-login.png` — Login

---

*Fin del reporte.*
