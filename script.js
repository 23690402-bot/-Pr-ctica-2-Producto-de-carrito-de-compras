function cambiarImagen(ruta) {
  document.getElementById("imagenPrincipal").src = ruta;
}

function mostrarDescripcion() {
  document.getElementById("descripcion").style.display = "block";
}

function ocultarDescripcion() {
  document.getElementById("descripcion").style.display = "none";
}

function resaltarPrecio() {
  let precio = document.getElementById("precio");
  precio.classList.toggle("resaltado");
}
