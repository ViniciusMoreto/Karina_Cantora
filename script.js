// =========================================
// 1. CONFIGURAÇÃO GLOBAL DE IMAGEM
// =========================================

const DEFAULT_IMG = "./img/Alem do horizonte.png";

const songs = [
    {
        id: 'song-01',
        title: "Ecos da Noite",
        artist: "Karina",
        cover: "./img/ecos da noite.png",
        audio: "assets/music/song-01.mp3",
        duration: "3:45"
    },
    {
        id: 'song-02',
        title: "Além do Horizonte",
        artist: "Karina",
        cover: DEFAULT_IMG,
        audio: "assets/music/song-02.mp3",
        duration: "4:12"
    },
    {
        id: 'song-03',
        title: "Silêncio Urbano",
        artist: "Karina",
        cover: "./img/Silencio Ubarno.png",
        audio: "assets/music/song-03.mp3",
        duration: "3:20"
    }
];

const events = [
    { day: "06", month: "AGO", city: "Piracicaba, SP", venue: "Barley's Vila", time: "20:00", link: "https://www.google.com/maps/place/Av.+Dona+L%C3%ADdia,+52+-+Vila+Rezende,+Piracicaba+-+SP,+13405-218/@-22.7100784,-47.6565164,17z/data=!3m1!4b1!4m6!3m5!1s0x94c6317a94fa14df:0x768243359d3fc8e8!8m2!3d-22.7100834!4d-47.6539415!16s%2Fg%2F11ylvmy0d0?entry=ttu&g_ep=EgoyMDI2MDgwMi4wIKXMDSoASAFQAw%3D%3D" },
    { day: "13", month: "AGO", city: "Piracicaba, SP", venue: "Barley's Vila", time: "22:00", link: "https://www.google.com/maps/place/Av.+Dona+L%C3%ADdia,+52+-+Vila+Rezende,+Piracicaba+-+SP,+13405-218/@-22.7100784,-47.6565164,17z/data=!3m1!4b1!4m6!3m5!1s0x94c6317a94fa14df:0x768243359d3fc8e8!8m2!3d-22.7100834!4d-47.6539415!16s%2Fg%2F11ylvmy0d0?entry=ttu&g_ep=EgoyMDI2MDgwMi4wIKXMDSoASAFQAw%3D%3D" },
    { day: "20", month: "AGO", city: "Piracicaba, SP", venue: "Barley's Vila", time: "22:00", link: "https://www.google.com/maps/place/Av.+Dona+L%C3%ADdia,+52+-+Vila+Rezende,+Piracicaba+-+SP,+13405-218/@-22.7100784,-47.6565164,17z/data=!3m1!4b1!4m6!3m5!1s0x94c6317a94fa14df:0x768243359d3fc8e8!8m2!3d-22.7100834!4d-47.6539415!16s%2Fg%2F11ylvmy0d0?entry=ttu&g_ep=EgoyMDI2MDgwMi4wIKXMDSoASAFQAw%3D%3D" },
    { day: "27", month: "AGO", city: "São Paulo, SP", venue: "Carnaúbar Bar e Restaurante", time: "22:00", link: "https://www.google.com/maps/place/Carna%C3%BAbar+Bar+e+Restaurante/@-23.6244866,-46.6654519,17z/data=!3m1!4b1!4m6!3m5!1s0x94ce5b6908f6f5b7:0x98e30e04fee7b199!8m2!3d-23.6244915!4d-46.662877!16s%2Fg%2F11m68nj1fd?entry=ttu&g_ep=EgoyMDI2MDgwMi4wIKXMDSoASAFQAw%3D%3D" }
];

// Repetimos a mesma imagem 5 vezes para preencher o grid da galeria bonitinho
const galleryImages = [
    "./img/Karina.jpeg",
    "./img/Ka 1.jpeg",
    "./img/Ka 3.jpeg",
    "./img/Ka 2.jpeg",
    "./img/Ka 4.jpeg"
];

// =========================================
// 2. INICIALIZAÇÃO E LOADER
// =========================================
let lenis;

