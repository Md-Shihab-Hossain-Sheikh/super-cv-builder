// =================================================
// CVNova — Polish & Interaction Layer
// Modals · Counters · ATS Widget · Sticky CTA · Cookie Banner
// =================================================
(function () {
    'use strict';

    // -------- Animated Counters --------
    function bindCounters() {
        const nums = document.querySelectorAll('[data-counter]');
        if (!nums.length) return;
        const animate = (el) => {
            const target = parseFloat(el.dataset.counter);
            const suffix = el.dataset.suffix || '';
            const prefix = el.dataset.prefix || '';
            const dur = parseInt(el.dataset.duration || '1400', 10);
            const isFloat = target % 1 !== 0;
            const start = performance.now();
            const step = (now) => {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                const cur = target * eased;
                el.textContent = prefix + (isFloat ? cur.toFixed(1) : Math.floor(cur).toLocaleString()) + suffix;
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };
        if (!('IntersectionObserver' in window)) {
            nums.forEach(animate);
            return;
        }
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); }
            });
        }, { threshold: 0.4 });
        nums.forEach(n => obs.observe(n));
    }

    // -------- Template Preview Modal --------
    function bindTemplateModal() {
        const cards = document.querySelectorAll('[data-template-card]');
        if (!cards.length) return;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.id = 'templateModal';
        modal.innerHTML = `
            <div class="modal-panel">
                <button class="modal-close" data-close aria-label="Close">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
                <div class="modal-body" id="templateModalBody"></div>
            </div>
        `;
        document.body.appendChild(modal);

        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.btn')) return; // ignore CTA clicks
                const name = card.dataset.templateName || 'Template';
                const cat = card.dataset.templateCat || 'Modern';
                const desc = card.dataset.templateDesc || 'A beautifully designed CV template ready to edit.';
                const style = card.dataset.templateStyle || 'modern';
                document.getElementById('templateModalBody').innerHTML = `
                    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 32px; align-items: center;">
                        <div class="template-${style}" style="aspect-ratio: 3/4; border-radius: 18px; padding: 28px; box-shadow: 0 30px 60px rgba(15,23,42,0.18); border: 1px solid var(--border);">
                            <div style="font-weight: 800; font-size: 1.4rem; ${style === 'pro' || style === 'exec' ? 'color: white;' : ''}">Jane Doe</div>
                            <div style="font-size: 0.85rem; opacity: 0.7; ${style === 'pro' || style === 'exec' ? 'color: white;' : ''}">Senior Product Designer · ${cat}</div>
                            <div style="height: 8px; background: var(--grad-1); border-radius: 4px; margin-top: 18px; width: 70%;"></div>
                            <div style="height: 6px; background: var(--bg-muted); border-radius: 3px; margin-top: 8px; width: 90%;"></div>
                            <div style="height: 6px; background: var(--bg-muted); border-radius: 3px; margin-top: 6px; width: 78%;"></div>
                            <div style="height: 8px; background: var(--grad-1); border-radius: 4px; margin-top: 20px; width: 50%;"></div>
                            <div style="height: 6px; background: var(--bg-muted); border-radius: 3px; margin-top: 8px; width: 85%;"></div>
                            <div style="height: 6px; background: var(--bg-muted); border-radius: 3px; margin-top: 6px; width: 70%;"></div>
                            <div style="display:flex; gap:6px; flex-wrap: wrap; margin-top: 20px;">
                                <span style="background: var(--primary-100); color: var(--primary-700); padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 600;">Figma</span>
                                <span style="background: var(--violet-100); color: var(--violet-700); padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 600;">Design Systems</span>
                                <span style="background: var(--blue-100); color: var(--blue-700); padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 600;">UX Research</span>
                            </div>
                            <div style="height: 6px; background: var(--bg-muted); border-radius: 3px; margin-top: 22px; width: 95%;"></div>
                            <div style="height: 6px; background: var(--bg-muted); border-radius: 3px; margin-top: 6px; width: 80%;"></div>
                        </div>
                        <div>
                            <span class="eyebrow">${cat}</span>
                            <h2 style="font-size: 1.7rem; margin: 10px 0 8px;">${name}</h2>
                            <p style="color: var(--text-muted); margin-bottom: 18px;">${desc}</p>
                            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px;">
                                <span class="chip" style="background: var(--bg-muted); color: var(--text-muted); padding: 4px 12px; border-radius: 999px; font-size: 0.78rem;">A4 ready</span>
                                <span class="chip" style="background: var(--bg-muted); color: var(--text-muted); padding: 4px 12px; border-radius: 999px; font-size: 0.78rem;">Bangla + English</span>
                                <span class="chip" style="background: var(--bg-muted); color: var(--text-muted); padding: 4px 12px; border-radius: 999px; font-size: 0.78rem;">ATS-tested</span>
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <a href="/register.html" class="btn btn-primary btn-lg">Use this template</a>
                                <a href="/templates.html" class="btn btn-secondary btn-lg">Browse more</a>
                            </div>
                        </div>
                    </div>
                `;
                modal.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.dataset.close !== undefined || e.target.closest('[data-close]')) {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    // -------- Live ATS Mini Widget (homepage) --------
    function bindATSWidget() {
        const widget = document.getElementById('atsWidget');
        if (!widget) return;
        const scoreEl = widget.querySelector('[data-ats-score]');
        const barEl = widget.querySelector('[data-ats-bar]');
        const missingEl = widget.querySelector('[data-ats-missing]');
        const inputEl = widget.querySelector('[data-ats-input]');
        const btn = widget.querySelector('[data-ats-btn]');

        // Pre-defined keywords that map to score boost
        const keywords = ['leadership', 'analytics', 'design', 'product', 'agile', 'figma',
                         'communication', 'data', 'strategy', 'manage', 'research', 'team',
                         'javascript', 'react', 'python', 'sql', 'cloud', 'javascript', 'machine',
                         'learning', 'growth', 'stakeholder', 'roadmap', 'innovation'];

        function analyze() {
            const text = (inputEl.value || '').toLowerCase();
            if (!text.trim() || text.length < 20) {
                scoreEl.textContent = '0';
                barEl.style.width = '0%';
                missingEl.textContent = 'Paste a job description above to see your score.';
                return;
            }
            const present = keywords.filter(k => text.includes(k));
            const missing = keywords.filter(k => !text.includes(k)).slice(0, 5);
            const density = Math.min(present.length / 6, 1); // saturate at 6 keywords
            const length = Math.min(text.length / 800, 1);     // 800 chars saturate
            const base = 50;
            let score = Math.round(base + density * 35 + length * 15);
            score = Math.max(20, Math.min(99, score));
            scoreEl.textContent = score;
            barEl.style.width = score + '%';
            // Color shift
            scoreEl.style.color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
            barEl.style.background = score >= 80 ? 'linear-gradient(90deg, #10b981, #06b6d4)'
                                 : score >= 60 ? 'linear-gradient(90deg, #f59e0b, #f97316)'
                                 : 'linear-gradient(90deg, #ef4444, #ec4899)';

            if (missing.length === 0) {
                missingEl.innerHTML = '<span style="color:#10b981; font-weight:600;">✓ Excellent match.</span> Your CV covers all key topics found in our test set.';
            } else {
                missingEl.innerHTML = '<strong style="color:var(--text)">Likely missing keywords:</strong> ' +
                    missing.map(k => `<span style="background:var(--bg-muted); padding:2px 8px; border-radius:6px; font-size:0.78rem; font-weight:600; color:var(--text-soft); margin: 0 4px 4px 0; display:inline-block;">${k}</span>`).join('');
            }
        }
        btn.addEventListener('click', analyze);
        inputEl.addEventListener('input', debounce(analyze, 350));
        inputEl.addEventListener('keydown', (e) => { if (e.ctrlKey && e.key === 'Enter') analyze(); });
    }
    function debounce(fn, ms) {
        let t;
        return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
    }

    // -------- Back to top button --------
    function bindBackToTop() {
        const btn = document.createElement('button');
        btn.className = 'fab-back-to-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`;
        document.body.appendChild(btn);
        let visible = false;
        window.addEventListener('scroll', () => {
            const show = window.scrollY > 600;
            if (show !== visible) { visible = show; btn.classList.toggle('show', show); }
        });
        btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // -------- Cookie consent banner --------
    function bindCookies() {
        if (localStorage.getItem('cvnova-cookies')) return;
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div style="display: flex; gap: 16px; align-items: center;">
                <div style="font-size: 24px;">🍪</div>
                <div style="flex: 1;">
                    <strong style="font-weight: 700;">A tiny note about cookies.</strong>
                    <div style="font-size: 0.88rem; color: var(--text-muted); margin-top: 2px;">We use a few essential cookies to make CVNova work. We don't sell anything. Read our <a href="/privacy.html" style="color: var(--primary-700); font-weight: 600;">privacy policy</a>.</div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-ghost" data-action="decline" style="border: 1px solid var(--border); padding: 8px 14px; border-radius: 999px; font-size: 0.88rem;">Decline</button>
                    <button class="btn btn-primary" data-action="accept" style="padding: 8px 16px; font-size: 0.88rem;">Accept all</button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);
        setTimeout(() => banner.classList.add('show'), 1200);
        banner.addEventListener('click', e => {
            if (e.target.dataset.action) {
                localStorage.setItem('cvnova-cookies', e.target.dataset.action);
                banner.classList.remove('show');
                setTimeout(() => banner.remove(), 300);
            }
        });
    }

    // -------- Sticky CTA bar --------
    function bindStickyCTA() {
        if (document.body.classList.contains('no-sticky-cta')) return;
        const bar = document.createElement('div');
        bar.className = 'sticky-cta-bar';
        bar.innerHTML = `
            <div class="container" style="display:flex; gap: 16px; align-items:center; justify-content: space-between; flex-wrap: wrap;">
                <div>
                    <strong>Ready to build your first CV?</strong> <span style="color: var(--text-muted); font-size: 0.92rem;">Free forever. No credit card.</span>
                </div>
                <div style="display:flex; gap: 8px;">
                    <a href="/templates.html" class="btn btn-ghost" style="border: 1px solid var(--border); padding: 8px 14px; border-radius: 999px; font-size: 0.88rem;">See templates</a>
                    <a href="/register.html" class="btn btn-primary" style="padding: 8px 18px; font-size: 0.88rem;">Start free →</a>
                </div>
            </div>
        `;
        document.body.appendChild(bar);
        let visible = false;
        window.addEventListener('scroll', () => {
            const show = window.scrollY > 700 && window.scrollY < (document.body.scrollHeight - 1200);
            if (show !== visible) { visible = show; bar.classList.toggle('show', show); }
        });
    }

    // -------- People viewing badge --------
    function bindViewingBadge() {
        // only on landing pages
        if (!/^\/(index|templates|features|pricing)?(\.html)?$/.test(window.location.pathname)) return;
        const badge = document.createElement('div');
        badge.className = 'viewing-badge';
        const count = 47 + Math.floor(Math.random() * 40);
        badge.innerHTML = `
            <span class="dot-live"></span>
            <span><strong>${count}</strong> people are building their CVs right now</span>
        `;
        document.body.appendChild(badge);
        setTimeout(() => badge.classList.add('show'), 2200);
    }

    // -------- Parallax for hero --------
    function bindParallax() {
        const els = document.querySelectorAll('[data-parallax]');
        if (!els.length) return;
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            els.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.3;
                el.style.transform = `translate3d(0, ${y * speed * -1}px, 0)`;
            });
        }, { passive: true });
    }

    // -------- Footer year --------
    function ensureYear() {
        const y = document.getElementById('year');
        if (y && !y.textContent) y.textContent = new Date().getFullYear();
    }

    // -------- Always-on polish --------
    window.CVNovaPolish = {
        init() {
            bindCounters();
            bindTemplateModal();
            bindATSWidget();
            bindBackToTop();
            bindCookies();
            bindStickyCTA();
            bindViewingBadge();
            bindParallax();
            ensureYear();
        }
    };
})();
