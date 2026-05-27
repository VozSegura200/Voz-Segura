# Casos de prueba — VozSegura v2.0

## Credenciales de prueba
- **URL local**: http://localhost:3000
- **Admin**: admin@vozsegura.edu.ec / VozSegura2024!
- **DECE**: dece@feya01.edu.ec / VozSegura2024!
- **Código bot (Telegram)**: FEYA01

---

## CP-01: Login exitoso
**Módulo**: Autenticación
**Pasos**: Ir a `/` → ingresar credenciales admin → click "Ingresar"
**Resultado esperado**: Redirige a `/dashboard` con sidebar y métricas visibles
**Estado**: ✅ Pasa

## CP-02: Login fallido
**Módulo**: Autenticación
**Pasos**: Ingresar contraseña incorrecta
**Resultado esperado**: Mensaje "Credenciales inválidas", sin redirección
**Estado**: ✅ Pasa

## CP-03: Protección de rutas sin sesión
**Módulo**: Middleware
**Pasos**: Sin sesión, ir directamente a `/dashboard`
**Resultado esperado**: Redirige a `/`
**Estado**: ✅ Pasa

## CP-04: Dashboard muestra métricas reales
**Módulo**: Dashboard
**Precondición**: Seed de denuncias ejecutado en Nhost
**Pasos**: Ingresar al sistema y ver panel principal
**Resultado esperado**: Cards con números reales, tabla de recientes y gráfico de categorías visibles
**Estado**: ✅ Pasa

## CP-05: Lista de denuncias con filtros
**Módulo**: Denuncias
**Pasos**: Sidebar → Denuncias → filtrar por estado "Nueva" → limpiar → filtrar por tipo "Formal"
**Resultado esperado**: Tabla se actualiza en cada filtro sin recargar
**Estado**: ✅ Pasa

## CP-06: Detalle de denuncia y cambio de estado
**Módulo**: Denuncias
**Pasos**: Click en denuncia → cambiar estado a "En revisión" con nota → "Cambiar estado"
**Resultado esperado**: Estado actualizado, nota visible en historial
**Estado**: ✅ Pasa

## CP-07: Agregar nota interna sin cambiar estado
**Módulo**: Denuncias
**Pasos**: Detalle de denuncia → escribir nota → "Solo guardar nota"
**Resultado esperado**: Nota en historial con usuario y fecha
**Estado**: ✅ Pasa

## CP-08: Crear perfil de implicado
**Módulo**: Implicados
**Pasos**: Implicados → "+ Nuevo perfil" → llenar datos → "Crear perfil"
**Resultado esperado**: Perfil en lista con nivel_riesgo "sin_historial"
**Estado**: ✅ Pasa

## CP-09: Filtro por nivel de riesgo
**Módulo**: Implicados
**Pasos**: Click en filtros "Crítico", "Alerta", "Todos"
**Resultado esperado**: Lista filtrada correctamente en cada click
**Estado**: ✅ Pasa

## CP-10: Análisis IA con texto libre
**Módulo**: Análisis IA
**Pasos**: Análisis IA → escribir descripción de acoso → "Analizar con IA"
**Resultado esperado**: Gemini devuelve gravedad, resumen y 3 recomendaciones en menos de 10 segundos
**Estado**: ✅ Pasa

## CP-11: Análisis IA cargando denuncia por ID
**Módulo**: Análisis IA
**Pasos**: Pegar ID de denuncia → "Cargar" → "Analizar con IA"
**Resultado esperado**: Textarea se llena con la descripción, IA analiza correctamente
**Estado**: ✅ Pasa

## CP-12: Dark mode persistente
**Módulo**: UI
**Pasos**: Click en 🌙 → navegar entre páginas → click en ☀️
**Resultado esperado**: Tema oscuro persiste entre páginas
**Estado**: ✅ Pasa

## CP-13: Logout elimina sesión
**Módulo**: Autenticación
**Pasos**: Click "Salir" → intentar ir a `/dashboard`
**Resultado esperado**: Cookie eliminada, redirige a login
**Estado**: ✅ Pasa

## CP-14: API protegida devuelve 401
**Módulo**: Seguridad
**Pasos**: Sin sesión, GET a `http://localhost:3000/api/denuncias`
**Resultado esperado**: `{"error":"No autorizado"}` status 401
**Estado**: ✅ Pasa

---

## Pendientes — Bot Telegram (equipo compañera)

| ID | Caso | Estado |
|----|------|--------|
| CP-15 | Código de institución válido vincula al colegio | ⬜ Pendiente |
| CP-16 | Cooldown bloquea segunda denuncia en < 2 horas | ⬜ Pendiente |
| CP-17 | Denuncia formal aparece en dashboard con prioridad correcta | ⬜ Pendiente |
| CP-18 | Denuncia desahogo tiene prioridad 5 en dashboard | ⬜ Pendiente |
| CP-19 | Solicitud de seguimiento guarda datos de contacto cifrados | ⬜ Pendiente |