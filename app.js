// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initScrollAnimations();
    initCounters();
    initCharts();
    initMeterBars();
    initPhases();
});

// ===== Particles Background =====
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (4 + Math.random() * 6) + 's';
        p.style.animationDelay = Math.random() * 6 + 's';
        p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
        container.appendChild(p);
    }
}

// ===== Navbar =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('open');
        });
    });
}

// ===== Scroll Animations (Intersection Observer) =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== Animated Counters =====
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    let started = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                started = true;
                counters.forEach(c => animateCounter(c));
            }
        });
    }, { threshold: 0.3 });

    const section = document.getElementById('resultados');
    if (section) observer.observe(section);
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== Charts (Chart.js Doughnut) =====
function initCharts() {
    const chartData = [
        { id: 'chart1', value: 40, color: '#2563eb' },
        { id: 'chart2', value: 60, color: '#06b6d4' },
        { id: 'chart3', value: 99, color: '#8b5cf6' },
        { id: 'chart4', value: 100, color: '#10b981' }
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                chartData.forEach(d => createDoughnut(d));
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const section = document.getElementById('resultados');
    if (section) observer.observe(section);
}

function createDoughnut({ id, value, color }) {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    new Chart(canvas, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [value, 100 - value],
                backgroundColor: [color, 'rgba(0,0,0,0.05)'],
                borderWidth: 0
            }]
        },
        options: {
            cutout: '78%',
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false }, tooltip: { enabled: false } },
            animation: { animateRotate: true, duration: 1800, easing: 'easeOutQuart' }
        }
    });
}

// ===== Tech Meter Bars =====
function initMeterBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.meter-fill').forEach(bar => {
                    bar.style.width = bar.dataset.value + '%';
                });
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.tech-card').forEach(card => observer.observe(card));
}

// ===== Phase Cards =====
function initPhases() {
    const cards = document.querySelectorAll('.phase-card');
    const progress = document.getElementById('phaseProgress');
    let activePhase = 0;

    cards.forEach((card, i) => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            activePhase = i;
            if (progress) {
                progress.style.width = ((i + 1) / cards.length * 100) + '%';
            }
        });
    });

    // Auto-animate when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let idx = 0;
                const interval = setInterval(() => {
                    if (idx >= cards.length) { clearInterval(interval); return; }
                    cards.forEach(c => c.classList.remove('active'));
                    cards[idx].classList.add('active');
                    if (progress) progress.style.width = ((idx + 1) / cards.length * 100) + '%';
                    idx++;
                }, 800);
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const section = document.getElementById('plan');
    if (section) observer.observe(section);
}
