const SECCIONES = [
  { carpeta: "", nombre: "Viajes de Navidad" },
  { carpeta: "destinos/", nombre: "Destinos" },
  { carpeta: "tradiciones/", nombre: "Tradiciones" },
  { carpeta: "postales/", nombre: "Postales" },
  { carpeta: "maleta/", nombre: "Maleta" },
];

// La raíz se calcula desde este archivo para que funcione en GitHub Pages.
const raiz = new URL("../", import.meta.url);
const actual = location.pathname.replace(/index\.html$/, "");

function crearEnlace({ carpeta, nombre }) {
  const url = new URL(carpeta, raiz);
  const enlace = Object.assign(document.createElement("a"), { href: url.href, textContent: nombre });
  if (url.pathname === actual) enlace.setAttribute("aria-current", "page");
  const item = document.createElement("li");
  item.append(enlace);
  return item;
}

const menu = document.createElement("nav");
menu.className = "menu";
menu.setAttribute("aria-label", "Principal");
const lista = document.createElement("ul");
lista.append(...SECCIONES.map(crearEnlace));
menu.append(lista);
document.body.prepend(menu);

const pie = document.createElement("footer");
pie.className = "pie";
pie.textContent = "Buen viaje y feliz Navidad.";
document.body.append(pie);
