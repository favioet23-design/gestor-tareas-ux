# Auditoría UX/UI — Gestor de Tareas

## 1. Evaluación con las Heurísticas de Nielsen

| Heurística | Problema detectado (Antes) | Solución aplicada (Después) |
| :--- | :--- | :--- |
| **Visibilidad del estado** | Al agregar o borrar tareas no aparece ningún mensaje confirmando la acción. | Se agregó un área de estado (`role="status"`) que confirma cada acción («Tarea agregada», «Lista vaciada»). |
| **Coincidencia con el mundo real** | El botón dice solo `+` y el enlace `BORRAR TODO` tiene estética de advertencia agresiva sin contexto. | Se usaron textos claros y naturales: «Agregar tarea» y «Limpiar lista». |
| **Control y libertad** | Hacer clic en `BORRAR TODO` elimina todas las tareas al instante sin preguntar ni permitir cancelar. | Se incorporó un diálogo `confirm()` antes de vaciar la lista o eliminar tareas individuales. |
| **Prevención de errores** | Permite agregar tareas completamente vacías o con solo espacios al pulsar `+`. | El botón «Agregar tarea» se mantiene deshabilitado (`disabled`) mientras el campo esté vacío. |
| **Reconocer, no recordar** | El campo usa solo `placeholder`; al escribir desaparece la etiqueta y se pierde la referencia. | Se añadieron etiquetas `<label>` fijas y visibles encima de cada campo. |

## 2. Aplicación de Leyes de Usabilidad

* **Ley de Fitts:** El botón principal «Agregar tarea» ocupa todo el ancho disponible (`flex: 1`) con altura táctil de `44px`, separado `16px` de «Limpiar lista» para evitar clics accidentales.
* **Ley de Hick:** Se redujeron las 9 opciones desordenadas del selector a solo 3 niveles claros de prioridad (`Alta`, `Media`, `Baja`) para acelerar la elección.
* **Ley de Miller:** La pantalla se organizó en dos bloques claros (1. Registro de tarea y 2. Lista de pendientes) limitando la información de cada tarjeta a 3 datos clave.