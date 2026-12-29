# Presupuesto de arreglos

Calculadora web para armar presupuestos de arreglos de ropa y enviarlos por WhatsApp. Está pensada para modistas, costureras y talleres chicos que quieren presupuestar rápido desde el celular.

Página en vivo: https://presupuesto.sils.workers.dev

## Qué hace

- Carga los datos del cliente: nombre y WhatsApp.
- Permite elegir trabajos de los tarifarios, por sector, con cantidad y precio editable.
- Suma insumos y extras que no están en el tarifario (cierres, botones, elásticos).
- Calcula el total, con opción de sumar un 10 % si ponés vos los hilos y de aplicar un descuento en porcentaje.
- Arma el texto del presupuesto listo para enviar por WhatsApp o copiar.
- Permite guardar precios propios, así no hay que retocarlos cada vez.
- Guarda el nombre del taller y el alias o CBU para transferencias. El alias solo aparece en el mensaje cuando la forma de pago es Transferencia.
- Funciona como app instalable en el celular (tiene manifest e íconos).

## Cómo se usa

1. Completá el nombre del cliente y su WhatsApp, sin 0 ni 15.
2. Escribí el nombre de tu taller y tu alias, una sola vez. Quedan guardados en el dispositivo.
3. Abrí un sector, elegí el trabajo, ajustá precio y cantidad, y tocá Agregar.
4. Si hace falta, sumá insumos y extras.
5. En Total, elegí la forma de pago, el descuento y si ponés los hilos.
6. Tocá Enviar por WhatsApp o Copiar texto.
7. Para empezar de nuevo, tocá Nuevo presupuesto. Esto borra los datos del cliente y los trabajos, pero no el taller ni el alias.

## Estructura del proyecto

El código sigue el patrón MVC, separado en tres capas:

- `index.html`: la página, con los estilos y los campos fijos.
- `model.js`: el Modelo. Datos de los tarifarios, líneas del presupuesto, precios propios, cálculos y guardado en localStorage.
- `view.js`: la Vista. Arma y actualiza lo que se ve en pantalla y el texto del mensaje. No guarda estado.
- `controller.js`: el Controlador. Conecta los eventos de la vista con las operaciones del modelo.
- `tarifarios.js`: los precios y trabajos de cada sector.
- `manifest.json`, `logo.jpeg` e íconos: lo necesario para instalarla como app.
- `Presupuestos de arreglos.md`: notas del proyecto.
- `LICENSE`: licencia.

## Datos que se guardan en el dispositivo

Todo se guarda en el navegador de quien la usa, con localStorage. No hay servidor ni base de datos.

- `precios-propios`: los precios que la persona guardó como suyos.
- `taller`: el nombre del taller.
- `alias`: el alias o CBU para transferencias.

Si se borran los datos del navegador, se pierden. Los demás dispositivos no comparten estos datos.

## Cómo actualizar los precios del tarifario

Los precios base están en `tarifarios.js`. Cada sector tiene un texto con grupos que empiezan con `#` y trabajos con la forma `nombre|precio`. Si un trabajo tiene variantes, lleva un precio por cada una, separados por `|`. Para actualizarlos, editá ese archivo y volvé a subirlo.

## Publicación

El proyecto está en GitHub y se publica con Cloudflare Workers. Al subir cambios al repositorio, la página se actualiza sola en uno o dos minutos.

## Cómo agregar una función nueva

Seguí el mismo recorrido que el alias, que pasa por las cuatro capas:

1. `index.html`: el campo nuevo.
2. `model.js`: el valor y su función de guardado.
3. `view.js`: leer el campo, mostrarlo y escuchar los cambios.
4. `controller.js`: conectar la vista con el modelo.

## Para adaptarla a otro rubro

Cambiá los trabajos y precios en `tarifarios.js`, el nombre y los colores en `index.html`, y el logo y los íconos. El resto del código se reutiliza igual.

## Tecnologías

HTML, CSS y JavaScript puro, sin librerías. Patrón MVC.

## Licencia

Distribuido bajo la licencia GPL 3.0. Ver el archivo `LICENSE`.
