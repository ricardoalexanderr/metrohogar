import { qs } from "../utils/helpers.js";

// Small, focused modal module — keeps markup in HTML and exposes abrir/cerrar/init.
export const modal = {
    // DOM refs are resolved on init so the module is safe to import before DOM ready
    container: null,
    img: null,
    title: null,
    desc: null,
    closeBtn: null,
    download: null,
    spinner: null,
    _lastActive: null,
    _mounted: false,

    abrir(src, titulo = "", descripcion = "") {
        if (!this.container) return;

        // spinner element (overlay) used while image loads
        this.spinner = qs("#modal-spinner");

        // remember previous focus so we can restore it when closing
        this._lastActive = document.activeElement;

        if (this.img) {
            // set alt and show a loading spinner while it loads
            this.img.alt = titulo || "Imagen en grande";
            if (this.spinner) this.spinner.classList.add("visible");

            // attach one-time handlers to hide the spinner when done
            const onLoad = () => {
                if (this.spinner) this.spinner.classList.remove("visible");
                this.img.removeEventListener("load", onLoad);
                this.img.removeEventListener("error", onError);
            };
            const onError = () => {
                if (this.spinner) this.spinner.classList.remove("visible");
                this.img.removeEventListener("load", onLoad);
                this.img.removeEventListener("error", onError);
            };

            this.img.addEventListener("load", onLoad);
            this.img.addEventListener("error", onError);

            this.img.src = src || "";
        }
        if (this.title) this.title.textContent = titulo || "";
        if (this.desc) this.desc.textContent = descripcion || "";

        // set the download href if available
        if (this.download) {
            this.download.href = src || "#";
            try {
                const parts = (src || "").split("/").filter(Boolean);
                const filename = parts.length ? parts[parts.length - 1] : "download";
                this.download.setAttribute("download", filename);
            } catch (e) {
                this.download.setAttribute("download", "");
            }
        }

        this.container.classList.add("show");
        this.container.classList.remove("hidden");
        this.container.setAttribute("aria-hidden", "false");

        // move focus to the close button for accessibility (if present)
        if (this.closeBtn) this.closeBtn.focus();

        document.body.style.overflow = "hidden";
    },

    cerrar() {
        if (!this.container) return;

        this.container.classList.remove("show");
        this.container.classList.add("hidden");
        this.container.setAttribute("aria-hidden", "true");

        // clear image to help free memory
        if (this.img) this.img.src = "";

        // hide spinner if still visible
        if (this.spinner) this.spinner.classList.remove("visible");

        // restore focus to the element that opened the modal
        try {
            if (this._lastActive && typeof this._lastActive.focus === "function") this._lastActive.focus();
            this._lastActive = null;
        } catch (e) {
            // ignore
        }

        document.body.style.overflow = "";
    },

    // init resolves DOM nodes and attaches handlers; idempotent
    init() {
        if (this._mounted) return;

        this.container = qs("#image-modal");
        this.img = qs("#modal-image");
        this.title = qs("#modal-title");
        this.desc = qs("#modal-caption");
        this.closeBtn = qs("#modal-close");
        this.download = qs("#modal-download");

        if (!this.container) return;

        // accessibility initial state
        this.container.setAttribute("aria-hidden", "true");

        // click X
        if (this.closeBtn) this.closeBtn.addEventListener("click", () => this.cerrar());

        // click outside image to close
        this.container.addEventListener("click", (e) => {
            if (e.target === this.container) this.cerrar();
        });

        // Esc key to close and basic focus trap for keyboard navigation
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") return this.cerrar();

            // if modal not visible, ignore Tab handling
            if (!this.container.classList.contains("show")) return;

            if (e.key === "Tab") {
                const focusables = Array.from(this.container.querySelectorAll("a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex=\"-1\"])"));
                if (!focusables.length) return;

                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    }
                } else {
                    if (document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            }
        });

        this._mounted = true;
    }
};
