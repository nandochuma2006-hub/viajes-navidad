import { aparecerAlVer } from "./aparecer.js";
import { nevar } from "./nieve.js";

const ANIMABLES = ".texto > *, main > h1, .entrada, .destinos li, details, figure, .lista li";
const prefiereCalma = matchMedia("(prefers-reduced-motion: reduce)").matches;
const portada = document.querySelector(".portada");

if (!prefiereCalma) {
  if (portada) nevar(portada);
  aparecerAlVer(document.querySelectorAll(ANIMABLES));
}
