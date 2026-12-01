# AgroLeak Mobile — cierre pre-final

- Credenciales demo actualizadas a `maestro@agroleak.local`.
- Producción apunta a `https://agroleak-backend.onrender.com`.
- La selección de sector usa el `GATEWAY` como nodo de control cuando no existe un device `VALVE` separado.
- `AUTO_SAFE` se oculta de la interfaz: la pre-final expone solo monitoreo y control manual.
- Los comandos de riego se presentan como solicitud -> confirmación del nodo IoT; el usuario no confirma manualmente la ejecución.
- Inicio calcula la pérdida de caudal del sector activo y destaca una posible fuga desde 25%.
- Conteo de alertas del inicio prioriza el sector activo.
- Se mantienen IDs técnicos solo internamente; no se agregan UUIDs a la interfaz.
- Experiencia mobile permanece orientada a campo y separada de la interfaz web administrativa.
