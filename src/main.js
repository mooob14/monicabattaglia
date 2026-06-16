/**
 * MONICA BATTAGLIA PORTFOLIO — MAIN INTERACTION CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {
    initGridHelper();
    initContactPopup();
    initAboutPopup();
    initWorksPopup();
    initCustomCursor();
    initPhotoSwitch();
    initFloatingGallery();
    initSlideshows();
    initBrandRefresh();
    initMobileMenu();
});

/**
 * Initializes the Custom Cursor for desktop devices
 */
function initCustomCursor() {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // Posizionamento ultra-fluido con translate3d
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    // Event delegation per gestire tutti i testi del sito ed elementi interattivi
    document.addEventListener('mouseover', (e) => {

        // Attiva su elementi interattivi o qualsiasi tag contenente testo
        const isTextOrInteractive = e.target.closest('a, button, input, textarea, [role="button"], #grid-toggle, h1, h2, h3, h4, h5, h6, p, span, label, strong, em, small, li, img, video, iframe, .floating-item');
        
        if (isTextOrInteractive) {
            cursor.classList.add('hovered');
        } else {
            cursor.classList.remove('hovered');
        }
    });

    // Rimuove la classe quando il mouse esce dalla finestra
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}

/**
 * Initializes the Contact Pop-up
 */
function initContactPopup() {
    const contactBtn = document.getElementById('contact-btn');
    const closeContactBtn = document.getElementById('close-contact-btn');
    const contactPopup = document.getElementById('contact-popup');

    if (!contactBtn || !closeContactBtn || !contactPopup) return;

    contactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        contactPopup.classList.add('is-open');
        document.body.classList.add('contact-open');
    });

    closeContactBtn.addEventListener('click', () => {
        contactPopup.classList.remove('is-open');
        document.body.classList.remove('contact-open');
        checkRestoreGallery();
    });
}

/**
 * Initializes the About Pop-up
 */
function initAboutPopup() {
    const aboutBtn = document.getElementById('about-btn');
    const closeAboutBtn = document.getElementById('close-about-btn');
    const aboutPopup = document.getElementById('about-popup');

    if (!aboutBtn || !closeAboutBtn || !aboutPopup) return;

    aboutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        aboutPopup.classList.add('is-open');
        document.body.classList.add('about-open');
    });

    closeAboutBtn.addEventListener('click', () => {
        aboutPopup.classList.remove('is-open');
        document.body.classList.remove('about-open');
        checkRestoreGallery();
    });
}

/**
 * Initializes the Works Pop-up
 */
