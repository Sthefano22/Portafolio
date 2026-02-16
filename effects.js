// ==========================================================================
// EFECTOS VISUALES AVANZADOS - effects.js
// ==========================================================================

class VisualEffects {
    constructor() {
        this.effects = new Set();
        this.isActive = true;
        this.matrixColumns = [];
        this.binaryCells = [];
    }
    
    init() {
        this.createBackgroundEffects();
        this.createInteractiveEffects();
        this.createTextEffects();
        this.setupEventListeners();
        this.setupEasterEggs();
    }
    
    // ==========================================================================
    // EFECTOS DE FONDO
    // ==========================================================================
    
    createBackgroundEffects() {
        if (window.innerWidth <= 768) return; // No en móvil
        
        this.createMatrixRain();
        this.createBinaryGrid();
        this.createScanLines();
        this.createGlitchOverlay();
    }
    
    createMatrixRain() {
        const container = document.querySelector('.matrix-rain');
        if (!container) return;
        
        const chars = '01アイウエオカキクケコサシスセソ';
        const fontSize = 14;
        const columns = Math.floor(window.innerWidth / fontSize);
        
        for (let i = 0; i < columns; i++) {
            const column = this.createMatrixColumn(i, fontSize, chars);
            container.appendChild(column);
            this.matrixColumns.push(column);
            this.animateMatrixColumn(column);
        }
    }
    
    createMatrixColumn(index, fontSize, chars) {
        const column = document.createElement('div');
        column.className = 'matrix-column';
        column.style.cssText = `
            position: absolute;
            top: -100%;
            left: ${index * fontSize}px;
            width: ${fontSize}px;
            font-family: 'JetBrains Mono', monospace;
            font-size: ${fontSize}px;
            color: rgba(0, 255, 157, 0.8);
            text-shadow: 0 0 5px rgba(0, 255, 157, 0.5);
            white-space: nowrap;
            writing-mode: vertical-rl;
            opacity: 0.1;
        `;
        
        // Crear caracteres
        for (let j = 0; j < 30; j++) {
            const char = document.createElement('span');
            char.textContent = chars[Math.floor(Math.random() * chars.length)];
            char.style.opacity = Math.random();
            column.appendChild(char);
        }
        
        return column;
    }
    
    animateMatrixColumn(column) {
        const duration = 2000 + Math.random() * 3000;
        const delay = Math.random() * 5000;
        
        setTimeout(() => {
            column.style.transition = `top ${duration}ms linear`;
            column.style.top = '100%';
            
            setTimeout(() => {
                column.style.transition = 'none';
                column.style.top = '-100%';
                this.animateMatrixColumn(column);
            }, duration);
        }, delay);
    }
    
    createBinaryGrid() {
        const container = document.querySelector('.binary-grid');
        if (!container) return;
        
        const binary = '01';
        const cellSize = 20;
        const rows = Math.floor(window.innerHeight / cellSize);
        const cols = Math.floor(window.innerWidth / cellSize);
        
        for (let i = 0; i < rows * cols; i++) {
            const cell = this.createBinaryCell(i, cols, cellSize, binary);
            container.appendChild(cell);
            this.binaryCells.push(cell);
        }
    }
    
    createBinaryCell(index, cols, cellSize, binary) {
        const cell = document.createElement('div');
        cell.className = 'binary-cell';
        cell.textContent = binary[Math.floor(Math.random() * binary.length)];
        cell.style.cssText = `
            position: absolute;
            left: ${(index % cols) * cellSize}px;
            top: ${Math.floor(index / cols) * cellSize}px;
            width: ${cellSize}px;
            height: ${cellSize}px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 10px;
            color: rgba(0, 255, 157, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            user-select: none;
        `;
        
        // Efecto de parpadeo aleatorio
        this.setupCellBlink(cell);
        
        return cell;
    }
    
