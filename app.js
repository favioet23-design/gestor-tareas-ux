const form = document.getElementById("form-tarea");
const inputTarea = document.getElementById("tarea");
const selectPrioridad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btn-agregar");
const btnLimpiar = document.getElementById("btn-limpiar");
const lista = document.getElementById("lista");
const total = document.getElementById("total");
const mensaje = document.getElementById("mensaje");

let tareas = [];

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + tipo;
}

inputTarea.addEventListener("input", function () {
  btnAgregar.disabled = inputTarea.value.trim().length === 0;
});

function renderizar() {
  lista.innerHTML = "";
  total.textContent = tareas.length;

  tareas.forEach(function (item, idx) {
    const li = document.createElement("li");
    li.className = "item-tarea";

    const info = document.createElement("div");
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "Prioridad " + item.prioridad;

    const texto = document.createElement("div");
    texto.textContent = item.texto;

    info.appendChild(badge);
    info.appendChild(texto);

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "btn-borrar";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.setAttribute("aria-label", "Eliminar tarea " + item.texto);

    btnEliminar.addEventListener("click", function () {
      if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
        tareas.splice(idx, 1);
        renderizar();
        mostrarMensaje("Tarea eliminada.", "error");
      }
    });

    li.appendChild(info);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const textoLimpio = inputTarea.value.trim();
  if (!textoLimpio) return;

  tareas.push({ texto: textoLimpio, prioridad: selectPrioridad.value });
  inputTarea.value = "";
  btnAgregar.disabled = true;
  renderizar();
  mostrarMensaje("Tarea agregada correctamente.", "exito");
  inputTarea.focus();
});

btnLimpiar.addEventListener("click", function () {
  if (tareas.length === 0) {
    mostrarMensaje("La lista ya está vacía.", "info");
    return;
  }
  if (confirm("¿Seguro que quieres borrar todas las tareas?")) {
    tareas = [];
    renderizar();
    mostrarMensaje("Todas las tareas fueron eliminadas.", "error");
  }
});