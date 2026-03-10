export function initVideos() {
  const videos = document.querySelectorAll("video[data-src]");
  if (!videos.length) return;

  /* ---------------------- LAZY LOAD ---------------------- */

  const loadVideo = (video) => {
    if (video.dataset.loaded) return;

    const src = video.dataset.src;
    if (!src) return;

    const source = document.createElement("source");
    source.src = src;
    source.type = "video/mp4";
    video.appendChild(source);

    video.load();
    video.dataset.loaded = "1";
  };

  /* ------------------ BOTÓN FULLSCREEN ------------------- */

  const createFullscreenBtn = () => {
    let btn = document.getElementById("video-fs-close");
    if (btn) return btn;

    btn = document.createElement("button");
    btn.id = "video-fs-close";
    btn.innerHTML = "✕";

    btn.className =
      "fixed top-4 right-4 z-[9999] w-10 h-10 rounded-full flex items-center justify-center bg-black/50 text-white backdrop-blur cursor-pointer hidden";

    btn.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
    });

    document.body.appendChild(btn);
    return btn;
  };

  const fsBtn = createFullscreenBtn();

  document.addEventListener("fullscreenchange", () => {
    fsBtn.style.display = document.fullscreenElement ? "flex" : "none";
  });

  /* ------------------ INTERSECTION OBSERVER ------------------ */

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      loadVideo(entry.target);
      io.unobserve(entry.target);
    });
  }, { rootMargin: "300px" });

  /* ---------------------- EVENTOS DE VIDEO --------------------- */

  videos.forEach((video) => {
    io.observe(video);

    const card = video.closest(".video-card");
    const overlay = card?.querySelector(".video-overlay");

    const playVideo = () => {
      loadVideo(video);
      video.play().catch(() => {});
    };

    const togglePlay = () => {
      if (video.paused) playVideo();
      else video.pause();
    };

    video.addEventListener("click", togglePlay);

    if (overlay) {
      overlay.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    video.addEventListener("play", () => {
      card?.classList.add("playing");
      if (overlay) overlay.style.opacity = "0";
    });

    video.addEventListener("pause", () => {
      card?.classList.remove("playing");
      if (overlay) overlay.style.opacity = "1";
    });
  });
}

