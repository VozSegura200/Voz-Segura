# Sprint Backlog — VozSegura v2.0

## Sprint 1 — Schema y estructura (Semana 7)

| Función | Responsable | Fecha | Estado |
|---------|-------------|-------|--------|
| Schema SQL completo en Nhost (10 tablas + triggers + vistas) | [Tu nombre] | 09/05 | ✅ Done |
| Estructura de carpetas del proyecto | [Tu nombre] | 09/05 | ✅ Done |
| README con stack, instalación y credenciales | [Tu nombre] | 09/05 | ✅ Done |
| .env.example con todas las variables | [Tu nombre] | 09/05 | ✅ Done |
| Tipos TypeScript centralizados | [Tu nombre] | 09/05 | ✅ Done |

**DoD**: Schema ejecutado en Nhost sin errores, estructura visible en GitHub con commit mergeado a main.

---

## Sprint 2 — Autenticación (Semana 7-8)

| Función | Responsable | Fecha | Estado |
|---------|-------------|-------|--------|
| Login con email/password → JWT en cookie httpOnly | [Tu nombre] | 10/05 | ✅ Done |
| Middleware centralizado de protección de rutas | [Tu nombre] | 10/05 | ✅ Done |
| Logout que invalida la cookie | [Tu nombre] | 10/05 | ✅ Done |
| Página de login institucional PUCE × Fe y Alegría | [Tu nombre] | 10/05 | ✅ Done |
| Seed de usuarios admin y DECE en Nhost | [Tu nombre] | 10/05 | ✅ Done |
| Bloqueo por intentos fallidos (5 intentos → 15 min) | [Tu nombre] | 10/05 | ✅ Done |

**DoD**: Login funciona en local, rutas protegidas redirigen a /login si no hay sesión, API devuelve 401 sin cookie.

---

## Sprint 3 — Dashboard de denuncias (Semana 8-9)

| Función | Responsable | Fecha | Estado |
|---------|-------------|-------|--------|
| Rediseño institucional completo (sidebar, header, dark mode) | [Tu nombre] | 11/05 | ✅ Done |
| Cards KPI con métricas reales de Nhost | [Tu nombre] | 11/05 | ✅ Done |
| Lista de denuncias con tabla y filtros por estado/tipo | [Tu nombre] | 11/05 | ✅ Done |
| Vista de detalle de denuncia | [Tu nombre] | 11/05 | ✅ Done |
| Cambio de estado con registro en historial | [Tu nombre] | 11/05 | ✅ Done |
| Notas internas por orientador | [Tu nombre] | 11/05 | ✅ Done |
| Gráfico de denuncias por categoría | [Tu nombre] | 11/05 | ✅ Done |
| Seed de denuncias de prueba (8 casos) | [Tu nombre] | 11/05 | ✅ Done |

**DoD**: Dashboard muestra denuncias reales de Nhost, cambios persisten en BD, historial refleja acciones del orientador.

---

## Sprint 4 — Módulo implicados + acciones + IA (Semana 9-10)

| Función | Responsable | Fecha | Estado |
|---------|-------------|-------|--------|
| API GET/POST /api/implicados | [Tu nombre] | 12/05 | ✅ Done |
| Panel de implicados con nivel de riesgo y filtros | [Tu nombre] | 12/05 | ✅ Done |
| Formulario de nuevo perfil de implicado | [Tu nombre] | 12/05 | ✅ Done |
| API GET/POST /api/acciones | [Tu nombre] | 12/05 | ✅ Done |
| Panel de acciones correctivas con filtros | [Tu nombre] | 12/05 | ✅ Done |
| API POST /api/ia/analizar con Gemini 2.5 Flash | [Tu nombre] | 12/05 | ✅ Done |
| Página de análisis IA con resultado visible | [Tu nombre] | 12/05 | ✅ Done |
| Acceso rápido "Analizar con IA" desde detalle de denuncia | [Tu nombre] | 12/05 | ✅ Done |
| Módulo usuarios (lectura) | [Tu nombre] | 12/05 | ✅ Done |
| Módulo instituciones (lectura) | [Tu nombre] | 12/05 | ✅ Done |

**DoD**: Input usuario → llamada a Gemini → resultado visible en pantalla en < 10 segundos. DECE puede crear perfil de implicado y ver acciones.

---

## Sprint 5 — Documentación y entrega (Semana 10-11)

| Función | Responsable | Fecha | Estado |
|---------|-------------|-------|--------|
| 14 casos de prueba documentados en src/docs/tests/ | [Tu nombre] | 12/05 | ✅ Done |
| Sprint backlog completo actualizado | [Tu nombre] | 12/05 | ✅ Done |
| README con arquitectura, stack e instalación | [Tu nombre] | 12/05 | ✅ Done |
| Schema SQL versionado en infra/sql/ | [Tu nombre] | 12/05 | ✅ Done |
| Variables de entorno documentadas en .env.example | [Tu nombre] | 12/05 | ✅ Done |
| Bot Telegram — webhook y flujo de conversación | [Compañera] | 12/05 | ⬜ Pendiente |
| Casos de prueba del bot (CP-15 a CP-19) | [Compañera] | 12/05 | ⬜ Pendiente |

**DoD**: Todos los módulos del dashboard funcionan en local y en Vercel. Documentación completa en el repositorio GitHub público.

---

## Cronograma Semanas 7-11

| Semana | Fechas | Entregable |
|--------|--------|------------|
| 7 | 05-09 mayo | Sprint 1 (schema + estructura) + Sprint 2 (auth) |
| 8 | 12-16 mayo | Sprint 3 (dashboard + denuncias) |
| 9 | 19-23 mayo | Sprint 4 inicio (implicados + acciones) |
| 10 | 26-30 mayo | Sprint 4 fin (IA) + Sprint 5 inicio (docs) |
| 11 | 02-06 junio | Sprint 5 fin + entrega final + deploy producción |

---

## Definición de Done (DoD global)

Una función se considera completada cuando:
1. La ruta API responde correctamente con datos reales de Nhost
2. La interfaz muestra y actualiza los datos sin recargar la página
3. Existe al menos un caso de prueba documentado en `src/docs/tests/casos-prueba.md`
4. El código está en `main` con PR mergeado y sin errores de compilación
5. La función es accesible en el deploy de Vercel (no solo en localhost)