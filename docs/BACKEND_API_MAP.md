# Backend API Map usado por Mobile

Base DEV: `http://localhost:8081/api/v1`

## IAM
- `POST /iam/auth/register`
- `POST /iam/auth/login`
- `GET /iam/users/me`

## Farm
- `GET /farms`
- `GET /farms/{farmId}/fields`
- `GET /fields/{fieldId}/sectors`
- `GET /sectors/{sectorId}/crops`

Mobile no expone CRUD administrativo completo aunque el backend lo soporte.

## Devices
- `GET /devices`
- `GET /devices/{id}`

## Monitoring
- `GET /monitoring/readings`
- `GET /monitoring/devices/{deviceId}/latest-by-type`
- `GET /monitoring/devices/{deviceId}/summary`

## Alerts
- `GET /alerts`
- `PATCH /alerts/{id}/acknowledge`
- `PATCH /alerts/{id}/resolve`

## Irrigation
- `GET /valves/{deviceId}/latest`
- `POST /valves/{deviceId}/commands`
- `GET /valves/{deviceId}/mode`
- `PUT /valves/{deviceId}/mode`

La confirmación `/valves/commands/{commandId}/confirm` existe, pero representa al dispositivo/actuador; la UI de usuario no la ofrece como acción normal para no falsificar la confirmación física.

## Pests
- `GET /pests/observations`
- `POST /pests/observations`

El request acepta `imageUrl` HTTP(S); no existe upload binario en la API actual.

## Analytics
- `GET /analytics/dashboard`

La app móvil usa solo KPIs esenciales. Los gráficos/analytics complejos quedan en web.
