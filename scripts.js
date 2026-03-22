document.addEventListener('DOMContentLoaded', () => {
    // 1. Real Countdown Timer
    // Setting event date slightly in the future or hardcoding PRD date 12 October 2026
    const eventDate = new Date('2026-10-12T19:00:00+07:00').getTime();
    const daysEl = document.getElementById('timer-days');
    const hoursEl = document.getElementById('timer-hours');
    const minutesEl = document.getElementById('timer-minutes');

    function updateTimer() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            if (daysEl) daysEl.innerText = "00";
            if (hoursEl) hoursEl.innerText = "00";
            if (minutesEl) minutesEl.innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        if (daysEl) daysEl.innerText = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, '0');
    }

    setInterval(updateTimer, 1000);
    updateTimer();

    // 2 & 3. Seat map and modal interactions
    const zoneData = {
        vip: {
            name: "VIP Experience",
            description: "Front-row center seating for the most immersive audio and visual experience.",
            price: "Rp 850.000",
            benefits: [
                "Front-row Center Seating",
                "Exclusive Merchandise Kit",
                "Private VIP Lounge Access",
                "Signed Physical Program"
            ]
        },
        gold: {
            name: "Gold",
            description: "Middle-tier seating offering a perfect balance of acoustics and clear stage view.",
            price: "Rp 600.000",
            benefits: [
                "Middle-tier Seating",
                "Physical Program Book",
                "Dedicated Entrance"
            ]
        },
        regular: {
            name: "Regular",
            description: "Standard seating at the back of the hall with great overall ambiance.",
            price: "Rp 350.000",
            benefits: [
                "Standard Seating",
                "Digital Program"
            ]
        }
    };

    const modal = document.getElementById('seat-modal');
    const closeBtn = document.getElementById('modal-close');
    const buyBtn = document.getElementById('modal-buy-btn');

    // Modal Details elements
    const mName = document.getElementById('modal-zone-name');
    const mDesc = document.getElementById('modal-zone-desc');
    const mPrice = document.getElementById('modal-zone-price');
    const mBenefits = document.getElementById('modal-zone-benefits');

    const seatZones = document.querySelectorAll('.seat-zone');

    function openModal(zoneId) {
        const data = zoneData[zoneId];
        if (!data) return;

        mName.innerText = data.name;
        mDesc.innerText = data.description;
        mPrice.innerText = data.price;

        mBenefits.innerHTML = '';
        data.benefits.forEach(b => {
            const li = document.createElement('li');
            li.className = 'flex items-center gap-3 text-sm text-slate-200';
            li.innerHTML = `<span class="material-symbols-outlined text-blue-400 text-base">check_circle</span> ${b}`;
            mBenefits.appendChild(li);
        });

        // Setup Yesplis URL (placeholder)
        buyBtn.href = "https://yesplis.com/event/spirited-away-orchestra";

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    seatZones.forEach(zone => {
        zone.addEventListener('click', () => {
            openModal(zone.dataset.zone);
        });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Smooth scroll offset for fixed header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- 4. Intersection Observer for Scroll Reveals ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 5. Hero Parallax Effect ---
    const heroBg = document.getElementById('hero-bg');
    const heroContent = document.getElementById('hero-content');

    window.addEventListener('scroll', () => {
        if (!heroBg || !heroContent) return;
        const scrollPos = window.scrollY;

        // Background moves slower than user scroll (parallax)
        heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
        // Content faintly moves up and fades out
        heroContent.style.transform = `translateY(${scrollPos * 0.1}px)`;
        heroContent.style.opacity = Math.max(1 - scrollPos / 600, 0);
    });

    // --- 6. Floating Particle Effect (Canvas) ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height, particles;

        function initParticles() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = document.getElementById('hero').offsetHeight;
            particles = [];

            // Generate ~50 floating spirit particles
            const particleCount = Math.min(Math.floor(width / 20), 80);

            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 2 + 0.5,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 1) * 0.5 - 0.2, // Move mostly up
                    alpha: Math.random() * 0.5 + 0.1
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`; // Spirit Blue tint
                ctx.fill();

                // Move particle
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around edges
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
            });

            requestAnimationFrame(drawParticles);
        }

        initParticles();
        drawParticles();

        // Handle resize
        window.addEventListener('resize', () => {
            initParticles();
        });
    }
});
