// ==========================================================================
// SISTEMA RESPONSIVO AVANZADO
// ==========================================================================

class ResponsiveManager {
    constructor() {
        this.breakpoints = {
            xs: 480,
            sm: 768,
            md: 1024,
            lg: 1200,
            xl: 1400
        };
        
        this.currentBreakpoint = this.getCurrentBreakpoint();
        this.previousBreakpoint = this.currentBreakpoint;
        this.isMobile = this.currentBreakpoint === 'xs' || this.currentBreakpoint === 'sm';
        this.isTablet = this.currentBreakpoint === 'md';
        this.isDesktop = this.currentBreakpoint === 'lg' || this.currentBreakpoint === 'xl';
        
        this.resizers = [];
        this.observers = [];
    }
    
    init() {
        this.setupViewport();
        this.setupResizeHandler();
        this.setupTouchDetection();
        this.setupOrientationHandler();
        this.setupPerformanceOptimizations();
        this.setupComponentAdaptation();
        this.setupImageOptimization();
        this.setupNavigationAdaptation();
    }
    
    // ==========================================================================
    // CONFIGURACIÓN BÁSICA
    // ==========================================================================
    
    setupViewport() {
        // Asegurar viewport correcto
        const viewportMeta = document.querySelector('meta[name="viewport"]');
        if (!viewportMeta) {
            const meta = document.createElement('meta');
            meta.name = 'viewport';
            meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover';
            document.head.appendChild(meta);
        }
        
        // Prevenir zoom en iOS
        document.addEventListener('touchstart', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
                return;
            }
            
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });
    }
    
    setupResizeHandler() {
        let resizeTimeout;
        let lastWidth = window.innerWidth;
        
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            
            // Agregar clase temporal para deshabilitar transiciones
            document.body.classList.add('resizing');
            
            resizeTimeout = setTimeout(() => {
                document.body.classList.remove('resizing');
                
                const newWidth = window.innerWidth;
                const widthChange = Math.abs(newWidth - lastWidth);
                
                // Solo ejecutar cambios si hay una diferencia significativa
                if (widthChange > 50) {
                    this.handleResize(newWidth);
                    lastWidth = newWidth;
                }
            }, 250);
        });
        
        // Ejecutar al cargar
        this.handleResize(window.innerWidth);
    }
    
    handleResize(width) {
        this.previousBreakpoint = this.currentBreakpoint;
        this.currentBreakpoint = this.getBreakpoint(width);
        
        // Actualizar flags
        this.isMobile = this.currentBreakpoint === 'xs' || this.currentBreakpoint === 'sm';
        this.isTablet = this.currentBreakpoint === 'md';
        this.isDesktop = this.currentBreakpoint === 'lg' || this.currentBreakpoint === 'xl';
        
        // Actualizar clases en body
        this.updateBodyClasses();
        
        // Ejecutar resizers
        this.executeResizers();
        
        // Notificar observadores
        this.notifyObservers();
        
        console.log(`📱 Breakpoint: ${this.currentBreakpoint} (${width}px)`);
    }
    
    getBreakpoint(width) {
        if (width < this.breakpoints.xs) return 'xs';
        if (width < this.breakpoints.sm) return 'sm';
        if (width < this.breakpoints.md) return 'md';
        if (width < this.breakpoints.lg) return 'lg';
        return 'xl';
    }
    
    getCurrentBreakpoint() {
        return this.getBreakpoint(window.innerWidth);
    }
    
    updateBodyClasses() {
        // Remover clases anteriores
        document.body.classList.remove('bp-xs', 'bp-sm', 'bp-md', 'bp-lg', 'bp-xl');
        document.body.classList.remove('mobile', 'tablet', 'desktop');
        
        // Agregar clases actuales
        document.body.classList.add(`bp-${this.currentBreakpoint}`);
        
        if (this.isMobile) {
            document.body.classList.add('mobile');
        } else if (this.isTablet) {
            document.body.classList.add('tablet');
        } else {
            document.body.classList.add('desktop');
        }
    }
    
    // ==========================================================================
    // DETECCIÓN DE DISPOSITIVO
    // ==========================================================================
    
    setupTouchDetection() {
        // Detectar si es dispositivo táctil
        const isTouchDevice = 'ontouchstart' in window || 
                             navigator.maxTouchPoints > 0 ||
                             navigator.msMaxTouchPoints > 0;
        
        if (isTouchDevice) {
            document.body.classList.add('touch-device');
            
            // Mejorar experiencia táctil
            this.enhanceTouchExperience();
        } else {
            document.body.classList.add('no-touch');
            
            // Mejorar experiencia con mouse
            this.enhanceMouseExperience();
        }
    }
    
    enhanceTouchExperience() {
        // Aumentar áreas táctiles
        const touchElements = document.querySelectorAll('button, a, .btn, .nav-item, .skill-item');
        
        touchElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const minSize = 44; // Tamaño mínimo recomendado para toques
            
            if (rect.width < minSize || rect.height < minSize) {
                el.style.minWidth = `${Math.max(rect.width, minSize)}px`;
                el.style.minHeight = `${Math.max(rect.height, minSize)}px`;
                el.style.padding = '12px 20px';
            }
        });
        
        // Mejorar feedback táctil
        document.addEventListener('touchstart', (e) => {
            const target = e.target;
            
            if (target.matches('button, a, .btn, .clickable')) {
                target.classList.add('touch-active');
                
                setTimeout(() => {
                    target.classList.remove('touch-active');
                }, 300);
            }
        }, { passive: true });
    }
    
    enhanceMouseExperience() {
        // Efectos hover solo para mouse
        document.body.classList.add('has-hover');
    }
    
    setupOrientationHandler() {
        // Manejar cambios de orientación
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleResize(window.innerWidth);
                this.fixViewportAfterOrientation();
            }, 300);
        });
    }
    
    fixViewportAfterOrientation() {
        // Solucionar problemas comunes después de cambio de orientación
        if (window.innerHeight > window.innerWidth) {
            // Portrait
            document.body.classList.add('portrait');
            document.body.classList.remove('landscape');
        } else {
            // Landscape
            document.body.classList.add('landscape');
            document.body.classList.remove('portrait');
        }
        
        // Forzar reflow en elementos críticos
        const criticalElements = document.querySelectorAll('.hero-container, .nav-container');
        criticalElements.forEach(el => {
            el.style.display = 'none';
            void el.offsetWidth; // Trigger reflow
            el.style.display = '';
        });
    }
    
    // ==========================================================================
    // OPTIMIZACIONES DE RENDIMIENTO
    // ==========================================================================
    
    setupPerformanceOptimizations() {
        // Desactivar efectos pesados en dispositivos lentos
        if (this.isLowPerformanceDevice()) {
            this.disableHeavyEffects();
        }
        
        // Lazy loading de imágenes fuera del viewport
        this.setupLazyLoading();
        
        // Critical CSS inlining ya está hecho en HTML
    }
    
    isLowPerformanceDevice() {
        // Detectar dispositivos con baja capacidad
        const memory = navigator.deviceMemory;
        const cores = navigator.hardwareConcurrency;
        
        return memory < 4 || cores < 4 || this.isMobile;
    }
    
    disableHeavyEffects() {
        const heavyEffects = document.querySelectorAll('.matrix-rain, .binary-grid, .tech-orbs, .particle');
        heavyEffects.forEach(effect => {
            effect.style.display = 'none';
            effect.style.animation = 'none';
        });
        
        // Desactivar animaciones CSS
        document.body.classList.add('reduce-motion');
        
        // Usar imágenes estáticas en lugar de GIFs/animaciones
        const animatedImages = document.querySelectorAll('img[src*=".gif"], img[data-animated]');
        animatedImages.forEach(img => {
            const staticSrc = img.dataset.static;
            if (staticSrc) {
                img.src = staticSrc;
            }
        });
    }
    
    setupLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.1
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback para navegadores antiguos
            lazyImages.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
    
    // ==========================================================================
    // ADAPTACIÓN DE COMPONENTES
    // ==========================================================================
    
    setupComponentAdaptation() {
        // Adaptar grid de skills
        this.adaptSkillsGrid();
        
        // Adaptar timeline
        this.adaptTimeline();
        
        // Adaptar proyectos
        this.adaptProjects();
        
        // Adaptar navegación
        this.adaptNavigation();
    }
    
    adaptSkillsGrid() {
        this.addResizer(() => {
            const grid = document.querySelector('.skills-grid');
            if (!grid) return;
            
            if (this.isMobile) {
                grid.style.gridTemplateColumns = '1fr';
                grid.style.gap = '20px';
            } else if (this.isTablet) {
                grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
                grid.style.gap = '25px';
            } else {
                grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
                grid.style.gap = '30px';
            }
        });
    }
    
    adaptTimeline() {
        this.addResizer(() => {
            const timeline = document.querySelector('.timeline');
            if (!timeline) return;
            
            if (this.isMobile) {
                // Timeline vertical simple para móvil
                timeline.style.paddingLeft = '0';
                timeline.style.marginLeft = '20px';
                
                const items = document.querySelectorAll('.timeline-item');
                items.forEach(item => {
                    item.style.paddingLeft = '40px';
                    item.style.marginBottom = '30px';
                });
                
                const markers = document.querySelectorAll('.timeline-marker');
                markers.forEach(marker => {
                    marker.style.left = '0';
                });
            }
        });
    }
    
    adaptProjects() {
        this.addResizer(() => {
            const grid = document.querySelector('.projects-grid');
            if (!grid) return;
            
            if (this.isMobile) {
                grid.style.gridTemplateColumns = '1fr';
                grid.style.gap = '25px';
            } else if (this.isTablet) {
                grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
                grid.style.gap = '30px';
            } else {
                grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
                grid.style.gap = '35px';
            }
        });
    }
    
    adaptNavigation() {
        this.addResizer(() => {
            const nav = document.querySelector('.hacker-nav');
            const menu = document.querySelector('.nav-menu');
            
            if (!nav || !menu) return;
            
            if (this.isMobile) {
                // Ocultar menú completo, mostrar toggle
                menu.style.display = 'none';
                
                // Ajustar logo para móvil
                const logoText = nav.querySelector('.logo-name');
                if (logoText) {
                    logoText.style.fontSize = '0.9rem';
                }
            } else {
                // Mostrar menú completo
                menu.style.display = 'flex';
            }
        });
    }
    
    // ==========================================================================
    // OPTIMIZACIÓN DE IMÁGENES
    // ==========================================================================
    
    setupImageOptimization() {
        this.addResizer(() => {
            const images = document.querySelectorAll('img[data-srcset]');
            
            images.forEach(img => {
                const srcset = img.dataset.srcset;
                const sizes = srcset.split(',');
                
                // Encontrar la imagen adecuada para el breakpoint actual
                let selectedSrc = img.src;
                
                for (let size of sizes) {
                    const [url, width] = size.trim().split(' ');
                    const imgWidth = parseInt(width);
                    
                    if (this.isMobile && imgWidth <= 768) {
                        selectedSrc = url;
                        break;
                    } else if (this.isTablet && imgWidth <= 1024) {
                        selectedSrc = url;
                        break;
                    } else if (this.isDesktop && imgWidth > 1024) {
                        selectedSrc = url;
                        break;
                    }
                }
                
                if (selectedSrc !== img.src) {
                    img.src = selectedSrc;
                }
            });
        });
    }
    
    // ==========================================================================
    // SISTEMA DE REGISTRO Y EJECUCIÓN
    // ==========================================================================
    
    addResizer(callback) {
        this.resizers.push(callback);
        callback(); // Ejecutar inmediatamente
    }
    
    executeResizers() {
        this.resizers.forEach(callback => {
            try {
                callback();
            } catch (error) {
                console.error('Error in resizer:', error);
            }
        });
    }
    
    addObserver(callback) {
        this.observers.push(callback);
    }
    
    notifyObservers() {
        this.observers.forEach(callback => {
            try {
                callback({
                    breakpoint: this.currentBreakpoint,
                    previous: this.previousBreakpoint,
                    isMobile: this.isMobile,
                    isTablet: this.isTablet,
                    isDesktop: this.isDesktop
                });
            } catch (error) {
                console.error('Error in observer:', error);
            }
        });
    }
    
    // ==========================================================================
    // UTILIDADES PÚBLICAS
    // ==========================================================================
    
    isBreakpointOrLarger(breakpoint) {
        const breakpointOrder = ['xs', 'sm', 'md', 'lg', 'xl'];
        const currentIndex = breakpointOrder.indexOf(this.currentBreakpoint);
        const targetIndex = breakpointOrder.indexOf(breakpoint);
        
        return currentIndex >= targetIndex;
    }
    
    isBreakpointOrSmaller(breakpoint) {
        const breakpointOrder = ['xs', 'sm', 'md', 'lg', 'xl'];
        const currentIndex = breakpointOrder.indexOf(this.currentBreakpoint);
        const targetIndex = breakpointOrder.indexOf(breakpoint);
        
        return currentIndex <= targetIndex;
    }
    
    getDeviceType() {
        if (this.isMobile) return 'mobile';
        if (this.isTablet) return 'tablet';
        return 'desktop';
    }
    
    // ==========================================================================
    // MANEJO DE ERRORES
    // ==========================================================================
    
    setupErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('Responsive error:', e.error);
            
            // Intentar recuperación
            this.attemptRecovery();
        });
    }
    
    attemptRecovery() {
        // Intentar recuperar el layout
        document.body.classList.add('recovery-mode');
        
        // Forzar reflow
        void document.body.offsetWidth;
        
        // Ejecutar resizers
        this.executeResizers();
        
        setTimeout(() => {
            document.body.classList.remove('recovery-mode');
        }, 1000);
    }
}

