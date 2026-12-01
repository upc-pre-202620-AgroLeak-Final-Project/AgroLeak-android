# Alcance Mobile

## Implementado

- Login/registro y JWT.
- Persistencia de token encapsulada con Preferences + fallback web.
- Selector Fundo → Field → Sector.
- Selección automática de dispositivo de monitoreo y válvula por sector.
- Home de campo con métricas rápidas.
- Monitoring: últimas lecturas, resumen e histórico.
- Alertas: Active/Acknowledged/Resolved.
- Irrigation: OPEN/CLOSE con confirmación humana previa; estado pendiente/confirmado/fallido.
- Modos MONITOR_ONLY / MANUAL / AUTO_SAFE mostrados según backend.
- Pests: listado, captura local y alta por API cuando se dispone de URL HTTP(S).
- Devices: consulta operativa.
- Analytics móvil resumido.
- ES/EN.
- Estado de conectividad y cache local básica.

## Por confirmar / no inventado

1. **Offline transaccional:** no hay contrato de sincronización/cola de comandos; solo cache de lectura.
2. **Válvula offline:** nunca se asume ejecución sin confirmación.
3. **Upload de imagen:** backend actual no ofrece endpoint binario.
4. **Edge AI:** captura preparada, inferencia real no implementada en API actual.
5. **Confirmación agronómica:** una inferencia no se convierte automáticamente en plaga confirmada.
6. **Push notifications:** pendiente de infraestructura y política de notificaciones.
