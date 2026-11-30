const PASO_MS = 90;
const DURACION_MS = 650;

function animar(elemento, orden) {
  elemento.animate(
    [{ opacity: 0, translate: "0 28px" }, { opacity: 1, translate: "0 0" }],
    { duration: DURACION_MS, delay: orden * PASO_MS, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" },
  );
  elemento.classList.remove("por-aparecer");
}

// El contenido solo se oculta desde JavaScript: sin él, todo queda visible.
export function aparecerAlVer(elementos) {
  const observador = new IntersectionObserver((entradas) => {
    const visibles = entradas.filter((entrada) => entrada.isIntersecting);
    visibles.forEach(({ target }, orden) => {
      observador.unobserve(target);
      animar(target, orden);
    });
  });
  // Lo que ya está en pantalla no se oculta, para que se lea de inmediato.
  const debajo = [...elementos].filter((elemento) => elemento.getBoundingClientRect().top >= innerHeight);
  debajo.forEach((elemento) => {
    elemento.classList.add("por-aparecer");
    observador.observe(elemento);
  });
}
