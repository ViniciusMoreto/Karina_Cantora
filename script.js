// =========================================
// 1. DADOS INICIAIS (Fallback - serão sobrescritos pelo Firebase)
// =========================================
let songs = [
  {
    id: "song-01",
    title: "Oi Balde",
    artist: "Zé Neto & Cristiano",
    cover: "./img/oi balde.png",
    spotify: "https://open.spotify.com/intl-pt/track/2XmPCfvLakXAbSj2qgxskV",
  },
  {
    id: "song-02",
    title: "31.12",
    artist: "Jorge & Mateus",
    cover: "./img/31.12.png",
    spotify: "https://open.spotify.com/intl-pt/track/5OnLTl50NWpwZbY6OdAw2B",
  },
  {
    id: "song-03",
    title: "Nocaute",
    artist: "Jorge & Mateus",
    cover: "./img/31.12.png",
    spotify: "https://open.spotify.com/intl-pt/track/2NnSYdNhqye00il4nRB4tj",
  },
];

let events = [
  {
    day: "06",
    month: "AGO",
    city: "Piracicaba, SP",
    venue: "Barley's Vila",
    time: "20:00",
    link: "https://www.google.com/maps/place/Av.+Dona+L%C3%ADdia,+52+-+Vila+Rezende,+Piracicaba+-+SP",
  },
  {
    day: "07",
    month: "AGO",
    city: "Piracicaba, SP",
    venue: "Agro Caipira Show",
    time: "13:00",
    link: "https://www.google.com/maps/place/Av.+Dona+L%C3%ADdia,+52+-+Vila+Rezende,+Piracicaba+-+SP",
  },
  {
    day: "27",
    month: "AGO",
    city: "São Paulo, SP",
    venue: "Carnaúbar Bar e Restaurante",
    time: "22:00",
    link: "https://www.google.com/maps/place/Carna%C3%BAbar+Bar+e+Restaurante",
  },
];

let galleryItems = [
  { type: "image", src: "./img/Karina.jpeg", order: 0 },
  { type: "image", src: "./img/Ka 1.jpeg", order: 1 },
  { type: "image", src: "./img/Ka 3.jpeg", order: 2 },
  { type: "image", src: "./img/Ka 2.jpeg", order: 3 },
  { type: "image", src: "./img/Ka 4.jpeg", order: 4 },
  { type: "video", src: "./video/Ka1.mp4", order: 5 },
  { type: "video", src: "./video/ka2.mp4", order: 6 },
];

// =========================================
// 2. BUSCAR DADOS DO FIREBASE (NOVIDADE!)
// =========================================
async function loadSiteData() {
  try {
    if (typeof db === "undefined") {
      console.warn("⚠ Firebase não encontrado. Usando dados locais.");
      return;
    }

    // Buscar eventos
    const eventosSnap = await db.collection("eventos").orderBy("date").get();
    if (!eventosSnap.empty) {
      events = eventosSnap.docs.map((doc) => doc.data());
      console.log("✓ Eventos carregados do Firebase:", events.length);
    }

    // Buscar galeria
    const galeriaSnap = await db.collection("galeria").orderBy("order").get();
    if (!galeriaSnap.empty) {
      galleryItems = galeriaSnap.docs.map((doc) => doc.data());
      console.log("✓ Galeria carregada do Firebase:", galleryItems.length);
    }

    // Buscar músicas
    const musicasSnap = await db.collection("musicas").get();
    if (!musicasSnap.empty) {
      songs = musicasSnap.docs.map((doc) => doc.data());
      console.log("✓ Músicas carregadas do Firebase:", songs.length);
    }
  } catch (error) {
    console.warn("⚠ Erro ao buscar Firebase. Usando fallback:", error);
  }
}

// =========================================
// 3. UTILITÁRIOS
// =========================================
const refreshIcons = () => {
  if (typeof lucide !== "undefined" && lucide.createIcons) {
    try {
      lucide.createIcons();
    } catch (e) {}
  }
};

// =========================================
// 4. RENDERIZAÇÃO — MÚSICAS
// =========================================
function renderMusicas() {
  const container = document.getElementById("musicas-list");
  if (!container) return;

  container.innerHTML = songs
    .map(
      (song) => `
        <div class="song-card reveal-up" data-song-id="${song.id}">
            <img src="${song.cover}" alt="Capa de ${song.title}" class="song-card__cover" loading="lazy">
            <div class="song-card__info">
                <h3 class="song-card__title">${song.title}</h3>
                <span class="song-card__artist">${song.artist}</span>
            </div>
            <div class="song-card__player">
                <a href="${song.spotify}" target="_blank" rel="noopener noreferrer" class="song-card__play-btn" aria-label="Ouvir ${song.title} no Spotify">
                    <i data-lucide="play"></i>
                </a>
                <div class="song-card__waveform"></div>
                <a href="${song.spotify}" target="_blank" rel="noopener noreferrer" class="song-card__spotify">
                    <i data-lucide="external-link" style="width:16px;height:16px;"></i>
                    <span>Spotify</span>
                </a>
            </div>
        </div>
    `,
    )
    .join("");

  refreshIcons();
}

