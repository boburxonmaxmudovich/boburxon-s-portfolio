(() => {
    'use strict';
    const projects = [{
            owner: 'boburxonmaxmudovich',
            repo: 'imtxon-6-oy-ZON.uz',
            title: 'IMTXON — ZON.uz',
            tech: 'React • Vite',
            live: 'https://vercel.com/boburxonmaxamaxamatovs-projects/imtxon-6-oy-ar6e'
        },
        { owner: 'boburxonmaxmudovich', repo: 'asaxiy', title: 'Asaxiy', tech: 'React', live: '#' },
        { owner: 'boburxonmaxmudovich', repo: 'Metaskan', title: 'Metaskan', tech: 'React', live: '#' },
        { owner: 'boburxonmaxmudovich', repo: 'Rum-Tibet-', title: 'Rum-Tibet', tech: 'React', live: '#' },
        { owner: 'boburxonmaxmudovich', repo: 'web-start', title: 'Web-start', tech: 'HTML • CSS', live: '#' },
        { owner: 'boburxonmaxmudovich', repo: 'IronSoft.Dev-taillwind', title: 'IronSoft.Dev (Tailwind)', tech: 'Tailwind CSS', live: '#' },
        { owner: 'boburxonmaxmudovich', repo: 'to-do-list-react1', title: 'To-Do List', tech: 'React • Vercel', live: 'https://to-do-list-react1-green.vercel.app/' }
    ];

    const candidatePaths = [
        'screenshot.png', 'screenshot.jpg', 'preview.png', 'preview.jpg',
        'public/preview.png', 'public/preview.jpg', 'public/screenshot.png', 'public/screenshot.jpg',
        'assets/preview.png', 'assets/screenshot.png', 'images/preview.png', 'images/screenshot.png',
        'og.png', 'social.png', 'hero.png'
    ];

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => Array.from(document.querySelectorAll(sel));

    const setYear = () => {
        const y = $('#year');
        if (y) y.textContent = new Date().getFullYear();
    };

    function imgExists(url, timeout = 1400) {
        return new Promise((resolve) => {
            const img = new Image();
            let called = false;
            const t = setTimeout(() => {
                if (!called) {
                    called = true;
                    resolve(false);
                }
            }, timeout);
            img.onload = () => {
                if (!called) {
                    called = true;
                    clearTimeout(t);
                    resolve(true);
                }
            };
            img.onerror = () => {
                if (!called) {
                    called = true;
                    clearTimeout(t);
                    resolve(false);
                }
            };
            img.src = url;
        });
    }

    async function findFirstImage(owner, repo) {
        if (!owner || !repo) return null;
        for (let p of candidatePaths) {
            const url = `https://raw.githubusercontent.com/${owner}/${repo}/main/${p}`;
            try {
                const ok = await imgExists(url, 1200);
                if (ok) return url;
            } catch (e) {
                // ignore
            }
        }
        return `https://github.com/${owner}.png`;
    }

    function buildCard({ title, desc, tech, gh, live, img }) {
        const safeDesc = (desc || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `
      <article class="project-card" aria-label="${title}">
        <div class="thumb"><img src="${img}" alt="${title} preview" loading="lazy"></div>
        <div class="meta">
          <h4>${title}</h4>
          <p class="desc">${safeDesc}</p>
          <p class="tech">${tech}</p>
          <div class="links">
            <a class="btn" href="${gh}" target="_blank" rel="noopener">GitHub</a>
            <a class="btn ghost" href="${live || '#'}" target="_blank" rel="noopener">Live</a>
          </div>
        </div>
      </article>`;
    }

    async function renderProjects() {
        const reactContainer = $('#projects-react');
        const staticContainer = $('#projects-static');
        if (!reactContainer || !staticContainer) return;

        for (let p of projects) {
            const imgUrl = await findFirstImage(p.owner, p.repo).catch(() => null);
            const img = imgUrl || `https://via.placeholder.com/800x500.png?text=${encodeURIComponent(p.title)}`;
            const html = buildCard({
                title: p.title,
                desc: `${p.repo} — qisqacha demo.`,
                tech: p.tech,
                gh: `https://github.com/${p.owner}/${p.repo}`,
                live: p.live || '#',
                img
            });
            const wrapper = document.createElement('div');
            wrapper.innerHTML = html;
            const card = wrapper.firstElementChild;
            if (/react/i.test(p.tech) || /react/i.test(p.title)) reactContainer.appendChild(card);
            else staticContainer.appendChild(card);
        }
    }

    function setupTabs() {
        const tabs = $$('.tab-btn');
        const contents = $$('[data-tab-content]');
        tabs.forEach(t => {
            t.addEventListener('click', () => {
                tabs.forEach(x => x.classList.remove('active'));
                t.classList.add('active');
                const tab = t.dataset.tab;
                contents.forEach(c => {
                    if (c.id.includes(tab)) {
                        c.classList.remove('hidden');
                        c.setAttribute('aria-hidden', 'false');
                    } else {
                        c.classList.add('hidden');
                        c.setAttribute('aria-hidden', 'true');
                    }
                });
            });
        });
    }

    function renderSkills() {
        const skills = [
            { emoji: '💻', name: 'HTML / CSS', val: '95%' },
            { emoji: '⚡️', name: 'TypeScript', val: '88%' },
            { emoji: '🟨', name: 'JavaScript (ES6+)', val: '90%' },
            { emoji: '⚛️', name: 'React', val: '82%' },
            { emoji: '🎨', name: 'Tailwind / UI', val: '80%' },
            { emoji: '🌐', name: 'Responsive Design', val: '95%' },
            { emoji: '🧩', name: 'Git / GitHub', val: '85%' },
            { emoji: '💬', name: 'Communication', val: '85%' }
        ];
        const grid = $('#skill-grid');
        if (!grid) return;
        for (let s of skills) {
            const node = document.createElement('div');
            node.className = 'skill';
            node.innerHTML = `
        <div class="emoji">${s.emoji}</div>
        <div class="meta">
          <div class="row"><strong>${s.name}</strong></div>
          <div class="meter" aria-hidden="true"><div style="width:0"></div></div>
        </div>
      `;
            grid.appendChild(node);
        }
    }

    function setupObserver() {
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    if (entry.target.classList.contains('skill')) {
                        const inner = entry.target.querySelector('.meter > div');
                        if (inner) {
                            const strongEl = entry.target.querySelector('strong');
                            const text = strongEl && strongEl.textContent ? strongEl.textContent.trim() : '';
                            const map = {
                                'HTML / CSS': '95%',
                                'TypeScript': '88%',
                                'JavaScript (ES6+)': '90%',
                                'React': '82%',
                                'Tailwind / UI': '80%',
                                'Responsive Design': '95%',
                                'Git / GitHub': '85%',
                                'Communication': '85%'
                            };
                            const val = map[text] || '70%';
                            inner.style.width = val;
                        }
                    }
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        $$('.project-card').forEach(el => io.observe(el));
        $$('.skill').forEach(el => io.observe(el));
        const hero = $('.hero-left');
        if (hero) io.observe(hero);
    }

    function setupTheme() {
        const toggle = document.querySelector('.theme-toggle');
        const setTheme = (dark) => {
            if (dark) document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
            try { localStorage.setItem('theme-dark', dark ? '1' : '0'); } catch (e) {}
        };
        let stored = null;
        try { stored = localStorage.getItem('theme-dark'); } catch (e) { stored = null; }
        if (stored === null) {
            setTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
        } else setTheme(stored === '1');
        if (toggle) toggle.addEventListener('click', () => {
            const now = document.documentElement.classList.toggle('dark');
            try { localStorage.setItem('theme-dark', now ? '1' : '0'); } catch (e) {}
        });
    }

    function setupContact() {
        const form = $('#contact-form');
        if (!form) return;
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Xabaringiz qabul qilindi — tez orada bog‘lanaman. 🙏');
            form.reset();
        });
    }

    async function init() {
        setYear();
        renderSkills();
        await renderProjects();
        setupTabs();
        requestAnimationFrame(() => {
            setupObserver();
        });
        setupTheme();
        setupContact();

        document.addEventListener('pointerdown', (e) => {
            const t = e.target.closest && e.target.closest('.btn');
            if (t) t.style.transform = 'scale(.98)';
        }, true);
        document.addEventListener('pointerup', (e) => {
            const t = e.target.closest && e.target.closest('.btn');
            if (t) t.style.transform = '';
        }, true);
    }

    document.addEventListener('DOMContentLoaded', () => { void init(); });
})();