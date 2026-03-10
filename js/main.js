import { ajustarNavbar } from "./components/navbar.js";
import { modal } from "./components/modal.js";
import { cargarGaleria } from "./components/galeria.js";
import { cargarTipologias } from "./components/tipologias.js";
import { activarAnimaciones } from "./utils/animaciones.js";
import { initVideos } from "./components/videos.js";
import { initContact } from "./contact.js";

document.addEventListener("DOMContentLoaded", async () => {
    ajustarNavbar();
    modal.init();
    await cargarGaleria();
    await cargarTipologias();
    activarAnimaciones();
    initVideos();
    initContact();
});
