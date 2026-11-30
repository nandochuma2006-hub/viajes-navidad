const COPOS = 45;
const alAzar = (min, max) => min + Math.random() * (max - min);

function crearCopo() {
  const copo = document.createElement("span");
  const duracion = alAzar(8, 18);
  const tamano = alAzar(3, 8);
  Object.assign(copo.style, {
    left: `${alAzar(0, 100)}%`,
    width: `${tamano}px`,
    height: `${tamano}px`,
    opacity: alAzar(0.4, 0.95),
    animationDuration: `${duracion}s`,
    animationDelay: `${-alAzar(0, duracion)}s`,
  });
  copo.style.setProperty("--deriva", `${alAzar(-60, 60)}px`);
  return copo;
}

export function nevar(contenedor) {
  const nieve = document.createElement("div");
  nieve.className = "nevada";
  nieve.setAttribute("aria-hidden", "true");
  nieve.append(...Array.from({ length: COPOS }, crearCopo));
  contenedor.append(nieve);
}
