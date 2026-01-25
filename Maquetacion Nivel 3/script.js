// Estado
const state = {
    currentImageIndex: 0,
    isExpanded: false,
    prices: { switch2: '$14.99', switch: '$14.99', upgrade: '$4.99' },
    currentMenu: null
};

// Elementos
const el = {
    thumbnails: document.querySelectorAll('.thumbnail'),
    mainImage: document.getElementById('mainImage'),
    readMoreBtn: document.getElementById('readMoreBtn'),
    expandedContent: document.getElementById('expandedContent'),
    downloadBtn: document.getElementById('downloadBtn'),
    stickyBar: document.getElementById('stickyBar'),
    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxCounter: document.getElementById('lightboxCounter'),
    price: document.getElementById('price'),
    stickyPrice: document.querySelector('.sticky-price')
};

// MEGA MENUS
const megaMenus = {
    explore: document.getElementById('exploreMenu'),
    shop: document.getElementById('shopMenu'),
    support: document.getElementById('supportMenu')
};

// Función para abrir/cerrar mega menús
function toggleMegaMenu(menuName) {
    const menu = megaMenus[menuName];
    const navLink = document.querySelector(`[data-menu="${menuName}"]`);
    
    // Si el menú actual está abierto, cerrarlo
    if (state.currentMenu === menuName) {
        menu.classList.remove('active');
        navLink.classList.remove('active');
        state.currentMenu = null;
    } else {
        // Cerrar todos los menús
        Object.values(megaMenus).forEach(m => m.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        
        // Abrir el menú seleccionado
        menu.classList.add('active');
        navLink.classList.add('active');
        state.currentMenu = menuName;
    }
}

// Event listeners para los enlaces de navegación
document.querySelectorAll('.nav-link[data-menu]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const menuName = link.getAttribute('data-menu');
        toggleMegaMenu(menuName);
    });
});

// Cerrar mega menú al hacer clic fuera
document.addEventListener('click', (e) => {
    const isNavLink = e.target.closest('.nav-link[data-menu]');
    const isMegaMenu = e.target.closest('.mega-menu');
    
    if (!isNavLink && !isMegaMenu && state.currentMenu) {
        Object.values(megaMenus).forEach(m => m.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        state.currentMenu = null;
    }
});

// Galería de imágenes
document.querySelector('.thumbnails-container')?.addEventListener('click', (e) => {
    const thumb = e.target.closest('.thumbnail');
    if (!thumb) return;
    
    el.thumbnails.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    el.mainImage.src = thumb.dataset.full;
    state.currentImageIndex = [...el.thumbnails].indexOf(thumb);
});

// Lightbox
const lightbox = {
    open(index = state.currentImageIndex) {
        state.currentImageIndex = index;
        this.update();
        el.lightbox.classList.add('active');
    },
    close() {
        el.lightbox.classList.remove('active');
    },
    navigate(direction) {
        const total = el.thumbnails.length;
        state.currentImageIndex = (state.currentImageIndex + direction + total) % total;
        el.lightboxImg.style.opacity = '0';
        setTimeout(() => {
            this.update();
            el.lightboxImg.style.opacity = '1';
        }, 150);
    },
    update() {
        const thumb = el.thumbnails[state.currentImageIndex];
        el.lightboxImg.src = thumb.dataset.full;
        el.lightboxCounter.textContent = `${state.currentImageIndex + 1} / ${el.thumbnails.length}`;
    }
};

// Eventos lightbox
el.mainImage?.addEventListener('click', () => lightbox.open());

el.lightbox?.addEventListener('click', (e) => {
    if (e.target.id === 'lightboxClose' || e.target === el.lightbox) lightbox.close();
    if (e.target.closest('#lightboxPrev')) lightbox.navigate(-1);
    if (e.target.closest('#lightboxNext')) lightbox.navigate(1);
});

document.addEventListener('keydown', (e) => {
    // Manejar Escape para lightbox
    if (el.lightbox?.classList.contains('active')) {
        const actions = {
            'Escape': () => lightbox.close(),
            'ArrowLeft': () => lightbox.navigate(-1),
            'ArrowRight': () => lightbox.navigate(1)
        };
        actions[e.key]?.();
        return;
    }
    
    // Manejar Escape para mega menús
    if (e.key === 'Escape' && state.currentMenu) {
        Object.values(megaMenus).forEach(m => m.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        state.currentMenu = null;
    }
});

// Selector de versión
document.querySelector('.version-options')?.addEventListener('click', (e) => {
    const option = e.target.closest('.version-option');
    if (!option) return;
    
    document.querySelectorAll('.version-option').forEach(opt => opt.classList.remove('checked'));
    option.classList.add('checked');
    
    const radio = option.querySelector('input');
    radio.checked = true;
    const newPrice = state.prices[radio.value];
    if (el.price) el.price.textContent = newPrice;
    if (el.stickyPrice) el.stickyPrice.textContent = newPrice;
});

// Read more
el.readMoreBtn?.addEventListener('click', () => {
    state.isExpanded = !state.isExpanded;
    el.expandedContent.style.display = state.isExpanded ? 'block' : 'none';
    el.readMoreBtn.querySelector('.plus-icon').textContent = state.isExpanded ? '−' : '+';
    el.readMoreBtn.childNodes[2].textContent = state.isExpanded ? 'Read less' : 'Read more';
});

// Sticky bar
const productSection = document.querySelector('.product-layout');
if (productSection && el.stickyBar) {
    window.addEventListener('scroll', () => {
        const shouldShow = window.pageYOffset > productSection.offsetTop + productSection.offsetHeight;
        el.stickyBar.classList.toggle('visible', shouldShow);
    });
}

// Download
const btnStates = {
    default: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Direct download`,
    loading: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" opacity="0.75"/></svg>Downloading...`,
    complete: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Complete!`
};

el.downloadBtn?.addEventListener('click', function() {
    this.disabled = true;
    this.innerHTML = btnStates.loading;
    
    setTimeout(() => {
        this.innerHTML = btnStates.complete;
        setTimeout(() => {
            this.disabled = false;
            this.innerHTML = btnStates.default;
        }, 2000);
    }, 2000);
});

// Carrusel
const gamesGrid = document.getElementById('gamesGrid');
if (gamesGrid) {
    document.getElementById('carouselPrevBtn')?.addEventListener('click', () => 
        gamesGrid.scrollBy({ left: -300, behavior: 'smooth' })
    );
    document.getElementById('carouselNextBtn')?.addEventListener('click', () => 
        gamesGrid.scrollBy({ left: 300, behavior: 'smooth' })
    );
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
