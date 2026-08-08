/**
 * ============================================================================
 * PORTFOLIO SCRIPT FILE — HEMANTH REDDY
 * Luxury Apple x Notion x Linear Experience Engine
 * Preloader, Theme Toggle, Direction-Aware Pill Nav, Filters & Cursor
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Splash (< 1.2s)
  initPreloader();

  // 2. Hydrate DOM from CONFIG
  hydratePortfolioFromConfig();

  // 3. Theme Toggle (Light / Dark Mode)
  initThemeToggle();

  // 4. Scroll Progress & Direction-Aware Floating Navigation
  initSmartNavigation();

  // 5. Sliding Active Navigation Highlight Pill
  initSlidingNavHighlight();

  // 6. Hero Designation Typing Effect
  initTypingEffect();

  // 7. Project Category Filters Engine
  initProjectFilters();

  // 8. Animated Counter Numbers
  initAnimatedCounters();

  // 9. Custom Desktop Fluid Cursor
  initCustomCursor();

  // 10. Contact Form Submission Feedback
  initContactForm();

  // 11. AOS Animation Engine Initialization
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      offset: 80
    });
  }
});

/* --------------------------------------------------------------------------
   1. Preloader Fade Out
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 850);
}

/* --------------------------------------------------------------------------
   2. DOM Hydration Engine from CONFIG
   -------------------------------------------------------------------------- */
