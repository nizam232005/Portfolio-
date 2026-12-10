/* ============================================
   Mohammed Nizam V N — Portfolio Scripts
   ============================================ */

/* ============================================
   Mohammed Nizam V N — Portfolio Scripts
   ============================================ */

(function () {
  'use strict';

  // ---- Dynamic Content Rendering ----
  function renderContent() {
    const data = PORTFOLIO_DATA;

    // 1. Document Title
    document.title = `${data.profile.name} — ${data.profile.role}`;

    // 2. Navigation / Brand Logo
    const logoMarkEl = document.getElementById('navLogoMark');
    const logoNameEl = document.getElementById('navLogoName');
    if (logoMarkEl) logoMarkEl.textContent = data.profile.username.charAt(0).toUpperCase();
    if (logoNameEl) logoNameEl.textContent = data.profile.username;

    // 3. Hero content & CV CTA
    const heroNameEl = document.getElementById('heroName');
    const heroTaglineEl = document.getElementById('heroTagline');
    const availabilityEl = document.getElementById('availabilityText');
    const heroCtaEl = document.querySelector('.hero__cta');

    if (heroNameEl) heroNameEl.innerHTML = data.profile.name.replace(" ", "<br>");
    if (heroTaglineEl) heroTaglineEl.textContent = data.profile.tagline;
    if (availabilityEl) availabilityEl.textContent = data.profile.availability;

    if (heroCtaEl && data.profile.resumeUrl && !document.getElementById('heroResumeBtn')) {
      const resumeBtn = document.createElement('a');
      resumeBtn.id = 'heroResumeBtn';
      resumeBtn.href = data.profile.resumeUrl;
      resumeBtn.target = '_blank';
      resumeBtn.rel = 'noopener noreferrer';
      resumeBtn.className = 'btn btn--outline';
      resumeBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Download CV
      `;
      heroCtaEl.appendChild(resumeBtn);
    }

    // 4. About content (Bio paragraphs)
    const aboutTextEl = document.getElementById('aboutText');
    if (aboutTextEl) {
      aboutTextEl.innerHTML = data.profile.bio.map(para => `<p>${para}</p>`).join('');
    }

    // 5. Stats content
    const aboutStatsEl = document.getElementById('aboutStats');
    if (aboutStatsEl) {
      aboutStatsEl.innerHTML = data.stats.map(stat => `
        <div class="stat-card">
          <div class="stat-card__number">${stat.number}</div>
          <div class="stat-card__label">${stat.label}</div>
        </div>
      `).join('');
    }

    // 6. Projects content
    const projectsEl = document.getElementById('projectsPipeline');
    if (projectsEl) {
      projectsEl.innerHTML = data.projects.map(proj => {
        const stackTags = proj.tech.map(techName => {
          const colorClass = proj.tagColorClass ? ` ${proj.tagColorClass}` : '';
          return `<span class="tag${colorClass}">${techName}</span>`;
        }).join('');

        return `
          <article class="project-card reveal">
            <div class="project-card__header">
              <h3 class="project-card__name">${proj.name}</h3>
              <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-card__link" aria-label="View ${proj.name} on GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
                GitHub
              </a>
            </div>

            <p class="project-card__desc">${proj.description}</p>

            <div class="project-card__highlights">
              <p><strong>Highlights:</strong> ${proj.highlights}</p>
            </div>

            <div class="project-card__stack">
              ${stackTags}
            </div>
          </article>
        `;
      }).join('');
    }

    // 7. Experience, Research & Honors content
    const experienceEl = document.getElementById('experienceList');
    if (experienceEl && Array.isArray(data.experience)) {
      experienceEl.innerHTML = data.experience.map(item => {
        const colorClass = item.tagColorClass ? ` ${item.tagColorClass}` : '';
        const tags = item.tags.map(tag => `<span class="tag${colorClass}">${tag}</span>`).join('');

        return `
          <article class="project-card reveal">
            <div class="project-card__header">
              <h3 class="project-card__name">${item.title}</h3>
              <span class="tag${colorClass}">${item.period}</span>
            </div>

            <div class="project-card__highlights">
              <p><strong>${item.organization}</strong></p>
            </div>

            <p class="project-card__desc">${item.description}</p>

            <div class="project-card__stack">
              ${tags}
            </div>
          </article>
        `;
      }).join('');
    }

    // 8. Skills content
    const skillsEl = document.getElementById('skillsGrid');
    if (skillsEl) {
      skillsEl.innerHTML = data.skills.map((grp, index) => {
        const delayClass = index % 3 === 1 ? ' reveal-delay-1' : (index % 3 === 2 ? ' reveal-delay-2' : '');
        const chips = grp.items.map(skill => `<span class="chip">${skill}</span>`).join('');
        return `
          <div class="skill-group reveal${delayClass}">
            <div class="skill-group__icon">${grp.icon}</div>
            <h3 class="skill-group__title">${grp.category}</h3>
            <div class="skill-group__chips">
              ${chips}
            </div>
          </div>
        `;
      }).join('');
    }

    // 9. Contact links
    const contactLinksEl = document.getElementById('contactLinks');
    if (contactLinksEl) {
      contactLinksEl.innerHTML = `
        <a href="mailto:${data.contact.email}" class="contact-link" id="contact-email">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          ${data.contact.email}
        </a>

        <a href="${data.contact.githubUrl}" target="_blank" rel="noopener noreferrer" class="contact-link" id="contact-github">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
          GitHub
        </a>

        <a href="${data.contact.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="contact-link" id="contact-linkedin">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          LinkedIn
        </a>
      `;
    }

    // 10. Footer Text
    const footerTextEl = document.getElementById('footerText');
    if (footerTextEl) {
      footerTextEl.innerHTML = `
        Designed &amp; built by <a href="#hero">${data.profile.name}</a> · ${new Date().getFullYear()}
      `;
    }
  }

  // Render everything first
  renderContent();

  // ---- Theme Toggle ----
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function getPreferredTheme() {
    const stored = localStorage.getItem('theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  setTheme(getPreferredTheme());

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'light' : 'dark');
    }
  });

  // ---- Mobile Nav ----
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('open');
    navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // ---- Scrolled Nav State ----
  const nav = document.getElementById('nav');

  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Active Nav Link Highlighting ----
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkEls.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(section => sectionObserver.observe(section));

  // ---- Scroll Reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ---- Terminal Typing Animation ----
  const terminalBody = document.getElementById('terminalBody');

  if (terminalBody) {
    const lines = terminalBody.querySelectorAll('.terminal__line');

    const lineTexts = [
      { text: 'initializing portfolio...', delay: 300 },
      { text: `loading: ${PORTFOLIO_DATA.profile.username}.profile`, delay: 200 },
      { text: 'status: ready ✓', delay: 400 },
    ];

    if (prefersReducedMotion) {
      lines.forEach((line, i) => {
        line.classList.add('visible');
        const typableSpan = line.querySelector('[data-type]');
        if (typableSpan) {
          typableSpan.textContent = lineTexts[i].text;
        }
      });
    } else {
      async function typeTerminal() {
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          const typableSpan = line.querySelector('[data-type]');
          const text = lineTexts[i].text;

          line.classList.add('visible');

          if (typableSpan) {
            line.classList.add('typing');
            for (let c = 0; c < text.length; c++) {
              typableSpan.textContent = text.substring(0, c + 1);
              await sleep(25 + Math.random() * 25);
            }
            line.classList.remove('typing');
          }

          await sleep(lineTexts[i].delay);
        }

        if (lines.length > 0) {
          lines[lines.length - 1].classList.add('typing');
        }
      }

      setTimeout(typeTerminal, 600);
    }
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

})();
