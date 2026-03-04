/* =============================================
   MILI TECH — script.js
   IT Solutions for Business
   All Interactions & Animations
============================================= */

// ─── STATE ───
let countersStarted = false;

// ─── MODAL DATA ───
const modals = {
    1: {
        tag: 'Интернет-магазин',
        title: 'E-Commerce платформа',
        desc: 'Разработали с нуля многофункциональный интернет-магазин с персональными рекомендациями, корзиной, личным кабинетом и интеграцией с платёжными системами Kaspi, Halyk и Visa/Mastercard.',
        specs: [
            { label: 'Клиент', val: 'Ритейл-компания' },
            { label: 'Срок разработки', val: '3 месяца' },
            { label: 'Стек', val: 'React, Node.js, PostgreSQL' },
            { label: 'Рост конверсии', val: '+240%' },
            { label: 'Посетителей/мес', val: '50 000+' },
            { label: 'Тип', val: 'E-Commerce' },
        ]
    },
    2: {
        tag: 'Мобильное приложение',
        title: 'Маркетплейс услуг',
        desc: 'Мобильное приложение для поиска и заказа услуг (ремонт, красота, доставка) с геолокацией, чатом в реальном времени, системой оценок и пуш-уведомлениями. Доступно на iOS и Android.',
        specs: [
            { label: 'Клиент', val: 'Стартап' },
            { label: 'Срок разработки', val: '5 месяцев' },
            { label: 'Стек', val: 'Flutter, Firebase, Node.js' },
            { label: 'Пользователей', val: '10 000+' },
            { label: 'Рейтинг AppStore', val: '4.8 ★' },
            { label: 'Тип', val: 'Маркетплейс' },
        ]
    },
    3: {
        tag: 'CRM-система',
        title: 'Система управления клиентами',
        desc: 'Разработали кастомную CRM-платформу для сети салонов красоты. Включает воронку продаж, автоматические SMS/Email уведомления, аналитику по клиентам и онлайн-запись.',
        specs: [
            { label: 'Клиент', val: 'Сеть салонов красоты' },
            { label: 'Срок разработки', val: '4 месяца' },
            { label: 'Стек', val: 'Vue.js, Python, PostgreSQL' },
            { label: 'Сокращение времени', val: '-35%' },
            { label: 'Рост продаж', val: '+60%' },
            { label: 'Тип', val: 'CRM / SaaS' },
        ]
    },
    4: {
        tag: 'BI-аналитика',
        title: 'Аналитический дашборд',
        desc: 'Бизнес-дашборд с визуализацией данных в реальном времени для производственной компании. Более 50 ключевых метрик, интерактивные графики и автоматический экспорт отчётов.',
        specs: [
            { label: 'Клиент', val: 'Производственная компания' },
            { label: 'Срок разработки', val: '2 месяца' },
            { label: 'Стек', val: 'React, D3.js, Python, Redis' },
            { label: 'Метрик отслеживается', val: '50+' },
            { label: 'Обновление данных', val: 'Real-time' },
            { label: 'Тип', val: 'BI / Dashboard' },
        ]
    }
};

// ─── PRELOADER ───
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.add('hidden');
        document.querySelectorAll('#hero .reveal-up').forEach(el => el.classList.add('visible'));
        if (!countersStarted) { startCounters(); countersStarted = true; }
        showToast('👋 Добро пожаловать в Mili Tech!', 'purple');
    }, 2200);
});

// ─── CURSOR ───
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mX = 0, mY = 0, fX = 0, fY = 0;

if (cursor && follower) {
    document.addEventListener('mousemove', e => {
        mX = e.clientX; mY = e.clientY;
        cursor.style.left = mX + 'px';
        cursor.style.top = mY + 'px';
    });

    (function animF() {
        fX += (mX - fX) * 0.12;
        fY += (mY - fY) * 0.12;
        follower.style.left = fX + 'px';
        follower.style.top = fY + 'px';
        requestAnimationFrame(animF);
    })();

    document.querySelectorAll('a, button, .case-card, .service-card, .tech-item').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

// ─── SCROLL PROGRESS ───
const progressBar = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    const st = window.scrollY;
    const dh = document.body.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (dh > 0 ? (st / dh) * 100 : 0) + '%';
    if (backToTop) backToTop.classList.toggle('visible', st > 400);
}, { passive: true });

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ─── NAVBAR ───
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
    // Active nav highlighting
    const sections = ['hero', 'services', 'cases', 'about', 'contact'];
    sections.forEach(id => {
        const sec = document.getElementById(id);
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) link.classList.toggle('active', rect.top <= 100 && rect.bottom > 100);
    });
}, { passive: true });

