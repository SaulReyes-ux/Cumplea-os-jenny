// ===== CONFIGURACIÓN DE IMÁGENES, VIDEOS Y FRASES =====
const imagenes = [
    { 
        url: 'fotos/1000119141.jpg', 
        alt: 'Ternura infinita',
        frase: 'Tu ternura me hace sentir especial 💗',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119105.jpg', 
        alt: 'Momento especial',
        frase: 'El día que te conocí, supe que eras especial ✨',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119106.jpg', 
        alt: 'Recuerdo juntos',
        frase: 'Tu sonrisa ilumina mi mundo entero ❤️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119107.jpg', 
        alt: 'Días felices',
        frase: 'Cada momento contigo es un tesoro 💕',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119108.jpg', 
        alt: 'Sonrisas',
        frase: 'Eres la persona más hermosa que he conocido 🌹',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119109.jpg', 
        alt: 'Aventuras',
        frase: 'Contigo, el tiempo siempre se detiene ⏳',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119110.png', 
        alt: 'Amor eterno',
        frase: 'Te amo más de lo que las palabras pueden decir 💖',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119111.mp4', 
        alt: 'Video especial',
        frase: 'Nuestro amor en movimiento 🎬✨',
        tipo: 'video'
    },
    { 
        url: 'fotos/1000119112.jpg', 
        alt: 'Momentos mágicos',
        frase: 'Eres mi sueño hecho realidad 🌟',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119113.jpg', 
        alt: 'Días de sol',
        frase: 'Tu amor me da la fuerza para seguir ☀️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119115.jpg', 
        alt: 'Nuestro refugio',
        frase: 'En tus brazos encontré mi hogar 🏠',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119118.jpg', 
        alt: 'Sonrisas cómplices',
        frase: 'Nuestra complicidad es única 💑',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119121.jpg', 
        alt: 'Atardeceres juntos',
        frase: 'El atardecer es más bello a tu lado 🌅',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119124.jpg', 
        alt: 'Nuestro amor',
        frase: 'Eres mi razón de ser 💝',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119129.png', 
        alt: 'Momentos dulces',
        frase: 'Tu amor endulza mi vida 🍯',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119130.jpg', 
        alt: 'Caminando juntos',
        frase: 'Cada paso contigo es una aventura 🚶‍♀️🚶‍♂️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119133.jpg', 
        alt: 'Nuestra historia',
        frase: 'Cada capítulo de nuestra historia es perfecto 📖',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119135.jpg', 
        alt: 'Mirada profunda',
        frase: 'En tus ojos encuentro mi paz 👀',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119137.jpg', 
        alt: 'Abrazos sinceros',
        frase: 'Tu abrazo es mi lugar favorito 🤗',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119138.jpg', 
        alt: 'Risas compartidas',
        frase: 'Tu risa es mi melodía favorita 🎵',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119140.jpg', 
        alt: 'Nuestro mundo',
        frase: 'Contigo, todo es más bonito 🌎',
        tipo: 'imagen'
    },

    { 
        url: 'fotos/1000119142.jpg', 
        alt: 'Juntos siempre',
        frase: 'Siempre seremos tú y yo 👫',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119143.jpg', 
        alt: 'Nuestros planes',
        frase: 'El futuro es brillante a tu lado 🔮',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119144.jpg', 
        alt: 'Complicidad perfecta',
        frase: 'Nuestra conexión es única 💞',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119146.jpg', 
        alt: 'Momentos de paz',
        frase: 'Contigo encuentro mi equilibrio 🧘',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119147.jpg', 
        alt: 'Aventuras juntos',
        frase: 'Cada día contigo es una aventura 🌟',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119148.jpg', 
        alt: 'Nuestra magia',
        frase: 'El amor que compartimos es mágico ✨',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119149.jpg', 
        alt: 'Sueños cumplidos',
        frase: 'Contigo, todos mis sueños se hacen realidad 🌙',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119150.jpg', 
        alt: 'Nuestro camino',
        frase: 'El camino es más bonito cuando vamos juntos 🛤️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119152.jpg', 
        alt: 'Mirada de amor',
        frase: 'Tu mirada me dice todo lo que necesito oír 👁️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119153.jpg', 
        alt: 'Felicidad pura',
        frase: 'Eres mi mayor fuente de alegría 😊',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119154.jpg', 
        alt: 'Nuestra fortaleza',
        frase: 'Juntos somos más fuertes 💪',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119155.jpg', 
        alt: 'Amor sincero',
        frase: 'Te amo con todo mi corazón ❤️‍🔥',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119157.png', 
        alt: 'Momentos eternos',
        frase: 'Contigo, los momentos se vuelven eternos ♾️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119158.jpg', 
        alt: 'Dulces recuerdos',
        frase: 'Cada recuerdo contigo es un tesoro 🎁',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119159.jpg', 
        alt: 'Nuestro amor eterno',
        frase: 'Nuestro amor es para siempre ♥️',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119160.jpg', 
        alt: 'Momentos de luz',
        frase: 'Eres la luz que ilumina mis días 💡',
        tipo: 'imagen'
    },
    { 
        url: 'fotos/1000119161.mp4', 
        alt: 'Video de amor',
        frase: 'Cada segundo contigo es valioso 🎥💕',
        tipo: 'video'
    },
    { 
        url: 'fotos/1000119162.mp4', 
        alt: 'Nuestra historia en video',
        frase: 'Nuestro amor merece ser grabado 📹💖',
        tipo: 'video'
    },
    { 
        url: 'fotos/1000119163.mp4', 
        alt: 'Recuerdos en movimiento',
        frase: 'Los mejores momentos están juntos 🎬❤️',
        tipo: 'video'
    }
];