window.addEventListener('load', () => {
    // 1. Inicializar ícones e ano
    // Renderiza os ícones do Lucide com pequeno delay para garantir que o DOM esteja pronto
setTimeout(() => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}, 100);
    
    // =========================================
// 2. LOADER ANIMATION (Timeline GSAP)
// =========================================
gsap.registerPlugin(ScrollTrigger);

const loader = document.getElementById('loader');
const loaderK = document.querySelector('.loader-k');
const loaderArina = document.querySelector('.loader-arina');
const loaderTagline = document.querySelector('.loader-tagline');
const loaderProgressFill = document.querySelector('.loader-progress-fill');
const loaderPercentage = document.querySelector('.loader-percentage');
const loaderFeatures = document.querySelectorAll('.loader-feature');

// Timeline principal do loader
const loaderTl = gsap.timeline({
    onComplete: () => {
        loader.classList.add('hide');
        document.body.classList.remove('loading');
        
        setTimeout(() => {
            loader.style.display = 'none';
            startHeroAnimations();
            initLenis();
        }, 800);
    }
});

// Animação do logo "K" e "ARINA"
loaderTl
    .to(loaderK, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)'
    })
    .to(loaderArina, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)'
    }, '-=0.3')
    .to(loaderTagline, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
    }, '-=0.2');

// Features aparecendo em sequência
loaderFeatures.forEach((feature, index) => {
    loaderTl.to(feature, {
        opacity: 1,
        x: 0,
        duration: 0.4,
        ease: 'power2.out',
        onStart: () => {
            feature.classList.add('active');
            if (index > 0) {
                loaderFeatures[index - 1].classList.remove('active');
            }
        }
    }, `+=0.3`);
});

// Barra de progresso com porcentagem
loaderTl.to(loaderProgressFill, {
    width: '100%',
    duration: 2,
    ease: 'power2.inOut',
    onUpdate: function() {
        const progress = Math.round(this.progress() * 100);
        loaderPercentage.textContent = progress + '%';
    }
}, '-=1.5');

    // 3. Renderizar conteúdo
    renderMusicas();
    renderEventos();
    renderGaleria();
    
    // 4. Inicializar outras animações e UI
    initScrollAnimations();
    initHeader();
    initMobileMenu();
    initLightbox();
});

function initLenis() {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        smooth: true
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
}

// =========================================
// 3. RENDERIZAÇÃO DE CONTEÚDO
// =========================================
let waveSurferInstances = {};
let currentPlayingId = null;

function renderMusicas() {
    const container = document.getElementById('musicas-list');
    if (!container) return;

    container.innerHTML = songs.map(song => `
        <div class="song-card reveal-up" data-song-id="${song.id}">
            <img src="${song.cover}" alt="Capa de ${song.title}" class="song-card__cover" loading="lazy">
            <div class="song-card__info">
                <h3 class="song-card__title">${song.title}</h3>
                <span class="song-card__artist">${song.artist}</span>
            </div>
            <div class="song-card__player">
                <button class="song-card__play-btn" aria-label="Tocar ${song.title}" data-play="${song.id}">
                    <i data-lucide="play" class="icon-play"></i>
                    <i data-lucide="pause" class="icon-pause" style="display: none;"></i>
                </button>
                <div class="song-card__waveform" id="waveform-${song.id}"></div>
                <span class="song-card__time" id="time-${song.id}">0:00 / ${song.duration}</span>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
    initWaveSurfer();
}

function initWaveSurfer() {
    songs.forEach(song => {
        const ws = WaveSurfer.create({
            container: `#waveform-${song.id}`,
            waveColor: 'rgba(212, 163, 83, 0.3)',
            progressColor: '#d4a353',
            cursorColor: '#d4a353',
            barWidth: 3,
            barGap: 4,
            barRadius: 3,
            height: 45,
            url: song.audio,
            autoplay: false,
            normalize: true
        });

        waveSurferInstances[song.id] = ws;

        ws.on('ready', () => {
            const duration = ws.getDuration();
            const mins = Math.floor(duration / 60);
            const secs = Math.floor(duration % 60).toString().padStart(2, '0');
            document.getElementById(`time-${song.id}`).textContent = `0:00 / ${mins}:${secs}`;
        });

        ws.on('audioprocess', () => {
            const currentTime = ws.getCurrentTime();
            const duration = ws.getDuration();
            const mins = Math.floor(currentTime / 60);
            const secs = Math.floor(currentTime % 60).toString().padStart(2, '0');
            const totalMins = Math.floor(duration / 60);
            const totalSecs = Math.floor(duration % 60).toString().padStart(2, '0');
            
            const timeEl = document.getElementById(`time-${song.id}`);
            if (timeEl) timeEl.textContent = `${mins}:${secs} / ${totalMins}:${totalSecs}`;
        });

        ws.on('finish', () => {
            togglePlayIcon(song.id, false);
            currentPlayingId = null;
        });
    });

    document.querySelectorAll('.song-card__play-btn').forEach(btn => {
        btn.addEventListener('click', () => togglePlay(btn.dataset.play));
    });
}

