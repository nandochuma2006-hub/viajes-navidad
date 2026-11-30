import { nevar } from "./nieve.js";

const prefiereCalma = matchMedia("(prefers-reduced-motion: reduce)").matches;
const portada = document.querySelector(".portada");

if (portada && !prefiereCalma) nevar(portada);