// =========================================
// 5. RENDERIZAÇÃO — EVENTOS
// =========================================
function renderEventos() {
  const container = document.getElementById("agenda-list");
  if (!container) return;

  const today = new Date();
  container.innerHTML = events
    .map((event) => {
      const eventDate = parseEventDate(
        event.day,
        event.month,
        today.getFullYear(),
      );
      const isPast = eventDate && eventDate < today;
      return `
            <div class="evento reveal-up ${isPast ? "evento--past" : ""}">
                <div class="evento__date">
                    <span class="evento__day">${event.day}</span>
                    <span class="evento__month">${event.month}</span>
                </div>
                <div class="evento__info">
                    <h3>${event.venue}</h3>
                    <div class="evento__details">
                        <span><i data-lucide="map-pin" style="width:14px;height:14px;vertical-align:middle;margin-right:4px;"></i> ${event.city}</span>
                        <span><i data-lucide="clock" style="width:14px;height:14px;vertical-align:middle;margin-right:4px;"></i> ${event.time}</span>
                        ${isPast ? '<span class="evento__past-tag">Realizado</span>' : ""}
                    </div>
                </div>
                <a href="${event.link}" target="_blank" rel="noopener noreferrer" class="evento__btn">Como chegar</a>
            </div>
        `;
    })
    .join("");

  refreshIcons();
}

function parseEventDate(day, month, year) {
  const months = {
    JAN: 0,
    FEV: 1,
    MAR: 2,
    ABR: 3,
    MAI: 4,
    JUN: 5,
    JUL: 6,
    AGO: 7,
    SET: 8,
    OUT: 9,
    NOV: 10,
    DEZ: 11,
  };
  const m = months[month.trim().toUpperCase()];
  if (m === undefined) return null;
  return new Date(year, m, parseInt(day, 10));
}

// =========================================
// 6. RENDERIZAÇÃO — GALERIA
// =========================================
function renderGaleria() {
  const container = document.getElementById("galeria-grid");
  if (!container) return;

  container.innerHTML = galleryItems
    .map((item, i) => {
      if (item.type === "image") {
        return `
                <div class="galeria__item reveal-up" data-index="${i}" role="button" tabindex="0" aria-label="Abrir imagem ${i + 1}">
                    <img src="${item.src}" alt="Galeria Karina ${i + 1}" class="galeria__image" loading="lazy">
                    <div class="galeria__overlay">
                        <i data-lucide="maximize-2" style="color:#d4a353;width:32px;height:32px;"></i>
                    </div>
                </div>
            `;
      }
      return `
            <div class="galeria__item galeria__item--video reveal-up" data-index="${i}" role="button" tabindex="0" aria-label="Abrir vídeo ${i + 1}">
                <video class="galeria__image" src="${item.src}" preload="metadata" muted playsinline></video>
                <div class="galeria__overlay">
                    <i data-lucide="play-circle" style="color:#d4a353;width:40px;height:40px;"></i>
                </div>
            </div>
        `;
    })
    .join("");

  refreshIcons();
  initGalleryInteractions();
}

// =========================================
// 7. GALERIA + LIGHTBOX (Versão Única e Corrigida)
// =========================================
let currentGalleryIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

function initGalleryInteractions() {
  document.querySelectorAll(".galeria__item").forEach((item) => {
    const open = () => openGallery(parseInt(item.dataset.index, 10));
    item.addEventListener("click", open);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function openGallery(index) {
  const lightbox = document.getElementById("galeria-lightbox");
  if (!lightbox) return;
  currentGalleryIndex = index;
  showGalleryItem();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";

  if (typeof gsap !== "undefined") {
    gsap.fromTo(
      "#galeria-lightbox-media",
      { scale: 0.92, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
    );
  }
}

function showGalleryItem() {
  const media = document.getElementById("galeria-lightbox-media");
  const counter = document.getElementById("galeria-lightbox-counter");
  if (!media) return;

  const item = galleryItems[currentGalleryIndex];
  media.innerHTML = "";

  if (item.type === "image") {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = `Karina ${currentGalleryIndex + 1}`;
    media.appendChild(img);
  } else {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    media.appendChild(video);
  }

  if (counter) {
    counter.textContent = `${currentGalleryIndex + 1} / ${galleryItems.length}`;
  }
}

function nextGalleryItem() {
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
  showGalleryItem();
}

function prevGalleryItem() {
  currentGalleryIndex =
    (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
  showGalleryItem();
}

function closeGallery() {
  const lightbox = document.getElementById("galeria-lightbox");
  const media = document.getElementById("galeria-lightbox-media");
  if (!lightbox) return;

  const video = media?.querySelector("video");
  if (video) video.pause();

  const finish = () => {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    if (media) media.innerHTML = "";
  };

  if (typeof gsap !== "undefined") {
    gsap.to("#galeria-lightbox-media", {
      scale: 0.92,
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: finish,
    });
  } else {
    finish();
  }
}

function initLightbox() {
  const lightbox = document.getElementById("galeria-lightbox");
  const closeBtn = document.getElementById("galeria-lightbox-close");
  const prevBtn = document.getElementById("galeria-lightbox-prev");
  const nextBtn = document.getElementById("galeria-lightbox-next");
  if (!lightbox) return;

  closeBtn?.addEventListener("click", closeGallery);
  prevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    prevGalleryItem();
  });
  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    nextGalleryItem();
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeGallery();
  });

  // Swipe mobile
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) < 50) return;
      if (diff > 0) nextGalleryItem();
      else prevGalleryItem();
    },
    { passive: true },
  );

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeGallery();
    else if (e.key === "ArrowRight") nextGalleryItem();
    else if (e.key === "ArrowLeft") prevGalleryItem();
  });
}