function initWorksPopup() {
    const worksBtn = document.getElementById('works-btn');
    const closeWorksBtn = document.getElementById('close-works-btn');
    const worksPopup = document.getElementById('works-popup');
    const worksLabelBtn = document.getElementById('works-label-btn');

    if (!worksBtn || !closeWorksBtn || !worksPopup) return;

    worksBtn.addEventListener('click', (e) => {
        e.preventDefault();
        worksPopup.scrollTop = 0; // Riporta sempre in cima al primo progetto
        worksPopup.classList.add('is-open');
        document.body.classList.add('works-open');

        // Resetta e riproduce i video di presentazione principali dall'inizio all'apertura del popup (es. Altereco, Mùtilo)
        const mainVideos = worksPopup.querySelectorAll('video[src*="work_07"]');
        mainVideos.forEach(video => {
            video.currentTime = 0;
            video.play().catch(err => console.log("Autoplay bloccato:", err));
        });
    });

    closeWorksBtn.addEventListener('click', () => {
        worksPopup.classList.remove('is-open');
        document.body.classList.remove('works-open');
        checkRestoreGallery();
    });

    if (worksLabelBtn) {
        worksLabelBtn.addEventListener('click', () => {
            worksPopup.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Restores the gallery items back onto the screen if they were ejected by the mobile menu.
 */
function checkRestoreGallery() {
    if (document.body.classList.contains('gallery-ejected')) {
        document.body.classList.remove('gallery-ejected');
        document.body.classList.add('menu-closing');
        
        const gallery = document.getElementById('floating-gallery');
        if (gallery) {
            const items = gallery.querySelectorAll('.floating-item');
            items.forEach(el => {
                const origX = el.dataset.origX;
                const origY = el.dataset.origY;
                if (origX !== undefined && origY !== undefined) {
                    el.style.transition = 'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)';
                    el.style.transform  = `translate3d(${origX}px, ${origY}px, 0) scale(1)`;
                }
            });
        }
        
        setTimeout(() => {
            document.body.classList.remove('menu-closing');
            if (gallery) {
                gallery.querySelectorAll('.floating-item').forEach(el => {
                    el.style.transition = '';
                });
            }
        }, 550);
    }
}

/**
 * Initializes the Figma Grid Overlay Helper
 * Allows design alignment checks using Shift+G or the floating button
 */
function initGridHelper() {
    const gridOverlay = document.getElementById('grid-overlay');
    const gridToggle = document.getElementById('grid-toggle');

    if (!gridOverlay || !gridToggle) return;

    // Toggle function
    const toggleGrid = () => {
        const isActive = gridOverlay.classList.toggle('active');
        gridToggle.classList.toggle('active', isActive);
        gridOverlay.setAttribute('aria-hidden', (!isActive).toString());
    };

    // Click handler
    gridToggle.addEventListener('click', toggleGrid);

    // Keyboard shortcut (Shift + G)
    window.addEventListener('keydown', (e) => {
        if (e.shiftKey && (e.key === 'G' || e.key === 'g')) {
            // Prevent default action if target is not input field
            const activeEl = document.activeElement;
            if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable)) {
                return;
            }
            e.preventDefault();
            toggleGrid();
        }
    });
}

/**
 * Gestisce l'interazione sul testo "LITERALLY!" per cambiare la foto del pop-up About
 */
function initPhotoSwitch() {
    const triggers = document.querySelectorAll('.photo-switch-trigger');
    const profileImg = document.querySelector('.about-photo img');
    
    if (triggers.length === 0 || !profileImg) return;
    
    const originalSrc = 'src/images/profile-placeholder.jpg';
    const switchSrc = 'src/images/profile-switch.jpg';
    
    // Pre-caricamento dell'immagine di switch per evitare ritardi o flash bianchi al primo hover
    const tempImg = new Image();
    tempImg.src = switchSrc;
    
    triggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', () => {
            profileImg.src = switchSrc;
        });
        
        trigger.addEventListener('mouseleave', () => {
            profileImg.src = originalSrc;
        });
    });
}

/**
 * Floating Gallery — Physics Engine
 *
 * Funzionamento:
 *  1. Distribuzione iniziale a griglia 5×4 con offset casuale in ogni cella
 *  2. Ogni immagine ha un angolo di deriva che cambia lentamente (drunk walk)
 *  3. Il cursore genera repulsione entro un raggio di 150px
 *  4. Al mouseenter l'immagine scala fino a 1.25× via lerp fluido (nessuna CSS transition)
 *  5. Il bouncing sui bordi è "morbido": l'angolo viene riflesso + piccolo rumore
 */