function togglePlay(songId) {
    const ws = waveSurferInstances[songId];
    if (!ws) return;

    if (currentPlayingId === songId) {
        ws.pause();
        togglePlayIcon(songId, false);
        currentPlayingId = null;
        return;
    }

    if (currentPlayingId && waveSurferInstances[currentPlayingId]) {
        waveSurferInstances[currentPlayingId].pause();
        togglePlayIcon(currentPlayingId, false);
    }

    ws.playPause();
    togglePlayIcon(songId, true);
    currentPlayingId = songId;
}

function togglePlayIcon(songId, isPlaying) {
    const btn = document.querySelector(`[data-play="${songId}"]`);
    if (!btn) return;
    const playIcon = btn.querySelector('.icon-play');
    const pauseIcon = btn.querySelector('.icon-pause');
    
    playIcon.style.display = isPlaying ? 'none' : 'block';
    pauseIcon.style.display = isPlaying ? 'block' : 'none';
}

function renderEventos() {
    const container = document.getElementById('agenda-list');
    if (!container) return;

    container.innerHTML = events.map(event => `
        <div class="evento reveal-up">
            <div class="evento__date">
                <span class="evento__day">${event.day}</span>
                <span class="evento__month">${event.month}</span>
            </div>
            <div class="evento__info">
                <h3>${event.venue}</h3>
                <div class="evento__details">
                    <span><i data-lucide="map-pin" style="width:14px; height:14px; vertical-align: middle; margin-right:4px;"></i> ${event.city}</span>
                    <span><i data-lucide="clock" style="width:14px; height:14px; vertical-align: middle; margin-right:4px;"></i> ${event.time}</span>
                </div>
            </div>
            <a href="${event.link}" class="evento__btn">Garantir Ingresso</a>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderGaleria() {
    const container = document.getElementById('galeria-grid');
    if (!container) return;

    container.innerHTML = galleryImages.map((img, index) => `
        <div class="galeria__item reveal-up" data-index="${index}" role="button" tabindex="0" aria-label="Abrir imagem ${index + 1}">
            <img src="${img}" alt="Galeria Karina ${index + 1}" class="galeria__image" loading="lazy">
            <div class="galeria__overlay">
                <i data-lucide="maximize-2" style="color: #d4a353; width: 32px; height: 32px;"></i>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// =========================================
// 4. ANIMAÇÕES & UI
// =========================================
function initScrollAnimations() {
    // Parallax no Hero
    gsap.to('.hero__image', {
        yPercent: 15,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Reveal Up para seções
    gsap.utils.toArray('.reveal-up').forEach(element => {
        gsap.from(element, {
            y: 50, opacity: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 85%", toggleActions: "play none none reverse" }
        });
    });
}

function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
}

function initMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-menu__link');

    const toggleMenu = (show) => {
        mobileMenu.classList.toggle('active', show);
        document.body.style.overflow = show ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => toggleMenu(true));
    closeBtn.addEventListener('click', () => toggleMenu(false));
    links.forEach(link => link.addEventListener('click', () => toggleMenu(false)));
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const lightboxImage = document.getElementById('lightbox-image');
    const counter = document.getElementById('lightbox-counter');
    let currentIndex = 0;

    const open = (index) => {
        currentIndex = index;
        lightboxImage.src = galleryImages[currentIndex];
        counter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        gsap.fromTo(lightboxImage, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
    };

    const close = () => {
        gsap.to(lightboxImage, {
            scale: 0.9, opacity: 0, duration: 0.3, ease: "power2.in",
            onComplete: () => { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
        });
    };

    const next = () => { currentIndex = (currentIndex + 1) % galleryImages.length; open(currentIndex); };
    const prev = () => { currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length; open(currentIndex); };

    document.querySelectorAll('.galeria__item').forEach((item, index) => {
        item.addEventListener('click', () => open(index));
        item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(index); } });
    });

    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); next(); });
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    });
}