// =========================================
// 8. ANIMAÇÕES & UI
// =========================================
function initScrollAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".hero__image", {
    yPercent: 15,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.utils.toArray(".reveal-up").forEach((element) => {
    gsap.from(element, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  });
}

function initHeader() {
  const header = document.getElementById("header");
  if (!header) return;
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 50);
    },
    { passive: true },
  );
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const closeBtn = document.getElementById("menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!menuBtn || !closeBtn || !mobileMenu) return;

  const links = document.querySelectorAll(".mobile-menu__link");
  const toggleMenu = (show) => {
    mobileMenu.classList.toggle("active", show);
    document.body.style.overflow = show ? "hidden" : "";
  };

  menuBtn.addEventListener("click", () => toggleMenu(true));
  closeBtn.addEventListener("click", () => toggleMenu(false));
  links.forEach((link) =>
    link.addEventListener("click", () => toggleMenu(false)),
  );
}

// =========================================
// 9. LENIS (Scroll Suave)
// =========================================
let lenisInstance = null;

function initLenis() {
  if (typeof Lenis === "undefined") return;

  try {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisInstance.on("scroll", () => {
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.update();
    });

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } catch (e) {
    console.warn("Lenis não inicializado:", e);
  }
}

// =========================================
// 10. LOADER
// =========================================
function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) {
    document.body.classList.remove("loading");
    return;
  }

  const loaderK = document.querySelector(".loader-k");
  const loaderArina = document.querySelector(".loader-arina");
  const loaderTagline = document.querySelector(".loader-tagline");
  const loaderProgressFill = document.querySelector(".loader-progress-fill");
  const loaderPercentage = document.querySelector(".loader-percentage");
  const loaderFeatures = document.querySelectorAll(".loader-feature");

  const hideLoader = () => {
    loader.classList.add("hide");
    document.body.classList.remove("loading");
    setTimeout(() => {
      loader.style.display = "none";
      startHeroAnimations();
      initLenis();
    }, 800);
  };

  if (typeof gsap === "undefined") {
    setTimeout(hideLoader, 400);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ onComplete: hideLoader });

  if (loaderK)
    tl.to(loaderK, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "back.out(1.7)",
    });
  if (loaderArina)
    tl.to(
      loaderArina,
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.3",
    );
  if (loaderTagline)
    tl.to(
      loaderTagline,
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      "-=0.2",
    );

  loaderFeatures.forEach((feature, index) => {
    tl.to(
      feature,
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        ease: "power2.out",
        onStart: () => {
          feature.classList.add("active");
          if (index > 0 && loaderFeatures[index - 1]) {
            loaderFeatures[index - 1].classList.remove("active");
          }
        },
      },
      "+=0.3",
    );
  });

  if (loaderProgressFill) {
    tl.to(
      loaderProgressFill,
      {
        width: "100%",
        duration: 2,
        ease: "power2.inOut",
        onUpdate: function () {
          const progress = Math.round(this.progress() * 100);
          if (loaderPercentage) loaderPercentage.textContent = progress + "%";
        },
      },
      "-=1.5",
    );
  }

  // Fallback de segurança
  setTimeout(() => {
    if (!loader.classList.contains("hide")) {
      try {
        tl.kill();
      } catch (e) {}
      hideLoader();
    }
  }, 6000);
}

function startHeroAnimations() {
  if (typeof gsap === "undefined") return;
  gsap.from(".hero__image", { scale: 1.15, duration: 1.6, ease: "power2.out" });
  gsap.from(".hero__subtitle", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
  });
  gsap.from(".hero-title-line", {
    y: 80,
    opacity: 0,
    duration: 1,
    delay: 0.5,
    ease: "power4.out",
  });
  gsap.from(".hero__actions", { y: 30, opacity: 0, duration: 0.8, delay: 0.8 });
}

// =========================================
// 11. INICIALIZAÇÃO PRINCIPAL (COM FIREBASE!)
// =========================================
window.addEventListener("load", async () => {
  // 1. Renderizar ícones Lucide
  setTimeout(() => refreshIcons(), 100);

  // 2. ⭐ BUSCAR DADOS DO FIREBASE PRIMEIRO!
  await loadSiteData();

  // 3. Renderizar conteúdo com os dados atualizados
  renderMusicas();
  renderEventos();
  renderGaleria();

  // 4. Inicializar interações
  initLightbox();
  initHeader();
  initMobileMenu();
  initScrollAnimations();

  // 5. Loader
  initLoader();
});
