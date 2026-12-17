# Semana 13 — Componentes, listas y rutas

## Prueba de teclado

| Comprobación | Resultado |
| --- | --- |
| Con Tab, el foco pasa por la tarjeta y la barra de navegación en orden de lectura | Sí |
| Se ve claramente qué elemento tiene el foco | Sí |
| Los botones «Reserva» de las clases llenas no reciben el foco | Sí |
| La barra marca la página actual (color, negrita y línea) | Al principio no salía la línea: `border-transparent` ganaba a `border-primary`. Corregido con `border-t-primary`. Ahora sí |
| Al reservar en el Calendario aparece «Reserva feta: …» | Al principio el mensaje quedaba arriba, fuera de la pantalla. Corregido dejándolo fijo arriba (`sticky`). Ahora sí |
| El foco no queda tapado por la barra de abajo | Sí |

## Rutas

| Dirección | Página que se ve |
| --- | --- |
| `/` | Inicio (redirige a `/inici`) |
| `/calendari` | Calendario |
| `/perfil` | Perfil |
| `/piscina` | Inicio: la ruta no existe y `{ path: '**', redirectTo: 'inici' }` la manda a la página de inicio |
