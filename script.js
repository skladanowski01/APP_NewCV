document.addEventListener('DOMContentLoaded', () => {

    // 0. REJESTRACJA WTYCZKI GSAP (Ważne!)
    gsap.registerPlugin(ScrollTrigger);

    // 1. INICJALIZACJA LENIS SMOOTH SCROLL
    const lenis = new Lenis({
        duration: 1.2, 
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    // 2. INTEGRACJA Z GSAP SCROLLTRIGGER (JEDNA PĘTLA ANIMACJI)
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // 3. KOTWICE LENIS
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                lenis.scrollTo(targetId, {
                    offset: 0,
                    duration: 1.4,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            }
        });
    });

    // 4. ANIMACJE PARALLAX BG
    gsap.utils.toArray('.parallax-bg').forEach((bg) => {
        gsap.to(bg, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: bg.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });

    // 5. ANIMACJA FIGUR GEOMETRYCZNYCH (PARALLAX EFFECT)
    gsap.utils.toArray('.shape').forEach((shape, index) => {
        const speed = (index % 2 === 0) ? -40 : 40;
        
        gsap.to(shape, {
            y: speed * 3,
            rotation: index * 45,
            ease: 'none',
            scrollTrigger: {
                trigger: shape.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.5
            }
        });
    });

    // 6. ANIMACJE FADE IN
    gsap.utils.toArray('.animate-item').forEach((item) => {
        gsap.from(item, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // 7. MOBILE MENU
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const expanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            menuToggle.setAttribute('aria-expanded', !expanded);
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 8. COOKIE BANNER
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAccept = document.getElementById('cookie-accept');
    const cookieReject = document.getElementById('cookie-reject');

    if (localStorage.getItem('cookiesAccepted')) {
        if (cookieBanner) cookieBanner.style.display = 'none';
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            if (cookieBanner) cookieBanner.style.display = 'none';
        });
    }

    if (cookieReject) {
        cookieReject.addEventListener('click', () => {
            if (cookieBanner) cookieBanner.style.display = 'none';
        });
    }

    // 9. REFRESH SCROLLTRIGGER PO WROCENIU NA STRONE LUB ZMIANIE ROZMIARU
    ScrollTrigger.refresh();
});