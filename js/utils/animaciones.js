export function activarAnimaciones() {
    const elementos = document.querySelectorAll(".card, .reveal");

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("opacity-100", "translate-y-0");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    elementos.forEach(el => {
        el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700");
        io.observe(el);
    });
}