// ==========================================================================
// CSS DINÁMICO PARA RESPONSIVE
// ==========================================================================

const responsiveCSS = `
    /* Clases para diferentes breakpoints */
    .bp-xs .hero-main-title { font-size: 1.8rem !important; }
    .bp-sm .hero-main-title { font-size: 2.2rem !important; }
    .bp-md .hero-main-title { font-size: 2.8rem !important; }
    
    /* Clases para tipo de dispositivo */
    .mobile .hero-container { grid-template-columns: 1fr !important; }
    .tablet .hero-container { grid-template-columns: 1fr 1fr !important; }
    
    /* Optimizaciones para touch */
    .touch-device button,
    .touch-device a,
    .touch-device .btn {
        min-height: 44px !important;
        min-width: 44px !important;
    }
    
    .touch-device .touch-active {
        transform: scale(0.95) !important;
        opacity: 0.8 !important;
        transition: transform 0.1s ease !important;
    }
    
    /* Desactivar hover en touch */
    .touch-device *:hover {
        transform: none !important;
    }
    
    /* Mejorar hover para mouse */
    .has-hover .skill-item:hover,
    .has-hover .project-card:hover,
    .has-hover .certificate-card:hover {
        transform: translateY(-5px) !important;
    }
    
    /* Orientación */
    .portrait .hero-section { min-height: 100vh !important; }
    .landscape .hero-section { min-height: 80vh !important; }
    
    /* Reduce motion */
    .reduce-motion *,
    .reduce-motion *::before,
    .reduce-motion *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    /* Recovery mode */
    .recovery-mode {
        opacity: 0.99 !important;
    }
    
    /* Resizing indicator */
    .resizing * {
        transition: none !important;
    }
    
    /* Scroll optimizations */
    .mobile {
        -webkit-overflow-scrolling: touch !important;
    }
    
    /* Safe areas para iPhone X y similares */
    @supports (padding: max(0px)) {
        .mobile .hacker-nav {
            padding-left: max(20px, env(safe-area-inset-left));
            padding-right: max(20px, env(safe-area-inset-right));
        }
        
        .mobile .hero-section {
            padding-left: max(20px, env(safe-area-inset-left));
            padding-right: max(20px, env(safe-area-inset-right));
        }
    }
`;

