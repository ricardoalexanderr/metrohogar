export function ajustarNavbar() {
  const navbar = document.querySelector("nav");
  if (!navbar) return;

  // Función interna para actualizar padding dinámicamente
  const updatePadding = () => {
    const navHeight = navbar.offsetHeight;
    document.body.style.paddingTop = `${navHeight}px`;
  };

  // Ejecutar al cargar
  window.addEventListener("load", updatePadding);

  // Recalcular cuando cambie el tamaño de la ventana
  window.addEventListener("resize", updatePadding);

  // Recalcular también cuando carguen imágenes (como tu logo)
  const observer = new MutationObserver(updatePadding);
  observer.observe(navbar, { childList: true, subtree: true });

  // Recalcular al hacer scroll por si cambia el blur o la sombra
  window.addEventListener("scroll", updatePadding);
}
