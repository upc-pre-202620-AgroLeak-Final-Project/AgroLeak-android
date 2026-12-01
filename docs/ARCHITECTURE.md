# Arquitectura móvil

AgroLeak Mobile usa una arquitectura modular orientada por bounded contexts, alineada con el backend DDD. La app móvil es un **canal de operación**, no un bounded context.

```text
src/app/
├── iam/
├── farm/
├── devices/
├── monitoring/
├── alerts/
├── irrigation/
├── pests/
├── analytics/
├── core/
└── shared/
```

Dentro de cada contexto se usan capas DDD cuando aportan valor:

- `domain/model`: contratos y tipos del negocio.
- `application`: coordinación de casos de uso de UI cuando es necesaria.
- `infrastructure`: adaptadores REST / storage.
- `presentation`: pantallas móviles.

## Separación Web / Mobile

| Web empresarial | Mobile agrícola |
|---|---|
| Gestión completa | Operación de campo |
| CRUD y configuración | Selección rápida de contexto |
| Tablas y filtros | Cards y acciones grandes |
| Analytics detallado | KPIs esenciales |
| Supervisión multi-fundo | Sector activo |
| Administración de devices | Estado operativo de devices |

Ambas apps consumen la misma API y no duplican reglas de negocio del backend.
