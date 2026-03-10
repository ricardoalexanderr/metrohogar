import { checkImage, qs } from "../utils/helpers.js";
import { modal } from "./modal.js";

export async function cargarTipologias() {
    const contenedor = qs("#tipologia-grid");
    if (!contenedor) return;

    const rutas = [
        "tipologias/IMG-20251115-WA0030.jpg",
        "tipologias/IMG-20251115-WA0031.jpg",
        "tipologias/IMG-20251115-WA0032.jpg",
        "tipologias/IMG-20251115-WA0033.jpg",
        "tipologias/IMG-20251115-WA0034.jpg",
        "tipologias/IMG-20251115-WA0035.jpg"
    ];

    let encontradas = false;

    for (const ruta of rutas) {
        if (await checkImage(ruta)) {
            encontradas = true;

            const card = document.createElement("div");
            card.className = "cursor-pointer rounded-xl overflow-hidden shadow-md hover:scale-105 transition";

            card.innerHTML = `<img src="${ruta}" alt="Tipología" title="Tipología" class="w-full h-28 sm:h-36 md:h-40 object-cover" />`;

            card.addEventListener("click", () =>
                modal.abrir(ruta, "Tipología", "Plano de construcción")
            );

            contenedor.appendChild(card);
        }
    }

    if (!encontradas) {
        contenedor.innerHTML = `
            <p class="text-gray-500 col-span-full text-center">
                No se encontraron tipologías disponibles.
            </p>`;
    }
}
