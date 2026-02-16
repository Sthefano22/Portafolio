// ==========================================================================
// PORTFOLIO PROFESIONAL - Luigi Viacaba
// Versión Unificada y Mejorada
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Iniciando Portfolio Profesional v3.0...');
    
    // ==========================================================================
    // PRELOADER
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    const progressFill = document.getElementById('progressFill');
    const statusText = document.getElementById('statusText');
    
    let progress = 0;
    
    function simulateLoad() {
        if (progress < 100) {
            progress += Math.random() * 5;
            if (progress > 100) progress = 100;
            
            if (progressFill) progressFill.style.width = progress + '%';
            if (statusText) statusText.textContent = Math.round(progress) + "%";
            
            setTimeout(simulateLoad, 50);
        } else {
            setTimeout(() => {
                if (preloader) {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        initAllSystems();
                    }, 500);
                } else {
                    initAllSystems();
                }
            }, 500);
        }
    }
    
    if (preloader) {
        simulateLoad();
    } else {
        initAllSystems();
    }
    
    // ==========================================================================
    // SISTEMAS PRINCIPALES - VERSIÓN MODULAR
    // ==========================================================================
    class PortfolioSystem {
        constructor() {
            this.modules = {};
            this.init();
        }
        
        init() {
            console.log('✅ Inicializando Portfolio System...');
            
            // Registrar e inicializar módulos
            this.registerModule('navigation', NavigationSystem);
            this.registerModule('animations', AnimationSystem);
            this.registerModule('contact', ContactSystem);
            this.registerModule('responsive', ResponsiveSystem);
            this.registerModule('interactive', InteractiveSystem);
            this.registerModule('notifications', NotificationSystem);
            
            this.initializeModules();
            this.setupGlobalEvents();
            this.setupCertificateViewer();
            this.setupTheme();
        }
        
        registerModule(name, ModuleClass) {
            this.modules[name] = new ModuleClass();
        }
        
        initializeModules() {
            Object.values(this.modules).forEach(module => {
                if (typeof module.init === 'function') {
                    module.init();
                }
            });
        }
        
        setupGlobalEvents() {
            // Theme toggle
            const themeToggle = document.getElementById('themeToggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', () => this.toggleTheme());
            }
            
            // Scroll to top
            const scrollTop = document.getElementById('scrollTop');
            if (scrollTop) {
                scrollTop.addEventListener('click', () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
                
                // Mostrar botón scroll top al hacer scroll
                window.addEventListener('scroll', () => {
                    if (scrollTop) {
                        if (window.scrollY > 500) {
                            scrollTop.style.opacity = '1';
                            scrollTop.style.visibility = 'visible';
                        } else {
                            scrollTop.style.opacity = '0';
                            scrollTop.style.visibility = 'hidden';
                        }
                    }
                });
            }
            
            // Performance monitoring
            this.setupPerformanceMonitoring();
        }
        
        setupCertificateViewer() {
            const modal = document.getElementById('certificateModal');
            const modalImg = document.getElementById('modalImage');
            const closeModal = document.querySelector('.close-modal');
            
            if (!modal || !modalImg || !closeModal) return;
            
            const viewButtons = document.querySelectorAll('.view-certificate');
            
            viewButtons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const imageSrc = this.getAttribute('data-image');
                    if (imageSrc) {
                        modalImg.src = imageSrc;
                        modal.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                });
            });
            
            closeModal.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.classList.contains('active')) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }
        
        setupTheme() {
            const savedTheme = localStorage.getItem('portfolio-theme');
            if (savedTheme) {
                document.documentElement.setAttribute('data-theme', savedTheme);
            }
        }
        
        toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            
            this.modules.notifications?.show(`Tema cambiado a ${newTheme === 'dark' ? 'oscuro' : 'claro'}`, 'info');
            
            // Cambiar icono
            const themeIcon = document.querySelector('#themeToggle i');
            if (themeIcon) {
                themeIcon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
            }
        }
        
        setupPerformanceMonitoring() {
            window.addEventListener('load', () => {
                if ('performance' in window) {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    if (perfData) {
                        console.log('📊 Performance:', {
                            loadTime: perfData.loadEventEnd - perfData.loadEventStart,
                            domReady: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart
                        });
                    }
                }
            });
        }
    }
    
    // ==========================================================================
    // SISTEMA DE NAVEGACIÓN MEJORADO
    // ==========================================================================
    class NavigationSystem {
        constructor() {
            this.nav = document.querySelector('.hacker-nav');
            this.navToggle = document.getElementById('navToggle');
            this.navMenu = document.querySelector('.nav-menu');
            this.navItems = document.querySelectorAll('.nav-item');
            this.progressFill = document.querySelector('.nav-progress .progress-fill');
            this.currentSection = 'hero';
        }
        
        init() {
            this.setupNavToggle();
            this.setupNavLinks();
            this.setupScrollProgress();
            this.setupActiveSection();
            this.setupKeyboardNavigation();
        }
        
        setupNavToggle() {
            if (!this.navToggle || !this.navMenu) return;
            
            this.navToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.navMenu.classList.toggle('active');
                this.navToggle.classList.toggle('active');
            });
            
            // Cerrar menú al hacer click fuera
            document.addEventListener('click', (e) => {
                if (!this.nav.contains(e.target) && this.navMenu.classList.contains('active')) {
                    this.navMenu.classList.remove('active');
                    this.navToggle.classList.remove('active');
                }
            });
            
            // Prevenir cierre al hacer click dentro del menú
            this.navMenu.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
        
        setupNavLinks() {
            this.navItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    const targetId = item.getAttribute('href');
                    if (!targetId || targetId === '#') return;
                    
                    const targetSection = document.querySelector(targetId);
                    
                    if (targetSection) {
                        const navHeight = this.nav ? this.nav.offsetHeight : 80;
                        const targetPosition = targetSection.offsetTop - navHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                        
                        this.updateActiveNav(item.dataset.nav);
                        
                        if (window.innerWidth <= 768) {
                            if (this.navMenu) this.navMenu.classList.remove('active');
                            if (this.navToggle) this.navToggle.classList.remove('active');
                        }
                    }
                });
            });
        }
        
        setupScrollProgress() {
            if (!this.progressFill) return;
            
            window.addEventListener('scroll', () => {
                const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrolled = (window.scrollY / windowHeight) * 100;
                this.progressFill.style.width = `${scrolled}%`;
            });
        }
        
        setupActiveSection() {
            const sections = document.querySelectorAll('section[id]');
            if (sections.length === 0) return;
            
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '-100px 0px -100px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.currentSection = entry.target.id;
                        this.updateActiveNav(this.currentSection);
                    }
                });
            }, observerOptions);
            
            sections.forEach(section => observer.observe(section));
        }
        
        updateActiveNav(section) {
            this.navItems.forEach(item => {
                item.classList.remove('active');
                const href = item.getAttribute('href');
                if (href === `#${section}`) {
                    item.classList.add('active');
                }
            });
        }
        
        setupKeyboardNavigation() {
            document.addEventListener('keydown', (e) => {
                // Navegación con Alt + número
                if (e.altKey) {
                    let target = null;
                    switch(e.key) {
                        case '1':
                            target = document.querySelector('[data-nav="home"]');
                            break;
                        case '2':
                            target = document.querySelector('[data-nav="skills"]');
                            break;
                        case '3':
                            target = document.querySelector('[data-nav="exp"]');
                            break;
                        case '4':
                            target = document.querySelector('[data-nav="projects"]');
                            break;
                        case '5':
                            target = document.querySelector('[data-nav="certs"]');
                            break;
                    }
                    if (target) target.click();
                }
                
                // Cerrar menú con Escape
                if (e.key === 'Escape' && this.navMenu && this.navMenu.classList.contains('active')) {
                    this.navMenu.classList.remove('active');
                    if (this.navToggle) this.navToggle.classList.remove('active');
                }
            });
        }
    }
    
    // ==========================================================================
    // SISTEMA DE ANIMACIONES
    // ==========================================================================
    class AnimationSystem {
        constructor() {
            this.animatedElements = new Set();
            this.observer = null;
        }
        
        init() {
            this.setupIntersectionObserver();
            this.setupCounterAnimations();
            this.setupHoverEffects();
            this.setupScrollAnimations();
            this.setupTypingEffect();
        }
        
        setupIntersectionObserver() {
            if (!('IntersectionObserver' in window)) return;
            
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        this.animateElement(entry.target);
                        this.animatedElements.add(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });
            
            // Observar elementos animables
            document.querySelectorAll('.skill-item, .project-card, .certificate-card, .timeline-item').forEach(el => {
                this.observer.observe(el);
            });
        }
        
        animateElement(element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            requestAnimationFrame(() => {
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            });
        }
        
        setupCounterAnimations() {
            const counters = document.querySelectorAll('[data-count]');
            if (counters.length === 0) return;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            counters.forEach(counter => observer.observe(counter));
        }
        
        animateCounter(element) {
            const target = parseInt(element.dataset.count);
            const duration = 1500;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current);
            }, duration / steps);
        }
        
        setupHoverEffects() {
            const cards = document.querySelectorAll('.skill-item, .project-card, .certificate-card');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    if (window.innerWidth > 768) {
                        card.style.transform = 'translateY(-5px)';
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    if (window.innerWidth > 768) {
                        card.style.transform = 'translateY(0)';
                    }
                });
            });
        }
        
        setupScrollAnimations() {
            const heroBg = document.querySelector('.hero-bg');
            if (heroBg) {
                let ticking = false;
                
                window.addEventListener('scroll', () => {
                    if (!ticking) {
                        requestAnimationFrame(() => {
                            const scrolled = window.pageYOffset;
                            const rate = scrolled * -0.3;
                            heroBg.style.transform = `translateY(${rate}px)`;
                            ticking = false;
                        });
                        ticking = true;
                    }
                });
            }
        }
        
        setupTypingEffect() {
            const typeElement = document.querySelector('.type-text');
            if (!typeElement) return;
            
            const text = typeElement.textContent;
            typeElement.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    typeElement.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            
            // Iniciar después de un delay
            setTimeout(typeWriter, 1000);
        }
    }
    
    // ==========================================================================
    // SISTEMA DE CONTACTO
    // ==========================================================================
    class ContactSystem {
        constructor() {
            this.form = document.getElementById('contactForm');
            this.inputs = [];
        }
        
        init() {
            if (!this.form) return;
            
            this.setupFormValidation();
            this.setupFormSubmission();
            this.setupInputEffects();
            this.setupEmailCopy();
        }
        
        setupFormValidation() {
            this.inputs = this.form.querySelectorAll('input, textarea');
            
            this.inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearError(input));
            });
        }
        
        validateField(field) {
            const value = field.value.trim();
            const type = field.type;
            
            if (field.required && !value) {
                this.showError(field, 'Este campo es requerido');
                return false;
            }
            
            if (type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    this.showError(field, 'Email inválido');
                    return false;
                }
            }
            
            return true;
        }
        
        showError(field, message) {
            field.style.borderColor = 'var(--danger)';
            
            let errorTooltip = field.parentElement.querySelector('.error-tooltip');
            if (!errorTooltip) {
                errorTooltip = document.createElement('div');
                errorTooltip.className = 'error-tooltip';
                field.parentElement.appendChild(errorTooltip);
            }
            
            errorTooltip.textContent = message;
            errorTooltip.style.display = 'block';
            
            field.style.animation = 'shake 0.5s ease';
            setTimeout(() => field.style.animation = '', 500);
        }
        
        clearError(field) {
            field.style.borderColor = '';
            
            const errorTooltip = field.parentElement.querySelector('.error-tooltip');
            if (errorTooltip) {
                errorTooltip.style.display = 'none';
            }
        }
        
        setupFormSubmission() {
            this.form.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                let isValid = true;
                this.inputs.forEach(input => {
                    if (!this.validateField(input)) {
                        isValid = false;
                    }
                });
                
                if (!isValid) {
                    if (portfolio && portfolio.modules.notifications) {
                        portfolio.modules.notifications.show('Por favor, corrige los errores en el formulario', 'warning');
                    }
                    return;
                }
                
                await this.submitForm();
            });
        }
        
        async submitForm() {
            const submitBtn = this.form.querySelector('.btn-submit');
            if (!submitBtn) return;
            
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ENVIANDO...';
            submitBtn.disabled = true;
            
            // Simular envío
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Mostrar notificación
            if (portfolio && portfolio.modules.notifications) {
                portfolio.modules.notifications.show('¡Mensaje enviado con éxito! Te responderé en menos de 24 horas.', 'success');
            }
            
            // Resetear formulario
            this.form.reset();
            
            // Restaurar botón
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Efecto de éxito
            submitBtn.style.animation = 'pulseSuccess 0.5s ease';
            setTimeout(() => submitBtn.style.animation = '', 500);
        }
        
        setupInputEffects() {
            this.inputs.forEach(input => {
                const parent = input.parentElement;
                
                input.addEventListener('focus', () => {
                    parent.classList.add('focused');
                });
                
                input.addEventListener('blur', () => {
                    if (!input.value) {
                        parent.classList.remove('focused');
                    }
                });
            });
        }
        
        setupEmailCopy() {
            const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
            emailLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        const email = this.href.replace('mailto:', '');
                        navigator.clipboard.writeText(email)
                            .then(() => {
                                if (portfolio && portfolio.modules.notifications) {
                                    portfolio.modules.notifications.show('Email copiado al portapapeles', 'success');
                                }
                            })
                            .catch(() => {
                                window.location.href = this.href;
                            });
                    }
                });
            });
        }
    }
    
    // ==========================================================================
    // SISTEMA RESPONSIVO
    // ==========================================================================
    class ResponsiveSystem {
        constructor() {
            this.isMobile = false;
            this.lastWidth = window.innerWidth;
        }
        
        init() {
            this.detectDevice();
            this.setupResizeHandler();
            this.optimizeForDevice();
            this.setupTouchOptimizations();
        }
        
        detectDevice() {
            this.isMobile = window.innerWidth <= 768;
            document.body.classList.toggle('mobile', this.isMobile);
            document.body.classList.toggle('desktop', !this.isMobile);
        }
        
        setupResizeHandler() {
            let resizeTimeout;
            
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimeout);
                
                resizeTimeout = setTimeout(() => {
                    const newWidth = window.innerWidth;
                    
                    if (Math.abs(newWidth - this.lastWidth) > 100) {
                        this.lastWidth = newWidth;
                        this.detectDevice();
                        this.optimizeForDevice();
                    }
                }, 250);
            });
        }
        
        optimizeForDevice() {
            if (this.isMobile) {
                this.disableHeavyAnimations();
                this.optimizeImages();
                this.adjustLayoutForMobile();
            } else {
                this.enableAllEffects();
                this.adjustLayoutForDesktop();
            }
        }
        
        disableHeavyAnimations() {
            const heavyElements = document.querySelectorAll('.matrix-rain, .binary-grid, .glitch-overlay');
            heavyElements.forEach(el => {
                if (el.style) {
                    el.style.animation = 'none';
                    el.style.display = 'none';
                }
            });
        }
        
        optimizeImages() {
            const images = document.querySelectorAll('img[data-src-mobile]');
            images.forEach(img => {
                if (this.isMobile && img.dataset.srcMobile) {
                    img.src = img.dataset.srcMobile;
                }
            });
        }
        
        enableAllEffects() {
            const effects = document.querySelectorAll('.matrix-rain, .binary-grid, .glitch-overlay');
            effects.forEach(el => {
                if (el.style) {
                    el.style.animation = '';
                    el.style.display = '';
                }
            });
        }
        
        adjustLayoutForMobile() {
            // Ocultar elementos no esenciales en móvil
            const nonEssential = document.querySelectorAll('.status-indicator, .tech-orbs');
            nonEssential.forEach(el => {
                if (el.style) el.style.display = 'none';
            });
        }
        
        adjustLayoutForDesktop() {
            // Mostrar elementos en desktop
            const hiddenElements = document.querySelectorAll('.status-indicator, .tech-orbs');
            hiddenElements.forEach(el => {
                if (el.style) el.style.display = '';
            });
        }
        
        setupTouchOptimizations() {
            const clickableElements = document.querySelectorAll('button, a.btn, .clickable');
            
            clickableElements.forEach(el => {
                el.addEventListener('touchstart', () => {
                    el.style.transform = 'scale(0.98)';
                    el.style.transition = 'transform 0.1s ease';
                });
                
                el.addEventListener('touchend', () => {
                    el.style.transform = '';
                });
            });
        }
    }
    
    // ==========================================================================
    // SISTEMA INTERACTIVO
    // ==========================================================================
    class InteractiveSystem {
        constructor() {
            this.proModeActivated = false;
            this.proCode = ['p', 'r', 'o', 'g', 'r', 'a', 'm', 'm', 'e', 'r'];
            this.proIndex = 0;
        }
        
        init() {
            this.setupProMode();
            this.setupStatsTracking();
            this.setupSkillHover();
        }
        
        setupProMode() {
            document.addEventListener('keydown', (e) => {
                if (e.key.toLowerCase() === this.proCode[this.proIndex]) {
                    this.proIndex++;
                    
                    if (this.proIndex === this.proCode.length) {
                        this.activateProMode();
                        this.proIndex = 0;
                    }
                } else {
                    this.proIndex = 0;
                }
            });
        }
        
        activateProMode() {
            this.proModeActivated = true;
            document.body.classList.add('pro-mode');
            
            if (portfolio && portfolio.modules.notifications) {
                portfolio.modules.notifications.show('👨‍💻 MODO PROGRAMADOR ACTIVADO!', 'success');
            }
            
            const originalTitle = document.title;
            document.title = '👨‍💻 MODO PROGRAMADOR | Luigi Viacaba';
            
            // Efectos especiales
            document.body.style.animation = 'devModePulse 0.5s infinite alternate';
            
            setTimeout(() => {
                this.deactivateProMode(originalTitle);
            }, 5000);
        }
        
        deactivateProMode(originalTitle) {
            this.proModeActivated = false;
            document.body.classList.remove('pro-mode');
            document.title = originalTitle;
            document.body.style.animation = '';
        }
        
        setupStatsTracking() {
            this.stats = {
                pageViews: 1,
                interactions: 0,
                formSubmissions: 0
            };
            
            this.trackInteractions();
            
            window.addEventListener('load', () => {
                console.log('📊 Page view:', this.stats.pageViews);
            });
        }
        
        trackInteractions() {
            document.addEventListener('click', () => {
                this.stats.interactions++;
            });
        }
        
        setupSkillHover() {
            const skillItems = document.querySelectorAll('.skill-item');
            
            skillItems.forEach(skill => {
                skill.addEventListener('mouseenter', () => {
                    const skillName = skill.querySelector('h4').textContent;
                    if (skillName && portfolio && portfolio.modules.notifications) {
                        portfolio.modules.notifications.show(`Skill: ${skillName}`, 'info');
                    }
                });
            });
        }
    }
    
    // ==========================================================================
    // SISTEMA DE NOTIFICACIONES
    // ==========================================================================
    class NotificationSystem {
        constructor() {
            this.notificationQueue = [];
            this.isShowing = false;
        }
        
        init() {
            this.setupConnectionMonitoring();
            this.setupErrorHandling();
            this.addNotificationStyles();
        }
        
        show(message, type = 'info') {
            // Remover notificaciones existentes
            const existingNotifications = document.querySelectorAll('.notification');
            existingNotifications.forEach(notification => {
                notification.remove();
            });
            
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            
            const icons = {
                info: '💡',
                success: '✅',
                warning: '⚠️',
                error: '❌'
            };
            
            const icon = icons[type] || '💡';
            
            notification.innerHTML = `
                <div class="notification-content">
                    <span class="notification-icon">${icon}</span>
                    <span class="notification-text">${message}</span>
                </div>
            `;
            
            const typeColors = {
                info: 'rgba(0, 168, 255, 0.95)',
                success: 'rgba(0, 255, 157, 0.95)',
                warning: 'rgba(255, 204, 0, 0.95)',
                error: 'rgba(255, 71, 87, 0.95)'
            };
            
            const typeBorders = {
                info: '#00a8ff',
                success: '#00ff9d',
                warning: '#ffcc00',
                error: '#ff4757'
            };
            
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                left: 20px;
                padding: 15px;
                background: ${typeColors[type] || typeColors.info};
                color: var(--text-primary);
                border-radius: var(--radius-md);
                box-shadow: var(--shadow-glow);
                z-index: 10000;
                transform: translateY(-100%);
                transition: transform 0.3s ease;
                border: 2px solid ${typeBorders[type] || typeBorders.info};
                font-family: var(--font-heading);
                font-weight: 600;
                letter-spacing: 0.5px;
                backdrop-filter: blur(10px);
                display: flex;
                align-items: center;
                gap: 12px;
                max-width: 400px;
                margin: 0 auto;
            `;
            
            // Para desktop, ajustar posición
            if (window.innerWidth > 768) {
                notification.style.left = 'auto';
                notification.style.right = '20px';
                notification.style.maxWidth = '400px';
            }
            
            document.body.appendChild(notification);
            
            // Animar entrada
            requestAnimationFrame(() => {
                notification.style.transform = 'translateY(0)';
            });
            
            // Auto-remover después de 4 segundos
            setTimeout(() => {
                notification.style.transform = 'translateY(-100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }, 4000);
        }
        
        setupConnectionMonitoring() {
            window.addEventListener('online', () => {
                this.show('Conexión restablecida', 'success');
            });
            
            window.addEventListener('offline', () => {
                this.show('Sin conexión a internet', 'warning');
            });
        }
        
        setupErrorHandling() {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.addEventListener('error', function() {
                    console.log(`Error cargando imagen: ${this.src}`);
                    this.style.opacity = '0.5';
                    
                    // Intentar cargar fallback
                    if (this.dataset.fallback) {
                        this.src = this.dataset.fallback;
                    } else if (this.alt) {
                        // Crear placeholder basado en el alt text
                        this.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(this.alt)}&background=0a0a14&color=00ff9d&size=200`;
                    }
                });
            });
            
            // Capturar errores globales
            window.addEventListener('error', (e) => {
                console.error('Error global:', e.error);
            });
        }
        
        addNotificationStyles() {
            const animationsCSS = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                
                @keyframes pulseSuccess {
                    0% { box-shadow: 0 0 0 0 rgba(0, 255, 157, 0.7); }
                    70% { box-shadow: 0 0 0 10px rgba(0, 255, 157, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(0, 255, 157, 0); }
                }
                
                @keyframes devModePulse {
                    0% { filter: brightness(1); }
                    100% { filter: brightness(1.2); }
                }
                
                .error-tooltip {
                    position: absolute;
                    top: -30px;
                    left: 0;
                    background: var(--danger);
                    color: white;
                    padding: 5px 10px;
                    border-radius: var(--radius-sm);
                    font-size: 0.8rem;
                    white-space: nowrap;
                    display: none;
                    z-index: 100;
                    pointer-events: none;
                }
                
                .form-group.focused input,
                .form-group.focused textarea {
                    border-color: var(--primary) !important;
                }
            `;
            
            const style = document.createElement('style');
            style.textContent = animationsCSS;
            document.head.appendChild(style);
        }
    }
    
    // ==========================================================================
    // FUNCIÓN DE INICIALIZACIÓN PRINCIPAL
    // ==========================================================================
    function initAllSystems() {
        console.log('🎯 Inicializando todos los sistemas...');
        
        // Inicializar sistema principal
        window.portfolio = new PortfolioSystem();
        
        console.log('✅ Todos los sistemas listos y operativos');
        
        // Añadir clase loaded al body
        document.body.classList.add('loaded');
    }
});

// ==========================================================================
// API PÚBLICA DEL PORTFOLIO
// ==========================================================================
window.portfolioPro = {
    showNotification: function(message, type) {
        if (window.portfolio?.modules?.notifications) {
            window.portfolio.modules.notifications.show(message, type);
        } else {
            console.log(`[${type || 'INFO'}] ${message}`);
        }
    },
    
    copyToClipboard: function(text, message) {
        if (!navigator.clipboard) {
            console.error('Clipboard API no soportada');
            return;
        }
        
        navigator.clipboard.writeText(text)
            .then(() => {
                this.showNotification(message || 'Copiado al portapapeles', 'success');
            })
            .catch(err => {
                console.error('Error al copiar:', err);
                this.showNotification('Error al copiar', 'error');
            });
    },
    
    downloadCV: function() {
        this.showNotification('CV disponible próximamente', 'info');
    },
    
    viewAllProjects: function() {
        window.location.href = 'projects.html';
    },
    
    viewAllCertificates: function() {
        window.location.href = 'certificates.html';
    }
};

// ==========================================================================
// COMPATIBILIDAD PARA NAVEGADORES ANTIGUOS
// ==========================================================================
if (!String.prototype.trim) {
    String.prototype.trim = function() {
        return this.replace(/^\s+|\s+$/g, '');
    };
}

if (!Element.prototype.closest) {
    Element.prototype.closest = function(s) {
        var el = this;
        if (!document.documentElement.contains(el)) return null;
        do {
            if (el.matches(s)) return el;
            el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
    };
}

if (!Element.prototype.matches) {
    Element.prototype.matches = 
        Element.prototype.matchesSelector || 
        Element.prototype.mozMatchesSelector ||
        Element.prototype.msMatchesSelector || 
        Element.prototype.oMatchesSelector || 
        Element.prototype.webkitMatchesSelector ||
        function(s) {
            var matches = (this.document || this.ownerDocument).querySelectorAll(s),
                i = matches.length;
            while (--i >= 0 && matches.item(i) !== this) {}
            return i > -1;
        };
}

// Cargar fuentes
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
        console.log('✅ Fuentes cargadas correctamente');
    });
}

// Fallback para imágenes
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.complete || img.naturalHeight === 0) {
            img.style.opacity = '0.5';
            img.style.transition = 'opacity 0.3s ease';
            
            img.onload = function() {
                this.style.opacity = '1';
            };
            
            img.onerror = function() {
                this.style.opacity = '0.3';
                if (this.alt) {
                    // Crear placeholder con iniciales
                    const placeholder = document.createElement('div');
                    placeholder.style.width = '100%';
                    placeholder.style.height = '100%';
                    placeholder.style.background = 'var(--bg-card)';
                    placeholder.style.display = 'flex';
                    placeholder.style.alignItems = 'center';
                    placeholder.style.justifyContent = 'center';
                    placeholder.style.color = 'var(--primary)';
                    placeholder.style.fontFamily = 'var(--font-heading)';
                    placeholder.style.fontSize = '1.5rem';
                    placeholder.textContent = this.alt.charAt(0).toUpperCase();
                    this.parentNode.replaceChild(placeholder, this);
                }
            };
        }
    });
});