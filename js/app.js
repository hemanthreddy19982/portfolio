/* ==========================================================================
   AuraOS Portfolio - Application Logic & UI Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigationDock();
  initExpandableStoryCards();
  initProjectModals();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Floating OS Navigation Dock Handler
   -------------------------------------------------------------------------- */
function initNavigationDock() {
  const dockItems = document.querySelectorAll('.dock-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    let currentSectionId = 'hero';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 300;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    dockItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSectionId}`) {
        item.classList.add('active');
      }
    });
  });

  // Dock items click smooth jump
  dockItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const targetId = item.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. Expandable Story Cards (About Section)
   -------------------------------------------------------------------------- */
function initExpandableStoryCards() {
  const storyCards = document.querySelectorAll('.expand-story-card');

  storyCards.forEach(card => {
    card.addEventListener('click', () => {
      const isOpen = card.classList.contains('open');
      
      // Close all other story cards first
      storyCards.forEach(c => c.classList.remove('open'));

      if (!isOpen) {
        card.classList.add('open');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Fullscreen Project Showcase Modal Drawer
   -------------------------------------------------------------------------- */
const projectsData = [
  {
    id: 'aura-os',
    title: 'Aura Cloud OS Interface',
    category: 'SaaS / Frontend Architecture',
    url: 'https://aura-os.design',
    summary: 'A futuristic WebGL-powered spatial operating system in the browser with real-time multi-agent workflow nodes, custom windowing engine, and dynamic liquid glass shaders.',
    metrics: ['99.4% User Satisfaction', '1.2s Global TTFB', '14x Awwwards SOTD'],
    stack: ['Vanilla JS', 'Three.js', 'WebGPU', 'GSAP', 'CSS Variables'],
    description: 'Engineered a next-generation browser OS designed for high-density spatial computing. Built custom WebGL framebuffers to maintain 60 FPS under complex particle simulations while handling real-time WebSocket state synchronization.'
  },
  {
    id: 'apex-quantum',
    title: 'Apex Quantum Trading Terminal',
    category: 'Fintech & High-Frequency Visualization',
    url: 'https://apex-quantum.trade',
    summary: 'Ultra-low latency institutional trading platform featuring real-time OrderBook heatmaps, high-density WebGL candlestick rendering, and dynamic strategy backtesters.',
    metrics: ['50k Events/sec', 'Sub-5ms Render Latency', 'Used by 20+ Hedge Funds'],
    stack: ['TypeScript', 'WebGL2', 'WebAssembly (Rust)', 'Canvas API', 'TailwindCSS'],
    description: 'Designed from zero to handle massive market data streams without main-thread UI jank. Leveraged WebAssembly memory buffers directly rendered onto WebGL viewports.'
  },
  {
    id: 'lumina-3d',
    title: 'Lumina Studio - 3D Design Suite',
    category: 'Creative Tools & WebGL',
    url: 'https://lumina-studio.art',
    summary: 'Browser-native node-based 3D scene builder and real-time raytracing previewer designed for product designers, creative directors, and motion artists.',
    metrics: ['4.9/5 Rating on ProductHunt', '250k+ Active Creators'],
    stack: ['Three.js', 'React/Next.js', 'Zustand', 'GLSL Shaders', 'WebRTC'],
    description: 'Combined procedural geometry generation with real-time lighting previews. Enabled collaborative 3D scene editing over WebRTC data channels.'
  },
  {
    id: 'hyperion-ai',
    title: 'Hyperion AI Research Platform',
    category: 'Enterprise AI & Data Visualization',
    url: 'https://hyperion-ai.io',
    summary: 'Spatial data canvas visualizing high-dimensional neural network embeddings, live latency metrics, and interactive prompt graph nodes.',
    metrics: ['Enterprise Security Compliant', 'Adopted by Fortune 500 AI Teams'],
    stack: ['JavaScript ES6+', 'D3.js', 'GSAP', 'HTML5 Canvas', 'Python Backend'],
    description: 'Transformed complex multi-dimensional vector embeddings into an intuitive, interactive 3D galaxy visualization for AI researchers and machine learning engineers.'
  }
];

function initProjectModals() {
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.querySelector('.project-modal');
  const closeBtn = document.querySelector('.modal-close-btn');

  if (!modal) return;

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      const projectInfo = projectsData.find(p => p.id === projectId);

      if (projectInfo) {
        populateModal(projectInfo);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function populateModal(data) {
    const modalTitle = modal.querySelector('.modal-project-title');
    const modalCategory = modal.querySelector('.modal-project-category');
    const modalDescription = modal.querySelector('.modal-project-desc');
    const modalMetrics = modal.querySelector('.modal-project-metrics');
    const modalStack = modal.querySelector('.modal-project-stack');
    const modalLiveBtn = modal.querySelector('.modal-live-link');

    if (modalTitle) modalTitle.textContent = data.title;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalDescription) modalDescription.textContent = data.description;
    
    if (modalMetrics) {
      modalMetrics.innerHTML = data.metrics.map(m => `
        <div class="stat-box" style="padding: 14px;">
          <div class="stat-label" style="color: var(--aurora-1); font-size: 0.9rem;">${m}</div>
        </div>
      `).join('');
    }

    if (modalStack) {
      modalStack.innerHTML = data.stack.map(s => `<span class="skill-tag">${s}</span>`).join('');
    }

    if (modalLiveBtn) {
      modalLiveBtn.setAttribute('href', data.url);
    }
  }
}

/* --------------------------------------------------------------------------
   4. Contact Form Handler & Animated Feedback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.querySelector('.contact-glass-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Transmitting...`;

    setTimeout(() => {
      submitBtn.style.background = '#10B981';
      submitBtn.innerHTML = `<i class="fas fa-check-circle"></i> Message Transmitted!`;
      form.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        submitBtn.innerHTML = originalText;
      }, 4000);
    }, 1500);
  });
}