function initFloatingGallery() {
    const gallery = document.getElementById('floating-gallery');
    if (!gallery) return;

    /* ── Parametri fisici ───────────────────────────────────────── */
    const REPEL_RADIUS      = 150;   // px: distanza massima di repulsione mouse
    const REPEL_STRENGTH    = 4;     // px: impulso massimo per frame (mouse)
    const DAMPING           = 0.88;  // coefficiente di smorzamento repulsione
    const BORDER_MARGIN     = 20;    // px: distanza minima dai bordi
    const ANGLE_DRIFT       = 0.025; // rad: variazione max angolo per frame
    const SCALE_LERP        = 0.08;  // fattore lerp per la scalatura (smoothing)
    const GRID_COLS         = 5;     // colonne distribuzione iniziale
    const GRID_ROWS         = 4;     // righe distribuzione iniziale
    const CELL_PAD          = 30;    // px: padding interno per ogni cella — riduce sovrapposizioni iniziali
    const IMAGE_SEP_RADIUS  = 80;    // px: distanza minima tra centri delle immagini
    const IMAGE_SEP_STRENGTH = 0.5;  // forza di separazione inter-immagine (molto gentile)

    let mouseX = -9999;
    let mouseY = -9999;

    /* ── Utilità ────────────────────────────────────────────────── */
    const lerp = (a, b, t) => a + (b - a) * t;

    /* ── Inizializzazione items ─────────────────────────────────── */
    const galleryItems = Array.from(gallery.querySelectorAll('.floating-item'));

    // Fattore di scala responsivo: riduce le immagini su viewport piccoli
    // per evitare accavallamenti eccessivi su mobile/tablet.
    const ITEM_SCALE = window.innerWidth <= 768  ? 0.60
                     : window.innerWidth <= 1024 ? 0.80
                     : 1.0;

    // Calcola l'area massima tra tutti gli items per normalizzare il fattore di repulsione
    const maxArea = galleryItems.reduce((max, el) => Math.max(max, el.offsetWidth * el.offsetHeight), 0);

    const items = galleryItems.map((el, i) => {
        // Applica il fattore di scala responsivo alle dimensioni dell'elemento
        const w = Math.round(el.offsetWidth  * ITEM_SCALE);
        const h = Math.round(el.offsetHeight * ITEM_SCALE);
        el.style.width  = w + 'px';
        el.style.height = h + 'px';

        // Distribuzione a griglia 5×4: ogni item occupa una cella con offset casuale
        const col = i % GRID_COLS;
        const row = Math.floor(i / GRID_COLS);
        const cellW = window.innerWidth  / GRID_COLS;
        const cellH = window.innerHeight / GRID_ROWS;
        // CELL_PAD crea un buffer interno: le immagini non partono mai al bordo della cella
        const x = col * cellW + CELL_PAD + Math.random() * Math.max(0, cellW - w - CELL_PAD * 2);
        const y = row * cellH + CELL_PAD + Math.random() * Math.max(0, cellH - h - CELL_PAD * 2);

        // Posizionamento iniziale via transform
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1)`;

        // Fattore di repulsione proporzionale alla radice dell'area relativa:
        // le immagini piccole vengono respinte meno e rimangono più raggiungibili col mouse.
        // Clamp: minimo 0.35 per evitare che le immagini non si muovano affatto.
        const repelFactor = Math.max(0.35, Math.sqrt((w * h) / maxArea));

        const item = {
            el,
            x, y, w, h,
            targetX: x,  // posizione finale nel viewport
            targetY: y,
            angle: Math.random() * Math.PI * 2,          // angolo di partenza casuale
            speed: 0.08 + Math.random() * 0.15,          // px/frame: 0.08 – 0.23 (ridotto per meno accumulo)
            rx: 0, ry: 0,                                // componenti forza repulsione
            scale: 1,                                    // scala corrente
            isHovered: false,
            repelFactor,                                 // 0.35..1.0: immagini grandi si spostano di più
            introProgress: 0,                            // 0→1: controlla la fase di entrata
            introDelay: 1.6 + Math.random() * 0.6        // secondi: ritardo individuale di entrata
        };

        // Calcola posizione di partenza fuori dal viewport (dal bordo più vicino al centro dell'item)
        const cx = x + w * 0.5;
        const cy = y + h * 0.5;
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // Distanze dai 4 bordi
        const dLeft   = cx;
        const dRight  = vw - cx;
        const dTop    = cy;
        const dBottom = vh - cy;
        const minDist = Math.min(dLeft, dRight, dTop, dBottom);

        let startX = x, startY = y;
        const overshoot = 60; // px extra oltre il bordo
        if      (minDist === dLeft)   startX = -w - overshoot;
        else if (minDist === dRight)  startX = vw + overshoot;
        else if (minDist === dTop)    startY = -h - overshoot;
        else                          startY = vh + overshoot;

        item.x = startX;
        item.y = startY;
        el.style.opacity = '1'; /* Opacità piena fin da subito */
        el.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;

        el.style.cursor = 'pointer'; /* Segnala che l'item è cliccabile */
        el.addEventListener('mouseenter', () => { item.isHovered = true;  });
        el.addEventListener('mouseleave', () => { item.isHovered = false; });

        /* Click: apre il popup Works già posizionato sul progetto corrispondente */
        el.addEventListener('click', () => {
            const projectName = el.dataset.projectName; // es. "menem", "hostilia"
            const worksPopup  = document.getElementById('works-popup');
            if (!worksPopup) return;

            // Imposta la posizione di scroll PRIMA di aprire il popup:
            // il popup è ancora nascosto (translateY(-100%)), quindi l'utente
            // non vede nessun salto — il popup si aprirà già nel punto giusto.
            const target = document.getElementById(`project-${projectName}`);
            worksPopup.scrollTop = target ? Math.max(0, target.offsetTop - 60) : 0;

            // Apre il popup — scorre verso il basso già alla posizione corretta
            worksPopup.classList.add('is-open');
            document.body.classList.add('works-open');
        });

        return item;
    });

    /* ── Repulsione mouse ───────────────────────────────────────── */
    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Non applicare repulsione quando un popup è aperto o il menu mobile è in transizione
        if (document.body.classList.contains('contact-open') ||
            document.body.classList.contains('about-open') ||
            document.body.classList.contains('works-open') ||
            document.body.classList.contains('menu-open') ||
            document.body.classList.contains('menu-closing')) return;


        items.forEach(item => {
            if (item.isHovered) return;

            const cx = item.x + item.w * 0.5;
            const cy = item.y + item.h * 0.5;
            const dx = cx - mouseX;
            const dy = cy - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < REPEL_RADIUS && dist > 1) {
                const force = (REPEL_RADIUS - dist) / REPEL_RADIUS; // 0..1
                item.rx += (dx / dist) * force * REPEL_STRENGTH * item.repelFactor;
                item.ry += (dy / dist) * force * REPEL_STRENGTH * item.repelFactor;
            }
        });
    });

    /* ── Loop di animazione (rAF) ───────────────────────────────── */
    const startTime = performance.now();
    const INTRO_DURATION = 1.0;  // secondi per completare l'entrata dal bordo
    const INTRO_LERP = 0.07;     // fattore lerp per l'animazione di entrata
    const WARMUP_DURATION = 5.0; // secondi per raggiungere la velocità di drift piena dopo l'arrivo

    function tick() {
        requestAnimationFrame(tick);

        // Disabilita l'animazione se un popup è aperto per evitare cali di framerate (jank)
        // causati dall'applicazione del filtro blur in tempo reale su elementi in movimento
        // Anche 'menu-open' e 'menu-closing' fermano il loop
        if (document.body.classList.contains('contact-open') ||
            document.body.classList.contains('about-open') ||
            document.body.classList.contains('works-open') ||
            document.body.classList.contains('menu-open') ||
            document.body.classList.contains('menu-closing')) {
            return;
        }

        const nowSec = (performance.now() - startTime) / 1000;

        items.forEach(item => {
            /* ── Fase INTRO: entrata dai bordi ─────────────────────── */
            if (item.introProgress < 1) {
                if (nowSec < item.introDelay) return; // non ancora il momento

                const elapsed = nowSec - item.introDelay;
                const t = Math.min(elapsed / INTRO_DURATION, 1);
                item.introProgress = t;

                // Lerp verso la posizione target
                item.x = lerp(item.x, item.targetX, INTRO_LERP);
                item.y = lerp(item.y, item.targetY, INTRO_LERP);

                /* Scala */
                const tgtScale = item.isHovered ? 1.25 : 1;
                item.scale = lerp(item.scale, tgtScale, SCALE_LERP);
                item.el.style.transform =
                    `translate3d(${item.x}px, ${item.y}px, 0) scale(${item.scale})`;

                // Quando è praticamente arrivato, scatta la fase drift
                if (t >= 1) {
                    item.introProgress = 1;
                    item.x = item.targetX;
                    item.y = item.targetY;
                    item.arrivedAt = nowSec; // segna il momento di arrivo per il warm-up
                }
                return;
            }

            /* ── Fase DRIFT: comportamento normale post-intro ───────── */
            // driftScale: sale da 0 a 1 in WARMUP_DURATION secondi dopo l'arrivo,
            // così il movimento inizia lentissimo (quasi sul posto) e accelera gradualmente
            const warmupElapsed = nowSec - (item.arrivedAt || nowSec);
            const driftScale = Math.min(warmupElapsed / WARMUP_DURATION, 1);
            /* Scala: lerp verso 1.25 sull'hover, verso 1 quando libero */
            const targetScale = item.isHovered ? 1.25 : 1;
            item.scale = lerp(item.scale, targetScale, SCALE_LERP);

            if (!item.isHovered) {
                /* Deriva organica: aggiorna angolo con piccolo rumore */
                item.angle += (Math.random() - 0.5) * ANGLE_DRIFT;

                /* Applica movimento scalato dal warm-up (deriva + repulsione mouse) */
                item.x += Math.cos(item.angle) * item.speed * driftScale + item.rx * driftScale;
                item.y += Math.sin(item.angle) * item.speed * driftScale + item.ry * driftScale;

                item.rx *= DAMPING;
                item.ry *= DAMPING;

                /* Rimbalzo morbido sui bordi con leggero rumore sull'angolo */
                const maxX = window.innerWidth  - item.w - BORDER_MARGIN;
                const maxY = window.innerHeight - item.h - BORDER_MARGIN;

                if (item.x < BORDER_MARGIN) {
                    item.x = BORDER_MARGIN;
                    item.angle = Math.PI - item.angle + (Math.random() - 0.5) * 0.4;
                } else if (item.x > maxX) {
                    item.x = maxX;
                    item.angle = Math.PI - item.angle + (Math.random() - 0.5) * 0.4;
                }

                if (item.y < BORDER_MARGIN) {
                    item.y = BORDER_MARGIN;
                    item.angle = -item.angle + (Math.random() - 0.5) * 0.4;
                } else if (item.y > maxY) {
                    item.y = maxY;
                    item.angle = -item.angle + (Math.random() - 0.5) * 0.4;
                }
            }

            /* Applica transform: translate3d (no reflow) + scale */
            item.el.style.transform =
                `translate3d(${item.x}px, ${item.y}px, 0) scale(${item.scale})`;
        });

        /* ── Separazione inter-immagine (soft collision) ────────────────
           O(n²) su 20 elementi = 190 coppie/frame: trascurabile per la GPU.
           Impedisce che le immagini si sovrappongano durante la deriva. */
        for (let i = 0; i < items.length - 1; i++) {
            for (let j = i + 1; j < items.length; j++) {
                const a = items[i];
                const b = items[j];
                if (a.isHovered || b.isHovered) continue;

                const dx = (a.x + a.w * 0.5) - (b.x + b.w * 0.5);
                const dy = (a.y + a.h * 0.5) - (b.y + b.h * 0.5);
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < IMAGE_SEP_RADIUS && dist > 1) {
                    const force = (IMAGE_SEP_RADIUS - dist) / IMAGE_SEP_RADIUS * IMAGE_SEP_STRENGTH;
                    const fx = (dx / dist) * force;
                    const fy = (dy / dist) * force;
                    a.rx += fx;
                    a.ry += fy;
                    b.rx -= fx;
                    b.ry -= fy;
                }
            }
        }
    }

    tick();
}

/**
 * Inizializza gli slideshow automatici con dissolvenza incrociata per i box abilitati
 */
function initSlideshows() {
    const slideshows = document.querySelectorAll('.slideshow-box');
    
    slideshows.forEach(box => {
        setInterval(() => {
            // Seleziona solo le immagini caricate correttamente (escludendo display: none da onerror)
            const slides = Array.from(box.querySelectorAll('img')).filter(img => img.style.display !== 'none');
            if (slides.length <= 1) return; // Se c'è solo un'immagine valida, non fa lo slideshow
            
            // Trova l'indice dell'immagine con classe 'active'
            let activeIndex = slides.findIndex(img => img.classList.contains('active'));
            if (activeIndex === -1) activeIndex = 0;
            
            // Dissolvenza incrociata: toglie 'active' alla vecchia e la mette alla nuova
            slides[activeIndex].classList.remove('active');
            
            const nextIndex = (activeIndex + 1) % slides.length;
            slides[nextIndex].classList.add('active');
        }, 3000); // Cambio slide ogni 3 secondi
    });
}

/**
 * Gestisce il refresh della home page al click su "MONICA BATTAGLIA"
 */
function initBrandRefresh() {
    const brandLink = document.querySelector('.header-brand');
    if (brandLink) {
        brandLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Esegue un reload pulito reindirizzando alla home page
            window.location.href = 'index.html';
        });
    }
}

/**
 * Mobile Menu — burger toggle, gallery exit, nav links
 *
 * When the burger is open:
 *  - burger icon morphs to × (via CSS class on the button)
 *  - body gains class 'menu-open'
 *  - CSS transitions on .floating-item push every image out of the viewport
 *    toward the nearest edge (using the same exit-side logic as the intro)
 *  - mobile-nav slides in from the right
 *  - hero headline stays visible (no transform applied to .main-content)
 *
 * Clicking a nav link closes the menu and opens the matching popup.
 */
function initMobileMenu() {
    // Only run on mobile
    if (window.innerWidth > 768) return;

    const menuBtn    = document.getElementById('menu-btn');
    const mobileNav  = document.getElementById('mobile-nav');
    const gallery    = document.getElementById('floating-gallery');

    if (!menuBtn || !mobileNav) return;

    /* ── State ─────────────────────────────────────────────────────── */
    let isOpen = false;

    /* ── Helpers ───────────────────────────────────────────────────── */
    function openMenu() {
        isOpen = true;
        menuBtn.classList.add('is-open');
        menuBtn.setAttribute('aria-expanded', 'true');
        mobileNav.classList.add('is-open');
        mobileNav.setAttribute('aria-hidden', 'false');
        document.body.classList.add('menu-open');
        document.body.classList.add('gallery-ejected');

        // Eject all gallery items off-screen with a fast CSS transition.
        // Each item exits toward its nearest viewport edge (same direction
        // it entered from, but reversed), so the animation feels coherent.
        if (gallery) {
            const items = gallery.querySelectorAll('.floating-item');
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            items.forEach(el => {
                // Read current translate from the JS-managed transform
                const style  = el.style.transform;
                const match  = style.match(/translate3d\(([^,]+)px,\s*([^,]+)px/);
                const origX = match ? parseFloat(match[1]) : 0;
                const origY = match ? parseFloat(match[2]) : 0;
                
                // Store original coordinates
                el.dataset.origX = origX;
                el.dataset.origY = origY;

                const cx = origX + el.offsetWidth  * 0.5;
                const cy = origY + el.offsetHeight * 0.5;

                // Distance to each edge from the item centre
                const dLeft   = cx;
                const dRight  = vw - cx;
                const dTop    = cy;
                const dBottom = vh - cy;
                const minD    = Math.min(dLeft, dRight, dTop, dBottom);

                const overshoot = 80;
                let tx = 0, ty = 0;
                if      (minD === dLeft)   tx = -(cx + el.offsetWidth  + overshoot);
                else if (minD === dRight)  tx =   vw - cx + overshoot;
                else if (minD === dTop)    ty = -(cy + el.offsetHeight + overshoot);
                else                       ty =   vh - cy + overshoot;

                el.style.transition = 'transform 0.55s cubic-bezier(0.4, 0, 0.6, 1)';
                el.style.transform  = `translate3d(${origX + tx}px, ${origY + ty}px, 0) scale(1)`;
            });
        }
    }

    function closeMenu(animateGallery = true) {
        isOpen = false;
        menuBtn.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        mobileNav.setAttribute('aria-hidden', 'true');
        
        if (animateGallery) {
            // Use menu-closing state during transition
            document.body.classList.add('menu-closing');
            document.body.classList.remove('gallery-ejected');
            document.body.classList.remove('menu-open');

            // Animate all gallery items back from their off-screen positions
            if (gallery) {
                const items = gallery.querySelectorAll('.floating-item');
                items.forEach(el => {
                    const origX = el.dataset.origX;
                    const origY = el.dataset.origY;
                    if (origX !== undefined && origY !== undefined) {
                        el.style.transition = 'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)';
                        el.style.transform  = `translate3d(${origX}px, ${origY}px, 0) scale(1)`;
                    }
                });
            }

            // After the transition ends, remove classes and clean up transitions
            setTimeout(() => {
                if (!isOpen) {
                    document.body.classList.remove('menu-closing');
                    if (gallery) {
                        gallery.querySelectorAll('.floating-item').forEach(el => {
                            el.style.transition = '';
                        });
                    }
                }
            }, 550);
        } else {
            document.body.classList.remove('menu-open');
        }
    }

    /* ── Burger click ──────────────────────────────────────────────── */
    menuBtn.addEventListener('click', () => {
        if (isOpen) closeMenu(); else openMenu();
    });

    /* ── Mobile nav links ─────────────────────────────────────────── */
    const mobileWorksBtn   = document.getElementById('mobile-works-btn');
    const mobileAboutBtn   = document.getElementById('mobile-about-btn');
    const mobileContactBtn = document.getElementById('mobile-contact-btn');

    if (mobileWorksBtn) {
        mobileWorksBtn.addEventListener('click', () => {
            closeMenu(false);
            const worksPopup = document.getElementById('works-popup');
            if (worksPopup) {
                worksPopup.scrollTop = 0;
                worksPopup.classList.add('is-open');
                document.body.classList.add('works-open');
            }
        });
    }

    if (mobileAboutBtn) {
        mobileAboutBtn.addEventListener('click', () => {
            closeMenu(false);
            const aboutPopup = document.getElementById('about-popup');
            if (aboutPopup) {
                aboutPopup.classList.add('is-open');
                document.body.classList.add('about-open');
            }
        });
    }

    if (mobileContactBtn) {
        mobileContactBtn.addEventListener('click', () => {
            closeMenu(false);
            const contactPopup = document.getElementById('contact-popup');
            if (contactPopup) {
                contactPopup.classList.add('is-open');
                document.body.classList.add('contact-open');
            }
        });
    }

    /* ── Close menu when a full-screen popup closes ───────────────── */
    // (So the gallery doesn't re-appear behind an open popup)
    document.addEventListener('click', (e) => {
        const id = e.target.id;
        if (id === 'close-works-btn' || id === 'close-about-btn' || id === 'close-contact-btn') {
            // Already handled by the popup inits; nothing extra needed here.
        }
    });
}
