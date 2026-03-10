# Landing page — preview

This workspace contains a responsive landing page for "ModuCasa" (casas prefabricadas).

Project structure (important files)

- `index.html` — main landing page.
- `css/styles.css` — custom styles to complement Tailwind.
- `fotos/` — image folder (put gallery images here).

JavaScript structure

- `js/main.js` — entrypoint module that initializes the site.
- `js/components/` — UI modules:
	- `navbar.js` — navbar helpers
	- `modal.js` — image modal (open/close, accessibility)
	- `galeria.js` — gallery population and card behavior
	- `tipologias.js` — tipologías / planos grid
	- `videos.js` — lazy-load factory videos and fullscreen helper
- `js/utils/` — small utilities:
	- `helpers.js` — `qs`, `qsa`, `checkImage`
	- `animaciones.js` — reveal/scroll animations

Notes about duplicate files

- The project previously contained duplicate root-level JS stubs. All implementations live now in `js/components` and `js/utils`. If you previously imported from the root `js/` files, update imports to the new locations, however the current `js/main.js` already imports from the new structure.

Preview locally (PowerShell)

```powershell
cd 'C:\Users\Lenovo\OneDrive\Documents\prueba'
# Serve the site locally (requires Python 3). Open http://localhost:8000
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. Use browser developer tools to simulate mobile widths (Responsive Design Mode) and verify layout.

Quick QA checklist

- Gallery: thumbnails load from `fotos/` and open the modal when clicked.
- Tipologías: click thumbnail opens modal with the plano and a download link.
- Videos: on small screens videos lazy-load only when visible; overlay play icons should be tappable.
- Contact form: client-side validation for name and email; CV file size/type check (<=5MB PDF/DOC).
- Accessibility: modal has role/aria attributes, Esc closes, focus is restored after closing.

If you want, I can also add a short script to run a lightweight local server and open the browser automatically on Windows. Tell me if you'd like that.
