# Plantilla de repositorio compartido de tareas

Usa esta estructura vacía para que Asistente ApliArte, Orquestador ApliArte y Motor ApliArte trabajen con el mismo tablero.

## Primeros pasos

1. Descomprime el archivo en una ubicación nueva. La carpeta `plantilla-tareas` será la raíz del tablero.
2. Usa esa misma raíz para las tres herramientas al configurar tu instalación. Para Motor ApliArte, indica la ruta de esa carpeta en la variable de entorno `ERBOLAMM_TASKS_ROOT`. La plantilla no instala ni conecta las herramientas por sí sola.
3. Crea tu primera tarea desde el tablero para que la herramienta genere el archivo con el formato correcto en `por-hacer/`. Escribe un título, el resultado esperado y cómo comprobarlo. Actualiza su estado en el tablero; no hagas copias de la tarjeta.

| Carpeta | Qué contiene |
| --- | --- |
| `por-hacer/` | Tareas pendientes de iniciar. |
| `haciendo/` | Tareas en curso. |
| `hecho/` | Tareas terminadas y verificadas. |
| `propuestas/` | Ideas pendientes de valoración. Si se aceptan, conviértelas en tareas. |

Conserva las cuatro carpetas aunque estén vacías. Si gestionas el tablero con Git, añade un archivo vacío `.gitkeep` en cada carpeta sin tarjetas: Git no registra carpetas vacías. Mantén el tablero privado si contiene información de tu equipo y no incluyas credenciales ni datos personales en las tarjetas.