function hydratePortfolioFromConfig() {
  if (typeof CONFIG === 'undefined') return;

  const { personal, stats, skills, projects, education, certifications } = CONFIG;

  // Hydrate Logo
  const logoTextEl = document.querySelector('.logo-text');
  if (logoTextEl) {
    logoTextEl.innerHTML = `${personal.logoText} <span class="logo-accent">${personal.logoAccent}</span>`;
  }

  // Hydrate Hero
  const heroNameEl = document.getElementById('hero-name');
  if (heroNameEl) heroNameEl.textContent = personal.name;

  const heroIntroEl = document.getElementById('hero-intro');
  if (heroIntroEl) heroIntroEl.textContent = personal.shortIntro;

  const resumeBtns = document.querySelectorAll('.js-download-resume');
  resumeBtns.forEach(btn => btn.setAttribute('href', personal.resumeLink));

  // Hydrate About Cards
  const aboutBioText = document.getElementById('about-bio-text');
  if (aboutBioText) aboutBioText.textContent = personal.aboutBio;

  const aboutEduText = document.getElementById('about-edu-text');
  if (aboutEduText) aboutEduText.textContent = personal.educationSummary;

  const aboutGoalText = document.getElementById('about-goal-text');
  if (aboutGoalText) aboutGoalText.textContent = personal.careerGoal;

  const aboutInterestsText = document.getElementById('about-interests-text');
  if (aboutInterestsText) aboutInterestsText.textContent = personal.interestsSummary;

  // Hydrate Counters Strip
  const countersStrip = document.getElementById('counters-strip');
  if (countersStrip && stats) {
    countersStrip.innerHTML = stats.map(st => `
      <div class="counter-box">
        <div class="counter-num" data-target="${st.value}" data-suffix="${st.suffix}">0</div>
        <div class="counter-lbl">${st.label}</div>
      </div>
    `).join('');
  }

  // Hydrate Skills Groups
  hydrateSkillGroup('skills-programming-grid', skills.programming);
  hydrateSkillGroup('skills-frontend-grid', skills.frontend);
  hydrateSkillGroup('skills-backend-grid', skills.backend);
  hydrateSkillGroup('skills-tools-grid', skills.tools);

  function hydrateSkillGroup(containerId, skillsList) {
    const container = document.getElementById(containerId);
    if (!container || !skillsList) return;

    container.innerHTML = skillsList.map(s => `
      <div class="skill-tech-badge" data-aos="fade-up">
        <i class="${s.icon} skill-badge-icon" style="color: ${s.color};"></i>
        <div class="skill-badge-name">${s.name}</div>
        <div class="skill-badge-desc">${s.description}</div>
      </div>
    `).join('');
  }

  // Hydrate Projects (Large Horizontal Showcase Cards)
  const projectsContainer = document.getElementById('projects-horizontal-grid');
  if (projectsContainer && projects) {
    projectsContainer.innerHTML = projects.map(p => `
      <div class="project-showcase-card" data-category="${p.categoryKey}" data-aos="fade-up">
        <div class="project-image-showcase">
          <div class="project-graphic-screen" style="background: ${p.imageGradient};">
            <span>${p.title}</span>
          </div>
        </div>
        <div class="project-showcase-content">
          <div class="project-cat-tag">${p.categoryName}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-description-text">${p.description}</p>
          <div class="project-tech-tags">
            ${p.techStack.map(t => `<span class="tech-chip-tag">${t}</span>`).join('')}
          </div>
          <div class="project-action-btns">
            <a href="${p.github}" target="_blank" class="btn btn-outline btn-sm">
              <i class="fa-brands fa-github"></i> GitHub
            </a>
            ${p.liveDemo !== '#' ? `
              <a href="${p.liveDemo}" target="_blank" class="btn btn-primary btn-sm">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  // Hydrate Education Milestones
  const eduContainer = document.getElementById('education-milestones');
  if (eduContainer && education) {
    eduContainer.innerHTML = education.map(edu => `
      <div class="milestone-card-item" data-aos="fade-up">
        <div class="milestone-node-dot"></div>
        <div class="milestone-content-card">
          <div class="milestone-header">
            <h3 class="milestone-degree">${edu.degree}</h3>
            <span class="milestone-year-pill">${edu.year}</span>
          </div>
          <div style="font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">${edu.institution}</div>
          <div style="font-size: 0.88rem; font-weight: 700; color: var(--primary); margin-bottom: 8px;">Score: ${edu.score}</div>
          <p style="font-size: 0.95rem; color: var(--text-secondary);">${edu.details}</p>
        </div>
      </div>
    `).join('');
  }

  // Hydrate Certifications Tiles
  const certsContainer = document.getElementById('certs-grid');
  if (certsContainer && certifications) {
    certsContainer.innerHTML = certifications.map(c => `
      <div class="cert-card" data-aos="fade-up">
        <div class="cert-image-frame" onclick="openCertModal('${c.id}')">
          <img src="${c.image}" alt="${c.title}" class="cert-img-preview" loading="lazy">
          <div class="cert-image-overlay">
            <span class="cert-overlay-btn"><i class="fa-solid fa-expand"></i> Preview Certificate</span>
          </div>
          <div class="cert-badge-floating">
            <i class="${c.icon}"></i> ${c.issuer.split(' ')[0]}
          </div>
        </div>
        
        <div class="cert-card-body">
          <div class="cert-meta-row">
            <span class="cert-date-pill"><i class="fa-regular fa-calendar-check"></i> ${c.date}</span>
            <span class="cert-verified-pill"><i class="fa-solid fa-circle-check"></i> Verified</span>
          </div>
          
          <h3 class="cert-card-title" onclick="openCertModal('${c.id}')" style="cursor: pointer;">${c.title}</h3>
          <p class="cert-issuer-text"><i class="fa-solid fa-award"></i> Issued by <strong>${c.issuer}</strong></p>
          <div class="cert-detail-note">${c.detail}</div>
          <p class="cert-desc-text">${c.description}</p>
          
          <div class="cert-tags-row">
            ${c.tags ? c.tags.map(t => `<span class="cert-tag-pill">${t}</span>`).join('') : ''}
          </div>

          <div class="cert-card-actions">
            <button type="button" onclick="openCertModal('${c.id}')" class="btn btn-primary btn-sm cert-act-btn">
              <i class="fa-solid fa-eye"></i> View Certificate
            </button>
            <a href="${c.pdf}" target="_blank" download class="btn btn-outline btn-sm cert-act-btn">
              <i class="fa-solid fa-file-pdf"></i> Open PDF
            </a>
            <a href="${c.verifyUrl}" target="_blank" class="btn btn-outline btn-sm cert-act-btn">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Verify
            </a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Hydrate Contact Details
  const contactEmailEl = document.getElementById('contact-email');
  if (contactEmailEl) {
    contactEmailEl.textContent = personal.email;
    contactEmailEl.setAttribute('href', `mailto:${personal.email}`);
  }

  const contactPhoneEl = document.getElementById('contact-phone');
  if (contactPhoneEl) {
    contactPhoneEl.textContent = personal.phone;
    contactPhoneEl.setAttribute('href', `tel:${personal.phone.replace(/\s+/g, '')}`);
  }

  const contactLocEl = document.getElementById('contact-loc');
  if (contactLocEl) contactLocEl.textContent = personal.location;

  const footerGithub = document.getElementById('footer-github');
  if (footerGithub) footerGithub.setAttribute('href', personal.github);

  const footerLinkedin = document.getElementById('footer-linkedin');
  if (footerLinkedin) footerLinkedin.setAttribute('href', personal.linkedin);

  const copyrightNameEl = document.getElementById('copyright-name');
  if (copyrightNameEl) copyrightNameEl.textContent = personal.name;
}

/* --------------------------------------------------------------------------
   3. Theme Switcher (Light / Dark Mode with localStorage)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('aura_luxury_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateToggleIcon(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('aura_luxury_theme', newTheme);
    updateToggleIcon(newTheme);
  });

  function updateToggleIcon(theme) {
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }
}

/* --------------------------------------------------------------------------
   4. Smart Direction-Aware Scroll Navigation & Scroll Progress Bar
   -------------------------------------------------------------------------- */
function initSmartNavigation() {
  const progressBar = document.querySelector('.scroll-progress-bar');
  const headerContainer = document.querySelector('.floating-header-container');
  const backToTopBtn = document.querySelector('.back-to-top-btn');

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Scroll Progress Calculation
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (currentScrollY / docHeight) * 100;
    if (progressBar) progressBar.style.width = `${scrollPercent}%`;

    // Smart Direction-Aware Hide/Show Navigation
    if (headerContainer) {
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        // Scrolling DOWN -> Hide Header
        headerContainer.classList.add('nav-hidden');
      } else {
        // Scrolling UP -> Reappear Header
        headerContainer.classList.remove('nav-hidden');
      }
    }

    lastScrollY = currentScrollY;

    // Back to top button visibility
    if (backToTopBtn) {
      if (currentScrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   5. Sliding Active Navigation Highlight Pill
   -------------------------------------------------------------------------- */
function initSlidingNavHighlight() {
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const highlightPill = document.querySelector('.nav-highlight-pill');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.querySelector('.mobile-toggle');

  if (!navMenu || !highlightPill) return;

  function updateHighlight() {
    let activeLink = document.querySelector('.nav-link.active') || navLinks[0];

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 160;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        const id = section.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            activeLink = link;
          }
        });
      }
    });

    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');

    const linkRect = activeLink.getBoundingClientRect();
    const menuRect = navMenu.getBoundingClientRect();

    highlightPill.style.width = `${linkRect.width}px`;
    highlightPill.style.left = `${linkRect.left - menuRect.left}px`;
  }

  window.addEventListener('scroll', updateHighlight);
  window.addEventListener('resize', updateHighlight);
  setTimeout(updateHighlight, 200);

  // Mobile menu drawer toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-active');
    });

    navLinks.forEach(l => l.addEventListener('click', () => {
      navMenu.classList.remove('mobile-active');
    }));
  }
}

/* --------------------------------------------------------------------------
   6. Hero Designation Typing Animation
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typedEl = document.querySelector('.hero-typed-wrapper');
  if (!typedEl || typeof CONFIG === 'undefined' || !CONFIG.personal.designation) return;

  const words = CONFIG.personal.designation;
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typedEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 35 : 75;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2200; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   7. Project Category Filters Engine
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-showcase-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'grid';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. Animated Counter Numbers
   -------------------------------------------------------------------------- */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseFloat(entry.target.getAttribute('data-target') || '0');
        const suffix = entry.target.getAttribute('data-suffix') || '';

        let count = 0;
        const speed = target / 50;

        const updateCount = () => {
          count += speed;
          if (count < target) {
            entry.target.textContent = (target % 1 === 0 ? Math.ceil(count) : count.toFixed(1)) + suffix;
            requestAnimationFrame(updateCount);
          } else {
            entry.target.textContent = target + suffix;
          }
        };

        updateCount();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* --------------------------------------------------------------------------
   9. Custom Desktop Fluid Cursor
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const outline = document.querySelector('.custom-cursor-outline');
  if (!dot || !outline) return;

  let mouseX = -100, mouseY = -100;
  let outlineX = -100, outlineY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  function renderCursor() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  }

  renderCursor();

  const hoverableElements = document.querySelectorAll('a, button, .skill-tech-badge, .about-info-card, .project-showcase-card, input, textarea');
  hoverableElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* --------------------------------------------------------------------------
   10. Contact Form Handler
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.querySelector('.contact-glass-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const origHtml = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Transmitting...`;

    setTimeout(() => {
      btn.style.backgroundColor = '#10B981';
      btn.innerHTML = `<i class="fa-solid fa-check"></i> Message Transmitted Successfully!`;
      form.reset();

      setTimeout(() => {
        btn.disabled = false;
        btn.style.backgroundColor = '';
        btn.innerHTML = origHtml;
      }, 3500);
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   11. Certificate Lightbox Modal Controller
   -------------------------------------------------------------------------- */
window.openCertModal = function(certId) {
  const cert = CONFIG.certifications.find(c => c.id === certId);
  if (!cert) return;

  const modal = document.getElementById('cert-modal');
  const modalBody = document.getElementById('cert-modal-body');
  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="cert-modal-header">
      <div>
        <div class="cert-modal-issuer"><i class="${cert.icon}"></i> ${cert.issuer}</div>
        <h2 class="cert-modal-title">${cert.title}</h2>
        <div class="cert-modal-date"><i class="fa-regular fa-calendar-check"></i> Issued: ${cert.date} • ${cert.detail}</div>
      </div>
      <button class="cert-modal-close-btn" onclick="closeCertModal()" aria-label="Close modal">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    <div class="cert-modal-view-toggle">
      <button id="toggle-img-btn" class="cert-toggle-btn active" onclick="switchCertView('img', '${cert.image}')">
        <i class="fa-solid fa-image"></i> Image View
      </button>
      <button id="toggle-pdf-btn" class="cert-toggle-btn" onclick="switchCertView('pdf', '${cert.pdf}')">
        <i class="fa-solid fa-file-pdf"></i> PDF Document View
      </button>
    </div>

    <div class="cert-modal-display-area" id="cert-display-container">
      <img src="${cert.image}" alt="${cert.title}" class="cert-modal-full-img">
    </div>

    <div class="cert-modal-footer">
      <div class="cert-modal-tags">
        ${cert.tags ? cert.tags.map(t => `<span class="cert-tag-pill">${t}</span>`).join('') : ''}
      </div>
      <div class="cert-modal-actions">
        <a href="${cert.pdf}" download class="btn btn-outline">
          <i class="fa-solid fa-download"></i> Download Original PDF
        </a>
        <a href="${cert.verifyUrl}" target="_blank" class="btn btn-primary">
          <i class="fa-solid fa-certificate"></i> Verify Official Credential
        </a>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeCertModal = function() {
  const modal = document.getElementById('cert-modal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
};

window.switchCertView = function(type, url) {
  const container = document.getElementById('cert-display-container');
  const imgBtn = document.getElementById('toggle-img-btn');
  const pdfBtn = document.getElementById('toggle-pdf-btn');

  if (type === 'img') {
    if (imgBtn) imgBtn.classList.add('active');
    if (pdfBtn) pdfBtn.classList.remove('active');
    if (container) container.innerHTML = `<img src="${url}" class="cert-modal-full-img" alt="Certificate Image">`;
  } else {
    if (pdfBtn) pdfBtn.classList.add('active');
    if (imgBtn) imgBtn.classList.remove('active');
    if (container) container.innerHTML = `<iframe src="${url}" class="cert-modal-pdf-frame" title="Certificate PDF"></iframe>`;
  }
};

// Global escape key listener to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCertModal();
  }
});