// ===== VARIABLES =====
let currentIndex = 0;
let totalSlides = imagenes.length;
let isTransitioning = false;
let autoRotateInterval = null;
let videoElement = null;
let musica = document.getElementById('musicaFondo');

// ===== FUNCIONES =====
function cambiarPantalla(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ===== CORAZONES FLOTANTES =====
function crearCorazonesFlotantes() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['♥', '♡', '❤', '💕', '💗'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 15 + 10) + 's';
        heart.style.animationDelay = (Math.random() * 15) + 's';
        container.appendChild(heart);
    }
}

// ===== VELA CON TRANSICIÓN DE OSCURIDAD =====
document.querySelector('.candle-container').addEventListener('click', function() {
    const flame = document.getElementById('flame');
    const overlay = document.getElementById('transition-overlay');
    
    // Apagar vela
    flame.classList.add('apagada');
    
    // Iniciar música
    musica.volume = 0.5;
    musica.play().catch(e => console.log('Audio:', e));
    
    // Activar overlay de oscuridad
    overlay.classList.add('active');
    
    // Después de 0.8s, cambiar a celebración y quitar overlay
    setTimeout(() => {
        cambiarPantalla('celebracion');
        generarParticulas();
        cambiarFrase();
        
        // Quitar overlay después de que la nueva pantalla aparezca
        setTimeout(() => {
            overlay.classList.remove('active');
        }, 300);
    }, 800);
});

// ===== CAMBIAR FRASE =====
function cambiarFrase() {
    const quoteText = document.querySelector('.quote-text');
    if (quoteText) {
        const frases = [
            "Eres la razón por la que cada día vale la pena",
            "Tu sonrisa ilumina mi mundo",
            "Contigo, el tiempo siempre es poco",
            "Eres mi lugar favorito en el mundo",
            "Cada día a tu lado es un regalo",
            "Te amo más de lo que las palabras pueden decir",
            "Eres mi sueño hecho realidad",
            "Tu amor es mi mayor inspiración"
        ];
        const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
        quoteText.textContent = fraseAleatoria;
    }
}

// ===== PARTÍCULAS =====
function generarParticulas() {
    const container = document.getElementById('particles-container');
    container.innerHTML = '';
    
    const symbols = ['♥', '♡', '❤', '✦'];
    const count = 80;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-20px';
        particle.style.fontSize = (Math.random() * 14 + 8) + 'px';
        particle.style.animationDuration = (Math.random() * 4 + 3) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        
        const goldShade = Math.random() > 0.6 ? '#c9a84c' : '#e8d5a3';
        particle.style.color = goldShade;
        
        container.appendChild(particle);
    }
}

// ===== ACTUALIZAR LEYENDA =====
function actualizarLeyenda(index) {
    const captionText = document.getElementById('captionText');
    const frase = imagenes[index].frase || 'Cada momento contigo es especial ❤️';
    
    captionText.classList.add('changing');
    setTimeout(() => {
        captionText.textContent = frase;
        captionText.classList.remove('changing');
    }, 300);
}

