// Elementos
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');
const versionOptions = document.querySelectorAll('.version-option');
const readMoreBtn = document.getElementById('readMoreBtn');
const expandedContent = document.getElementById('expandedContent');
const downloadBtn = document.getElementById('downloadBtn');
const stickyBar = document.getElementById('stickyBar');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');

// Estado del lightbox
let currentLightboxIndex = 0;
const thumbnailsArray = Array.from(thumbnails);

// Precios
const prices = {
    'switch2': '$14.99',
    'switch': '$14.99',
    'upgrade': '$4.99'
};

// Cambiar imagen principal
thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const fullSrc = thumb.getAttribute('data-full');
        mainImage.src = fullSrc;
        currentLightboxIndex = index;
    });
});

// Funciones del lightbox
function openLightbox(index) {
    currentLightboxIndex = index;
    const fullSrc = thumbnailsArray[index].getAttribute('data-full');
    lightboxImg.src = fullSrc;
    lightboxCounter.textContent = `${index + 1} / ${thumbnailsArray.length}`;
    lightbox.classList.add('active');
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

function showPrevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + thumbnailsArray.length) % thumbnailsArray.length;
    const fullSrc = thumbnailsArray[currentLightboxIndex].getAttribute('data-full');
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        lightboxImg.src = fullSrc;
        lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${thumbnailsArray.length}`;
        lightboxImg.style.opacity = '1';
    }, 150);
}

function showNextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % thumbnailsArray.length;
    const fullSrc = thumbnailsArray[currentLightboxIndex].getAttribute('data-full');
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        lightboxImg.src = fullSrc;
        lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${thumbnailsArray.length}`;
        lightboxImg.style.opacity = '1';
    }, 150);
}

// Abrir lightbox
mainImage.addEventListener('click', () => {
    const activeIndex = thumbnailsArray.findIndex(t => t.classList.contains('active'));
    openLightbox(activeIndex >= 0 ? activeIndex : 0);
});

// Eventos del lightbox
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Navegación con teclado
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowLeft') {
        showPrevImage();
    } else if (e.key === 'ArrowRight') {
        showNextImage();
    }
});

// Selector de versión
versionOptions.forEach(option => {
    option.addEventListener('click', () => {
        versionOptions.forEach(opt => opt.classList.remove('checked'));
        option.classList.add('checked');
        const radio = option.querySelector('input');
        radio.checked = true;
        
        // Actualizar precio
        const priceEl = document.getElementById('price');
        const stickyPrice = document.querySelector('.sticky-price');
        const newPrice = prices[radio.value];
        priceEl.textContent = newPrice;
        if (stickyPrice) {
            stickyPrice.textContent = newPrice;
        }
    });
});

// Read more
let expanded = false;
readMoreBtn.addEventListener('click', () => {
    expanded = !expanded;
    if (expanded) {
        expandedContent.style.display = 'block';
        readMoreBtn.querySelector('.plus-icon').textContent = '−';
        readMoreBtn.childNodes[2].textContent = 'Read less';
    } else {
        expandedContent.style.display = 'none';
        readMoreBtn.querySelector('.plus-icon').textContent = '+';
        readMoreBtn.childNodes[2].textContent = 'Read more';
    }
});

// Sticky bar
let lastScroll = 0;
const productSection = document.querySelector('.product-layout');

window.addEventListener('scroll', () => {
    if (!productSection) return;
    
    const productBottom = productSection.offsetTop + productSection.offsetHeight;
    const scrollPos = window.pageYOffset;
    
    if (scrollPos > productBottom) {
        stickyBar.classList.add('visible');
    } else {
        stickyBar.classList.remove('visible');
    }
});

// Download
downloadBtn.addEventListener('click', () => {
    downloadBtn.disabled = true;
    downloadBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;">
            <circle cx="12" cy="12" r="10" opacity="0.25"/>
            <path d="M12 2a10 10 0 0 1 10 10" opacity="0.75"/>
        </svg>
        Downloading...
    `;
    
    setTimeout(() => {
        downloadBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
            Complete!
        `;
        
        setTimeout(() => {
            downloadBtn.disabled = false;
            downloadBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Direct download
            `;
        }, 2000);
    }, 2000);
});

// Carrusel de juegos relacionados
const carouselPrevBtn = document.getElementById('carouselPrevBtn');
const carouselNextBtn = document.getElementById('carouselNextBtn');
const gamesGrid = document.getElementById('gamesGrid');

if (carouselPrevBtn && carouselNextBtn && gamesGrid) {
    carouselPrevBtn.addEventListener('click', () => {
        gamesGrid.scrollBy({ left: -300, behavior: 'smooth' });
    });

    carouselNextBtn.addEventListener('click', () => {
        gamesGrid.scrollBy({ left: 300, behavior: 'smooth' });
    });
}

// Wishlist en game cards
const gameWishlists = document.querySelectorAll('.game-wishlist');
gameWishlists.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('active');
    });
});

// Animación de spin
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

console.log('✅ Nintendo Store - Pixel Perfect Clone Ready!');
