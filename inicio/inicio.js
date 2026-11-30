import { diasParaNavidad, mensajeNavidad } from "./cuenta.js";

document.querySelector("#cuenta").textContent = mensajeNavidad(diasParaNavidad(new Date()));