// ===== CARRUSEL 2D =====
function inicializarCarrusel2D() {
    const container = document.getElementById('carousel2d');
    container.innerHTML = '';
    videoElement = null;
    
    imagenes.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'carousel-card';
        card.dataset.index = index;
        
        if (item.tipo === 'video') {
            card.dataset.tipo = 'video';
            const video = document.createElement('video');
            video.src = item.url;
            video.muted = true;
            video.loop = true;
            video.playsinline = true;
            video.preload = 'metadata';
            video.style.width = '100%';
            video.style.height = '100%';
            video.style.objectFit = 'cover';
            card.appendChild(video);
            card.dataset.videoSrc = item.url;
        } else {
            const img = document.createElement('img');
            img.src = item.url;
            img.alt = item.alt;
            img.loading = 'lazy';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            card.appendChild(img);
        }
        
        container.appendChild(card);
    });
    
    actualizarCarrusel2D(0);
    
    document.getElementById('prevBtn2d').addEventListener('click', () => navegarCarrusel(-1));
    document.getElementById('nextBtn2d').addEventListener('click', () => navegarCarrusel(1));
    
    document.addEventListener('keydown', (e) => {
        if (document.getElementById('carrusel').classList.contains('active')) {
            if (e.key === 'ArrowLeft') navegarCarrusel(-1);
            if (e.key === 'ArrowRight') navegarCarrusel(1);
        }
    });
    
    iniciarAutoRotacion();
}

function actualizarCarrusel2D(centroIndex) {
    const cards = document.querySelectorAll('.carousel-card');
    const total = cards.length;
    
    cards.forEach(card => {
        card.className = 'carousel-card';
    });
    
    cards.forEach((card, index) => {
        let diff = index - centroIndex;
        
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        
        const absDiff = Math.abs(diff);
        
        if (absDiff === 0) {
            card.classList.add('center');
            const video = card.querySelector('video');
            if (video) {
                video.play().catch(() => {});
                videoElement = video;
            }
        } else if (absDiff === 1) {
            if (diff < 0) {
                card.classList.add('left-1');
            } else {
                card.classList.add('right-1');
            }
            const video = card.querySelector('video');
            if (video) {
                video.pause();
            }
        } else if (absDiff === 2) {
            if (diff < 0) {
                card.classList.add('left-2');
            } else {
                card.classList.add('right-2');
            }
            const video = card.querySelector('video');
            if (video) {
                video.pause();
            }
        } else {
            card.classList.add('hidden');
            const video = card.querySelector('video');
            if (video) {
                video.pause();
            }
        }
    });
    
    document.getElementById('counter').textContent = 
        `${String(centroIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    
    actualizarLeyenda(centroIndex);
}

function navegarCarrusel(direccion) {
    if (isTransitioning) return;
    isTransitioning = true;
    
    detenerAutoRotacion();
    
    const newIndex = (currentIndex + direccion + totalSlides) % totalSlides;
    currentIndex = newIndex;
    
    actualizarCarrusel2D(currentIndex);
    
    setTimeout(() => {
        isTransitioning = false;
        setTimeout(iniciarAutoRotacion, 4000);
    }, 600);
}

// ===== AUTO-ROTACIÓN =====
function iniciarAutoRotacion() {
    detenerAutoRotacion();
    autoRotateInterval = setInterval(() => {
        if (document.getElementById('carrusel').classList.contains('active')) {
            if (!isTransitioning) {
                navegarCarrusel(1);
            }
        }
    }, 5000);
}

function detenerAutoRotacion() {
    if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
    }
}

// ===== EVENT LISTENERS =====
document.getElementById('verFotos').addEventListener('click', function() {
    cambiarPantalla('carrusel');
    setTimeout(() => {
        if (!document.querySelector('.carousel-card')) {
            inicializarCarrusel2D();
        } else {
            actualizarCarrusel2D(currentIndex);
        }
        iniciarAutoRotacion();
    }, 100);
});

document.getElementById('volverInicio').addEventListener('click', function() {
    detenerAutoRotacion();
    if (videoElement) {
        videoElement.pause();
        videoElement.currentTime = 0;
        videoElement = null;
    }
    cambiarPantalla('celebracion');
    document.getElementById('flame').classList.remove('apagada');
    cambiarFrase();
});

// ===== RESPONSIVE =====
window.addEventListener('resize', () => {
    if (document.getElementById('carrusel').classList.contains('active')) {
        if (document.querySelector('.carousel-card')) {
            actualizarCarrusel2D(currentIndex);
        }
    }
});

// ===== INICIO =====
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('flame').classList.remove('apagada');
    crearCorazonesFlotantes();
});