    setupCellBlink(cell) {
        const blinkDelay = Math.random() * 5000;
        setTimeout(() => {
            setInterval(() => {
                cell.style.opacity = Math.random() > 0.5 ? '1' : '0.2';
            }, 1000 + Math.random() * 2000);
        }, blinkDelay);
    }
    
    createScanLines() {
        const scanContainer = document.createElement('div');
        scanContainer.className = 'dynamic-scanlines';
        scanContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9999;
            background: linear-gradient(
                to bottom,
                transparent 0%,
                rgba(0, 255, 157, 0.03) 1%,
                transparent 2%
            );
            background-size: 100% 4px;
            animation: scanMove 10s linear infinite;
        `;
        
        document.body.appendChild(scanContainer);
    }
    
    createGlitchOverlay() {
        setInterval(() => {
            if (Math.random() > 0.7) {
                this.applyGlitchEffect();
            }
        }, 3000);
    }
    
    // ==========================================================================
    // EFECTOS INTERACTIVOS
    // ==========================================================================
    
    createInteractiveEffects() {
        this.createTechOrbEffects();
        this.createSkillBarEffects();
        this.createProjectCardEffects();
        this.createCertificateEffects();
    }
    
    createTechOrbEffects() {
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach(orb => {
            orb.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    orb.style.transform = 'scale(1.3)';
                    orb.style.filter = 'brightness(1.5)';
                    this.showTechTooltip(orb.dataset.tech, orb);
                }
            });
            
            orb.addEventListener('mouseleave', () => {
                if (window.innerWidth > 768) {
                    orb.style.transform = '';
                    orb.style.filter = '';
                    this.hideTechTooltip();
                }
            });
            
            orb.addEventListener('click', () => {
                this.showNotification(`Tecnología: ${orb.dataset.tech}`, 'info');
            });
        });
    }
    
    showTechTooltip(tech, element) {
        let tooltip = document.querySelector('.tech-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.className = 'tech-tooltip';
            document.body.appendChild(tooltip);
        }
        
        const rect = element.getBoundingClientRect();
        tooltip.textContent = tech;
        tooltip.style.cssText = `
            position: fixed;
            top: ${rect.top - 40}px;
            left: ${rect.left + rect.width / 2}px;
            transform: translateX(-50%);
            background: rgba(0, 255, 157, 0.95);
            color: #0a0a14;
            padding: 8px 16px;
            border-radius: 4px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9rem;
            font-weight: 700;
            z-index: 10000;
            white-space: nowrap;
            pointer-events: none;
            border: 2px solid #00ff9d;
            box-shadow: 0 0 20px rgba(0, 255, 157, 0.5);
        `;
        
        tooltip.style.display = 'block';
    }
    
    hideTechTooltip() {
        const tooltip = document.querySelector('.tech-tooltip');
        if (tooltip) {
            tooltip.style.display = 'none';
        }
    }
    
    createSkillBarEffects() {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    const barFill = item.querySelector('.bar-fill');
                    if (barFill) {
                        barFill.style.animation = 'skillBarPulse 0.5s ease';
                        setTimeout(() => {
                            barFill.style.animation = '';
                        }, 500);
                    }
                }
            });
        });
    }
    
    createProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    const image = card.querySelector('.project-image img');
                    if (image) {
                        image.style.transform = 'scale(1.05)';
                    }
                    
                    // Efecto de brillo en borde
                    card.style.boxShadow = '0 0 40px rgba(0, 255, 157, 0.4)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (window.innerWidth > 768) {
                    const image = card.querySelector('.project-image img');
                    if (image) {
                        image.style.transform = '';
                    }
                    card.style.boxShadow = '';
                }
            });
        });
    }
    
    createCertificateEffects() {
        const certificates = document.querySelectorAll('.certificate-card');
        certificates.forEach(cert => {
            cert.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    cert.style.transform = 'translateY(-5px) scale(1.02)';
                }
            });
            
            cert.addEventListener('mouseleave', () => {
                if (window.innerWidth > 768) {
                    cert.style.transform = '';
                }
            });
        });
    }
    
    // ==========================================================================
    // EFECTOS DE TEXTO
    // ==========================================================================
    
    createTextEffects() {
        this.createTypewriterEffect();
        this.createGlitchTextEffect();
        this.createCounterAnimations();
    }
    
    createTypewriterEffect() {
        const typingElements = document.querySelectorAll('.type-text');
        
        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    this.typeWriter(element, text);
                    observer.disconnect();
                }
            });
            
            observer.observe(element);
        });
    }
    
    typeWriter(element, text, speed = 50) {
        let i = 0;
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed + Math.random() * 50);
            }
        }
        
        type();
    }
    
    createGlitchTextEffect() {
        // Aplicar efecto glitch aleatorio a títulos
        setInterval(() => {
            if (Math.random() > 0.8) {
                this.applyGlitchEffect();
            }
        }, 5000);
    }
    
    applyGlitchEffect() {
        const glitchElements = document.querySelectorAll('.section-title, .hero-main-title');
        const element = glitchElements[Math.floor(Math.random() * glitchElements.length)];
        
        if (!element) return;
        
        const originalText = element.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
        
        // Crear clones para efecto glitch
        const glitch1 = document.createElement('div');
        const glitch2 = document.createElement('div');
        
        glitch1.textContent = this.glitchText(originalText, glitchChars);
        glitch2.textContent = this.glitchText(originalText, glitchChars);
        
        Object.assign(glitch1.style, {
            position: 'absolute',
            top: '0',
            left: '2px',
            color: '#ff00ff',
            opacity: '0.8',
            pointerEvents: 'none',
            zIndex: '1',
            mixBlendMode: 'screen'
        });
        
        Object.assign(glitch2.style, {
            position: 'absolute',
            top: '0',
            left: '-2px',
            color: '#00ffff',
            opacity: '0.8',
            pointerEvents: 'none',
            zIndex: '1',
            mixBlendMode: 'screen'
        });
        
        element.style.position = 'relative';
        element.appendChild(glitch1);
        element.appendChild(glitch2);
        
        // Remover después de un tiempo
        setTimeout(() => {
            glitch1.remove();
            glitch2.remove();
        }, 100);
    }
    
    glitchText(text, chars) {
        return text.split('').map(char => {
            if (Math.random() > 0.9) {
                return chars[Math.floor(Math.random() * chars.length)];
            }
            return char;
        }).join('');
    }
    
    createCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        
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
        const duration = 2000;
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
    
    // ==========================================================================
    // EVENT LISTENERS Y CONFIGURACIÓN
    // ==========================================================================
    
    setupEventListeners() {
        // Resize handling
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.cleanupEffects();
                if (this.isActive && window.innerWidth > 768) {
                    this.init();
                }
            }, 500);
        });
        
        // Performance optimization
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.isActive = false;
                this.pauseEffects();
            } else {
                this.isActive = true;
                this.resumeEffects();
            }
        });
    }
    
    setupEasterEggs() {
        // Easter egg: escribir "dev" activa efectos especiales
        let typed = '';
        const secret = 'dev';
        
        document.addEventListener('keydown', (e) => {
            typed += e.key.toLowerCase();
            
            if (typed.length > secret.length) {
                typed = typed.slice(-secret.length);
            }
            
            if (typed === secret) {
                this.activateDevMode();
                typed = '';
            }
        });
        
        // Easter egg: click en logo
        const logo = document.querySelector('.logo-pixel');
        if (logo) {
            let clickCount = 0;
            let lastClick = 0;
            
            logo.addEventListener('click', () => {
                const now = Date.now();
                
                if (now - lastClick < 500) {
                    clickCount++;
                    if (clickCount >= 3) {
                        this.activateColorShiftMode();
                        clickCount = 0;
                    }
                } else {
                    clickCount = 1;
                }
                
                lastClick = now;
            });
        }
    }
    
    // ==========================================================================
    // MODOS ESPECIALES
    // ==========================================================================
    
    activateDevMode() {
        console.log('🚀 Dev mode activated!');
        
        // Efectos especiales
        document.body.classList.add('dev-mode');
        
        // Crear partículas
        this.createParticles(50);
        
        // Cambiar colores temporalmente
        const root = document.documentElement;
        const originalPrimary = root.style.getPropertyValue('--primary');
        const originalAccent = root.style.getPropertyValue('--accent');
        
        root.style.setProperty('--primary', '#ff00ff');
        root.style.setProperty('--accent', '#00ffff');
        
        // Mostrar mensaje
        this.showEffectMessage('MODO DESARROLLADOR ACTIVADO');
        
        // Restaurar después de 8 segundos
        setTimeout(() => {
            document.body.classList.remove('dev-mode');
            root.style.setProperty('--primary', originalPrimary || '#00ff9d');
            root.style.setProperty('--accent', originalAccent || '#00a8ff');
            this.showEffectMessage('MODO NORMAL');
        }, 8000);
    }
    
    activateColorShiftMode() {
        console.log('🌈 Color shift mode activated!');
        
        document.body.classList.add('color-shift-mode');
        
        let hue = 0;
        const interval = setInterval(() => {
            hue = (hue + 2) % 360;
            document.documentElement.style.setProperty('--primary', `hsl(${hue}, 100%, 50%)`);
        }, 100);
        
        setTimeout(() => {
            clearInterval(interval);
            document.body.classList.remove('color-shift-mode');
            document.documentElement.style.setProperty('--primary', '#00ff9d');
        }, 5000);
    }
    
    // ==========================================================================
    // EFECTOS VISUALES AUXILIARES
    // ==========================================================================
    
    createParticles(count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = 2 + Math.random() * 4;
            const x = Math.random() * window.innerWidth;
            const color = `hsl(${Math.random() * 360}, 100%, 50%)`;
            
            particle.style.cssText = `
                position: fixed;
                top: ${x}px;
                left: ${Math.random() * window.innerWidth}px;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                animation: particleFloat ${1 + Math.random() * 2}s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => particle.remove(), 2000);
        }
    }
    
    showEffectMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = 'effect-message';
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-family: 'JetBrains Mono', monospace;
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--primary);
            text-shadow: 0 0 20px currentColor;
            z-index: 10000;
            pointer-events: none;
            animation: effectMessage 2s ease forwards;
            text-transform: uppercase;
            letter-spacing: 3px;
            text-align: center;
            padding: 20px 40px;
            background: rgba(0, 0, 0, 0.9);
            border: 3px solid var(--primary);
            border-radius: 8px;
        `;
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.style.animation = 'effectMessageOut 1s ease forwards';
            setTimeout(() => messageEl.remove(), 1000);
        }, 2000);
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `effect-notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 255, 157, 0.95);
            color: #0a0a14;
            padding: 15px 25px;
            border-radius: 6px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.9rem;
            font-weight: 600;
            z-index: 10000;
            animation: notificationIn 0.3s ease;
            border: 2px solid #00ff9d;
            box-shadow: 0 0 30px rgba(0, 255, 157, 0.5);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'notificationOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // ==========================================================================
    // MANEJO DE RENDIMIENTO
    // ==========================================================================
    
    pauseEffects() {
        // Pausar animaciones CSS
        document.querySelectorAll('*').forEach(el => {
            if (el.style.animationPlayState !== 'paused') {
                el.dataset.animationPlayState = el.style.animationPlayState;
                el.style.animationPlayState = 'paused';
            }
        });
        
        // Pausar efectos pesados
        this.matrixColumns.forEach(col => {
            col.style.animationPlayState = 'paused';
        });
    }
    
    resumeEffects() {
        // Reanudar animaciones CSS
        document.querySelectorAll('*').forEach(el => {
            if (el.dataset.animationPlayState) {
                el.style.animationPlayState = el.dataset.animationPlayState;
                delete el.dataset.animationPlayState;
            }
        });
        
        // Reanudar efectos pesados
        this.matrixColumns.forEach(col => {
            col.style.animationPlayState = 'running';
        });
    }
    
    cleanupEffects() {
        // Limpiar efectos pesados
        this.matrixColumns.forEach(col => {
            if (col.parentNode) {
                col.parentNode.removeChild(col);
            }
        });
        
        this.binaryCells.forEach(cell => {
            if (cell.parentNode) {
                cell.parentNode.removeChild(cell);
            }
        });
        
        this.matrixColumns = [];
        this.binaryCells = [];
        
        // Limpiar tooltips
        const tooltips = document.querySelectorAll('.tech-tooltip, .effect-message, .effect-notification');
        tooltips.forEach(tooltip => tooltip.remove());
    }
}