// ─── MOBILE MENU ───
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mob-link').forEach(l => {
        l.addEventListener('click', () => {
            burger.classList.remove('open');
            mobileMenu.classList.remove('open');
        });
    });

    document.addEventListener('click', e => {
        if (!burger.contains(e.target) && !mobileMenu.contains(e.target)) {
            burger.classList.remove('open');
            mobileMenu.classList.remove('open');
        }
    });
}

// ─── SCROLL REVEAL ───
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-up:not(#hero .reveal-up)').forEach(el => revealObs.observe(el));

// ─── COUNTERS ───
function animateCounter(el, target, dur = 1800) {
    let v = 0;
    const inc = target / (dur / 16);
    const t = setInterval(() => {
        v += inc;
        if (v >= target) { el.textContent = target; clearInterval(t); }
        else { el.textContent = Math.floor(v); }
    }, 16);
}

function startCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        animateCounter(el, parseInt(el.getAttribute('data-target'), 10));
    });
}

new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
        startCounters();
        countersStarted = true;
    }
}, { threshold: 0.3 }).observe(document.querySelector('.hero-stats') || document.body);

// ─── PARALLAX ───
window.addEventListener('scroll', () => {
    const s = window.scrollY;
    const bg = document.querySelector('.hero-bg');
    if (bg) bg.style.transform = `translateY(${s * 0.2}px)`;
}, { passive: true });

// ─── MODAL ───
function openModal(id) {
    const data = modals[id];
    if (!data) return;

    const specsHTML = data.specs.map(s => `
        <div class="modal-spec">
            <div class="label">${s.label}</div>
            <div class="val">${s.val}</div>
        </div>
    `).join('');

    document.getElementById('modal-content').innerHTML = `
        <span class="section-tag" style="margin-bottom:1rem;">${data.tag}</span>
        <h2>${data.title}</h2>
        <p style="margin-top:1rem;color:var(--text-muted);line-height:1.75;">${data.desc}</p>
        <div class="modal-specs">${specsHTML}</div>
        <div style="margin-top:1.75rem;">
            <a href="#contact" class="btn btn-purple btn-lg" onclick="closeModal()" style="width:100%;justify-content:center;border-radius:var(--radius);">
                Обсудить подобный проект
            </a>
        </div>
    `;

    document.getElementById('modal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal(event) {
    if (event && event.target !== document.getElementById('modal')) return;
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.getElementById('modal').classList.remove('open');
        document.body.style.overflow = '';
    }
});

// ─── FORM ───
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;

        const nameEl = document.getElementById('name');
        const nameErr = document.getElementById('name-err');
        if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
            nameEl.classList.add('error');
            nameErr.classList.add('show');
            valid = false;
        } else {
            nameEl.classList.remove('error');
            nameErr.classList.remove('show');
        }

        const phoneEl = document.getElementById('phone');
        const phoneErr = document.getElementById('phone-err');
        if (phoneEl.value.replace(/\D/g, '').length < 10) {
            phoneEl.classList.add('error');
            phoneErr.classList.add('show');
            valid = false;
        } else {
            phoneEl.classList.remove('error');
            phoneErr.classList.remove('show');
        }

        if (!valid) return;

        const btn = document.getElementById('submit-btn');
        const btnText = btn.querySelector('.btn-text');
        btn.disabled = true;
        btnText.textContent = 'Отправка...';

        setTimeout(() => {
            btn.style.display = 'none';
            document.getElementById('form-success').classList.add('show');
            showToast('✅ Заявка отправлена! Скоро свяжемся с вами.');
            form.reset();
            setTimeout(() => {
                btn.style.display = '';
                btn.disabled = false;
                btnText.textContent = 'Отправить заявку';
                document.getElementById('form-success').classList.remove('show');
            }, 5000);
        }, 1200);
    });

    // Name validation
    const nameEl = document.getElementById('name');
    if (nameEl) {
        nameEl.addEventListener('input', function () {
            if (this.value.trim().length >= 2) {
                this.classList.remove('error');
                document.getElementById('name-err').classList.remove('show');
            }
        });
    }

    // Phone formatting
    const phoneEl = document.getElementById('phone');
    if (phoneEl) {
        phoneEl.addEventListener('input', function () {
            let v = this.value.replace(/\D/g, '');
            if (v.startsWith('7') || v.startsWith('8')) v = v.slice(1);
            if (v.length > 10) v = v.slice(0, 10);
            let fmt = '';
            if (v.length > 0) fmt = '+7 (' + v.slice(0, 3);
            if (v.length > 3) fmt += ') ' + v.slice(3, 6);
            if (v.length > 6) fmt += '-' + v.slice(6, 8);
            if (v.length > 8) fmt += '-' + v.slice(8, 10);
            this.value = fmt;
            if (v.length >= 10) {
                this.classList.remove('error');
                document.getElementById('phone-err').classList.remove('show');
            }
        });
    }
}

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ─── TOAST ───
function showToast(msg, type = '') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' ' + type : '');
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// ─── SERVICE CARDS HOVER GLOW ───
document.querySelectorAll('.service-card, .case-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        this.style.setProperty('--mouse-x', x + '%');
        this.style.setProperty('--mouse-y', y + '%');
    });
});

