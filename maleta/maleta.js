const CLAVE = "viajes-navidad:maleta";
const casillas = [...document.querySelectorAll(".lista input")];
const avance = document.querySelector("#avance");

function leer() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(datos) ? datos : [];
  } catch (error) {
    console.warn("No se pudo leer la maleta guardada", error);
    return [];
  }
}

function marcadas() {
  return casillas.filter((casilla) => casilla.checked).map((casilla) => casilla.value);
}

function mostrarAvance(aviso = "") {
  avance.textContent = `${marcadas().length} de ${casillas.length} cosas guardadas. ${aviso}`.trim();
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(marcadas()));
    mostrarAvance();
  } catch (error) {
    console.warn("No se pudo guardar la maleta", error);
    mostrarAvance("Este navegador no permite conservar la lista.");
  }
}

const guardadas = leer();
casillas.forEach((casilla) => {
  casilla.checked = guardadas.includes(casilla.value);
  casilla.addEventListener("change", guardar);
});
mostrarAvance();