// ==========================================================================
// ANIMACIONES CSS DINÁMICAS
// ==========================================================================

const effectsCSS = `
    @keyframes scanMove {
        0% { background-position: 0 0; }
        100% { background-position: 0 8px; }
    }
    
    @keyframes particleFloat {
        to {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes effectMessage {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes effectMessageOut {
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
    }
    
    @keyframes notificationIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes notificationOut {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes skillBarPulse {
        0%, 100% { 
            box-shadow: 0 0 10px var(--primary);
        }
        50% { 
            box-shadow: 0 0 20px var(--primary);
        }
    }
    
    .dev-mode .skill-item:hover,
    .dev-mode .project-card:hover,
    .dev-mode .certificate-card:hover {
        animation: borderPulse 1s infinite alternate;
    }
    
    @keyframes borderPulse {
        from {
            border-color: var(--primary);
            box-shadow: 0 0 10px var(--primary);
        }
        to {
            border-color: var(--accent);
            box-shadow: 0 0 30px var(--accent);
        }
    }
    
    .color-shift-mode {
        animation: colorShift 10s infinite linear;
    }
    
    @keyframes colorShift {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    /* Optimizaciones para rendimiento */
    @media (prefers-reduced-motion: reduce) {
        .matrix-column,
        .binary-cell,
        .dynamic-scanlines,
        .particle {
            animation: none !important;
            display: none !important;
        }
    }
`;

