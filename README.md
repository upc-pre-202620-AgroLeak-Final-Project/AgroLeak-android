# AgroLeak Mobile — Ionic + Angular

Aplicación móvil de campo para AgroLeak. **No replica la aplicación web empresarial**: prioriza operación rápida para agricultor, técnico y operador de campo, mientras la web queda orientada a administración, configuración, reportes y análisis.

## Stack

- Ionic 8 + Angular 20 + TypeScript
- Capacitor 7
- Capacitor Camera, Preferences y Network
- RxJS + Angular HttpClient
- REST API AgroLeak Spring Boot
- DDD por bounded contexts en frontend
- i18n ES/EN

## Arquitectura funcional

```text
Web empresarial (Angular) ─┐
                           ├── AgroLeak REST API / Spring Boot ── PostgreSQL
Mobile agrícola (Ionic) ───┘
```

La app móvil usa los mismos bounded contexts de negocio, pero expone únicamente flujos útiles en campo:

- `iam`: login, registro, sesión, perfil.
- `farm`: selección de fundo/sector activo.
- `devices`: consulta operativa de dispositivos.
- `monitoring`: caudal, presión, humedad e histórico simple.
- `alerts`: activas/reconocidas/resueltas y acciones ACK/RESOLVE.
- `irrigation`: OPEN/CLOSE, modo y estado del comando.
- `pests`: observaciones y captura local.
- `analytics`: KPIs esenciales del día.

Cada bounded context conserva `domain/model`, `infrastructure`, `presentation` y/o `application` cuando corresponde.

## Requisitos

- Node.js >= 20.19 y < 23
- npm
- Ionic CLI opcional para `ionic serve`
- AgroLeak Backend levantado

## Ejecutar en VS Code

```bash
npm install
npm start
```

Abre:

```text
http://localhost:8100
```

También puedes instalar Ionic CLI:

```bash
npm install -g @ionic/cli
ionic serve --port 8100
```

## Backend local

La configuración de desarrollo está en:

```text
src/environments/environment.ts
```

Y apunta a:

```text
Backend: http://localhost:8081
API:     http://localhost:8081/api/v1
```

**CORS:** para usar `ionic serve`, el backend debe permitir `http://localhost:8100` además de los origins de la web. En producción, reemplaza el placeholder de `environment.production.ts` por el dominio público real del backend.

## Login demo

Si los datos demo del backend siguen habilitados:

```text
Email: maestro@agroleak.local
Password: AgroLeakDemo2026!
```

También se puede registrar una cuenta desde la app usando `/api/v1/iam/auth/register`.

## Flujo sugerido para la exposición

1. Login.
2. Perfil → Fondo/Sector y seleccionar contexto de trabajo.
3. Inicio: ver caudal, presión, humedad, alertas y estado de válvula.
4. Monitoreo: refrescar lecturas e histórico reciente.
5. Alertas: reconocer o resolver una alerta.
6. Riego: solicitar OPEN/CLOSE y explicar que `PENDING` no equivale a acción confirmada.
7. Plagas: revisar observaciones y abrir la cámara.
8. Explicar que la captura local todavía no se sube automáticamente porque el backend actual registra `imageUrl` HTTP(S), no un archivo binario.

## Capacitor

Después de `npm install` y `npm run build`:

```bash
npx cap add android
npx cap add ios
npx cap sync
```

Luego:

```bash
npx cap open android
npx cap open ios
```

Android Studio/Xcode y sus SDKs son necesarios para compilaciones nativas. Las carpetas `android/` e `ios/` no están incluidas en este ZIP para mantenerlo liviano.

## UX móvil

La interfaz está diseñada para campo:

- navegación inferior;
- botones táctiles grandes;
- cards en lugar de tablas;
- información crítica antes que configuración;
- alto contraste;
- pull-to-refresh;
- estados online/offline;
- confirmación antes de abrir/cerrar válvula;
- diferencia explícita entre comando solicitado y acción confirmada.

## Offline

Actualmente se implementa:

- detección de conectividad;
- banner offline;
- cache local simple para últimas lecturas, alertas y KPIs.

**Pendiente:** sincronización offline completa, cola de comandos, resolución de conflictos y sincronización segura posterior. En particular, la app nunca marca una válvula como confirmada sin respuesta del backend/dispositivo.

## Plagas / Edge AI

La cámara funciona como captura local/preview con Capacitor. El backend actual acepta observaciones con `imageUrl` HTTP(S), pero no incluye un endpoint de upload binario. Por ello:

- captura local: implementada;
- registro de observación por API: implementado;
- upload automático de imagen: **por confirmar**;
- inferencia Edge AI real: **por confirmar / roadmap**;
- confirmación agronómica de una inferencia: **por confirmar**.

## Pendiente — 20% restante

- sincronización offline avanzada;
- push notifications reales;
- upload de imágenes y pipeline Edge AI real;
- MQTT directo / tiempo real avanzado;
- GIS y mapas;
- reglas móviles adicionales que todavía no estén definidas en backend;
- hardening de almacenamiento seguro del JWT según plataforma de producción.

Consulta `docs/` para arquitectura, mapa de API, alcance y guía visual.
