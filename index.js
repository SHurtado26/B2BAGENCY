document.addEventListener('DOMContentLoaded', () => {
    
    // --- MOBILE MENU TOGGLE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle hamburger icon between ☰ and ✕
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });
        
        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    // --- STICKY NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.reveal');
    const systemFlow = document.querySelector('.system-flow');
    const systemConnectorActive = document.querySelector('.system-connector-active');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the hero dashboard, trigger counters
                if (entry.target.classList.contains('hero-dashboard')) {
                    animateCounters();
                }
                
                // If it's the B2B Growth System, animate the connector line
                if (entry.target === systemFlow && systemConnectorActive) {
                    setTimeout(() => {
                        const isMobile = window.innerWidth <= 768;
                        if (isMobile) {
                            systemConnectorActive.style.height = '90%';
                            systemConnectorActive.style.width = '2px';
                        } else {
                            systemConnectorActive.style.width = '90%';
                            systemConnectorActive.style.height = '2px';
                        }
                    }, 300);
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
    if (systemFlow) revealObserver.observe(systemFlow);

    // --- ANIMATED COUNTERS ---
    let countersAnimated = false;
    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;
        
        const counters = [
            { id: 'count-conversion', target: 32, prefix: '+', suffix: '%', speed: 40 },
            { id: 'count-time', target: 28, prefix: '-', suffix: '%', speed: 45 },
            { id: 'count-response', target: 41, prefix: '+', suffix: '%', speed: 35 },
            { id: 'count-retention', target: 18, prefix: '+', suffix: '%', speed: 50 }
        ];

        counters.forEach(c => {
            const el = document.getElementById(c.id);
            if (!el) return;
            
            let current = 0;
            const step = Math.ceil(c.target / 20) || 1;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= c.target) {
                    current = c.target;
                    clearInterval(timer);
                }
                el.textContent = `${c.prefix}${current}${c.suffix}`;
            }, c.speed);
        });
    }


});