// Agregar CSS dinámico
const style = document.createElement('style');
style.textContent = responsiveCSS;
document.head.appendChild(style);

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const responsiveManager = new ResponsiveManager();
    responsiveManager.init();
    
    // Hacer disponible globalmente
    window.responsive = responsiveManager;
    
    // Exportar API pública
    window.Responsive = {
        getBreakpoint: () => responsiveManager.currentBreakpoint,
        isMobile: () => responsiveManager.isMobile,
        isTablet: () => responsiveManager.isTablet,
        isDesktop: () => responsiveManager.isDesktop,
        onBreakpointChange: (callback) => responsiveManager.addObserver(callback)
    };
});

// ==========================================================================
// POLYFILLS Y FALLBACKS
// ==========================================================================

// Polyfill para IntersectionObserver
if (!('IntersectionObserver' in window)) {
    console.warn('IntersectionObserver not supported, loading polyfill...');
    
    // Cargar polyfill dinámicamente
    const script = document.createElement('script');
    script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
    document.head.appendChild(script);
}

// Polyfill para object-fit en imágenes
if (!('objectFit' in document.documentElement.style)) {
    document.addEventListener('DOMContentLoaded', () => {
        const images = document.querySelectorAll('img[style*="object-fit"]');
        images.forEach(img => {
            const parent = img.parentElement;
            if (parent) {
                parent.style.backgroundImage = `url("${img.src}")`;
                parent.style.backgroundSize = 'cover';
                parent.style.backgroundPosition = 'center';
                img.style.display = 'none';
            }
        });
    });
}

// Detectar y manejar navegadores antiguos
const isIE = !!document.documentMode;
const isOldEdge = !isIE && !!window.StyleMedia;

if (isIE || isOldEdge) {
    document.documentElement.classList.add('legacy-browser');
    
    // Cargar polyfills adicionales
    const legacyScripts = [
        'https://cdnjs.cloudflare.com/ajax/libs/flexibility/2.0.1/flexibility.js'
    ];
    
    legacyScripts.forEach(src => {
        const script = document.createElement('script');
        script.src = src;
        document.head.appendChild(script);
    });
}