// Agregar animaciones al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = effectsCSS;
document.head.appendChild(styleSheet);

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================

// Inicializar efectos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const visualEffects = new VisualEffects();
    visualEffects.init();
    
    // Hacer disponible globalmente
    window.visualEffects = visualEffects;
    
    // Optimizar para móvil
    if (window.innerWidth <= 768) {
        visualEffects.cleanupEffects();
    }
});

// ==========================================================================
// UTILIDADES PÚBLICAS
// ==========================================================================

// Exportar utilidades para uso global
window.Effects = {
    createGlitchText: (text) => {
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
        return text.split('').map(char => {
            return Math.random() > 0.9 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char;
        }).join('');
    },
    
    animateCounter: (element, target, duration = 2000) => {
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
    },
    
    createParticles: (count, options = {}) => {
        const defaultOptions = {
            color: 'var(--primary)',
            size: '2-4px',
            duration: '1-3s'
        };
        
        const opts = { ...defaultOptions, ...options };
        
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            const size = opts.size.includes('-') 
                ? 2 + Math.random() * 2 
                : parseInt(opts.size);
            
            particle.style.cssText = `
                position: fixed;
                top: ${Math.random() * window.innerHeight}px;
                left: ${Math.random() * window.innerWidth}px;
                width: ${size}px;
                height: ${size}px;
                background: ${opts.color};
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                animation: particleFloat ${1 + Math.random() * 2}s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 2000);
        }
    }
};