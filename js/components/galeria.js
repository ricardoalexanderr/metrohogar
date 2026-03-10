import { checkImage, qs } from "../utils/helpers.js";
import { modal } from "./modal.js";

export async function cargarGaleria() {
    const contenedor = qs("#galeria");
    if (!contenedor) return;

    const frases = {
        1: "Modelo elegante y funcional",
        2: "Espacios amplios y luminosos",
        3: "Diseño moderno para familias",
        4: "Estilo minimalista premium"
    };

    // displayIndex mantiene la numeración visible en la galería
    // independientemente de los índices de archivo reales (por ejemplo si omitimos 12)
    let displayIndex = 0;
    for (let i = 1; i <= 18; i++) {
        // skip model 12 as requested
        if (i === 12) continue;
        const img1 = `fotos/${i}.jpg`;
        const img2 = `fotos/img${i}.jpg`;

        const existe1 = await checkImage(img1);
        const existe2 = existe1 ? false : await checkImage(img2);

        const finalSrc = existe1 ? img1 : existe2 ? img2 : null;
        if (!finalSrc) continue;

        // increment the visible counter only when we have a valid image
        displayIndex += 1;
        const frase = frases[displayIndex] || frases[i] || "Modelo exclusivo de construcción moderna";

        // Card contenedor con group para hover
        const card = document.createElement("div");
        card.className =
            "card group relative rounded-xl overflow-hidden shadow-md cursor-pointer " +
            "transition-transform duration-300 hover:scale-[1.02]";

        // HTML del card
        card.innerHTML = `
            <img src="${finalSrc}"
                alt="Modelo ${displayIndex}"
                class="w-full h-48 sm:h-56 md:h-64 lg:h-64 object-cover transition-transform duration-500 group-hover:scale-110" />

            <div class="absolute inset-0 bg-black/40 opacity-0 
                        group-hover:opacity-100 transition-opacity duration-500
                        p-4 flex flex-col justify-end text-white">
                <h3 class="text-xl font-bold">Modelo ${displayIndex}</h3>
                <p class="text-sm">${frase}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            modal.abrir(finalSrc, `Modelo ${displayIndex}`, frase);
        });

        contenedor.appendChild(card);
    }
}
