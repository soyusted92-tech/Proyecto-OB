# Cambio de turno · Outbound

App de Vue 3 para entregar incidencias pendientes al siguiente turno de Amazon SVQ1 Outbound.

## Desarrollo

Desde la carpeta de Outbound, ejecuta:

    npm install
    npm run dev

Abre la dirección que muestra Vite. Usa npm run build para compilar y npm run preview para probar la compilación.

## Estructura

- src/views contiene Incidencias, Registrar y Resumen.
- src/components contiene el encabezado y la tarjeta de incidencia.
- src/router.js define las rutas y permite usar Atrás y Adelante.
- src/outboundState.js gestiona las incidencias, los turnos y el guardado local.

El navegador guarda los datos por dirección. Los registros de la versión abierta como archivo quedan en esa dirección.