// ─── REVEAL FALLBACK ───
setTimeout(() => {
    document.querySelectorAll('.reveal-up:not(.visible)').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
            el.classList.add('visible');
        }
    });
}, 2600);

// ═══════════════════════════════════════════════
// TECH FEATURE 1: PARTICLE NETWORK (CANVAS)
// ═══════════════════════════════════════════════
(function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    const PARTICLE_COUNT = window.innerWidth < 768 ? 30 : 55;
    const LINE_DIST = 130;
    const PURPLE = '139,92,246';
    const PINK = '236,72,153';

    function resize() {
        const hero = document.getElementById('hero');
        W = canvas.width = hero ? hero.offsetWidth : window.innerWidth;
        H = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
    }

    function Particle() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.r = Math.random() * 1.5 + 0.5;
        this.col = Math.random() > 0.5 ? PURPLE : PINK;
    }

    Particle.prototype.update = function () {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > W) this.vx *= -1;
        if (this.y < 0 || this.y > H) this.vy *= -1;
    };

    function init() {
        resize();
        particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < LINE_DIST) {
                    const alpha = (1 - dist / LINE_DIST) * 0.35;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${particles[i].col},${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // Draw nodes
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.col},0.7)`;
            ctx.fill();
            p.update();
        });

        requestAnimationFrame(draw);
    }

    init();
    draw();
    window.addEventListener('resize', () => { init(); }, { passive: true });
})();

// ═══════════════════════════════════════════════
// TECH FEATURE 2: TYPEWRITER WORD CYCLER
// ═══════════════════════════════════════════════
(function initTypewriter() {
    const el = document.getElementById('typewriter-word');
    if (!el) return;

    const words = ['сайты', 'приложения', 'CRM-системы', 'дашборды', 'API', 'продукты'];
    let wordIdx = 0, charIdx = 0, deleting = false;
    const SPEED_TYPE = 85, SPEED_DEL = 45, PAUSE = 1800;

    function tick() {
        const word = words[wordIdx];
        if (!deleting) {
            el.textContent = word.slice(0, ++charIdx);
            if (charIdx === word.length) {
                deleting = true;
                setTimeout(tick, PAUSE);
                return;
            }
        } else {
            el.textContent = word.slice(0, --charIdx);
            if (charIdx === 0) {
                deleting = false;
                wordIdx = (wordIdx + 1) % words.length;
            }
        }
        setTimeout(tick, deleting ? SPEED_DEL : SPEED_TYPE);
    }

    // Start after preloader
    setTimeout(tick, 2600);
})();

// ═══════════════════════════════════════════════
// TECH FEATURE 3: MAGNETIC CTA BUTTONS
// ═══════════════════════════════════════════════
(function initMagneticButtons() {
    // Only desktop (hover capable devices)
    if (window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('.btn-purple, .btn-white').forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) * 0.28;
            const dy = (e.clientY - cy) * 0.28;
            this.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });
})();
