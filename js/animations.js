/* ==========================================================================
   AuraOS Portfolio - GSAP ScrollTrigger & Cinematic Animation Engine
   ========================================================================== */

class AnimationController {
  constructor() {
    this.initLenis();
    this.initGSAPAnimations();
    this.init3DTilt();
  }

  initLenis() {
    if (typeof Lenis === 'undefined') return;

    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2
    });

    const raf = (time) => {
      this.lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    // Sync Lenis with GSAP ScrollTrigger if present
    if (typeof ScrollTrigger !== 'undefined') {
      this.lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        this.lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0, 0);
    }
  }

  initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Entrance Timeline
    const heroTl = gsap.timeline();
    heroTl
      .from('.hero-greeting', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' })
      .from('.hero-title', { opacity: 0, y: 40, duration: 1, ease: 'power4.out' }, '-=0.5')
      .from('.hero-description', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.hero-ctas', { opacity: 0, y: 20, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.5')
      .from('.hero-3d-workspace', { opacity: 0, scale: 0.8, duration: 1.2, ease: 'power3.out' }, '-=0.8');

    // Parallax mouse perspective on Hero elements
    window.addEventListener('mousemove', (e) => {
      const mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
      const mouseY = (e.clientY / window.innerHeight - 0.5) * 30;

      gsap.to('.hero-glass-sphere-wrapper', {
        rotationY: mouseX,
        rotationX: -mouseY,
        ease: 'power1.out',
        duration: 1
      });
    });

    // 2. About Section Asymmetrical Entrance
    gsap.from('#about .glass-window', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      },
      x: -80,
      opacity: 0,
      rotationY: 8,
      duration: 1.2,
      ease: 'power3.out'
    });

    gsap.from('.expand-story-card', {
      scrollTrigger: {
        trigger: '.story-cards-container',
        start: 'top 80%',
      },
      x: 80,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out'
    });

    // Stats Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target') || '0', 10);
      ScrollTrigger.create({
        trigger: stat,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(stat, {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            ease: 'power2.out',
            onUpdate: function () {
              stat.innerHTML = Math.ceil(this.targets()[0].innerText) + (stat.getAttribute('data-suffix') || '');
            }
          });
        }
      });
    });

    // 3. Projects Showcase Entrance
    gsap.from('.project-card', {
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 70%',
      },
      y: 100,
      opacity: 0,
      scale: 0.92,
      stagger: 0.25,
      duration: 1.2,
      ease: 'power3.out'
    });

    // 4. Experience Journey Map Node Reveal
    gsap.from('.journey-checkpoint', {
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 75%',
      },
      y: 60,
      opacity: 0,
      stagger: 0.3,
      duration: 1,
      ease: 'power3.out'
    });

    // 5. Hologram Education Certificates Entrance
    gsap.from('.hologram-card', {
      scrollTrigger: {
        trigger: '#education',
        start: 'top 75%',
      },
      y: 80,
      opacity: 0,
      rotationX: 15,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power3.out'
    });

    // 6. Contact Section Glass Form Entrance
    gsap.from('.contact-glass-form', {
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 75%',
      },
      x: -60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from('.radar-map-widget', {
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 75%',
      },
      x: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }

  init3DTilt() {
    const tiltCards = document.querySelectorAll('.project-card, .hologram-card, .stat-box');
    
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AnimationController();
});
