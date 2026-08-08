/* ==========================================================================
   AuraOS Portfolio - Custom Liquid Magnetic Cursor Engine
   ========================================================================== */

class LiquidCursor {
  constructor() {
    this.cursor = document.querySelector('.custom-cursor');
    this.follower = document.querySelector('.custom-cursor-follower');
    
    this.mouse = { x: -100, y: -100 };
    this.pos = { x: -100, y: -100 };
    this.followerPos = { x: -100, y: -100 };
    
    this.speed = 0.2;
    this.followerSpeed = 0.1;
    
    this.init();
  }
  
  init() {
    if (!this.cursor || !this.follower) return;
    
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    
    this.setupHoverListeners();
    this.render();
  }
  
  setupHoverListeners() {
    const hoverTargets = document.querySelectorAll('a, button, .project-card, .expand-story-card, .dock-item, .stat-box, .hologram-card, input, textarea');
    
    hoverTargets.forEach((target) => {
      target.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
      });
      
      target.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
      });
    });
  }
  
  render() {
    // Linear interpolation (lerp) for ultra-smooth fluid movement
    this.pos.x += (this.mouse.x - this.pos.x) * this.speed;
    this.pos.y += (this.mouse.y - this.pos.y) * this.speed;
    
    this.followerPos.x += (this.mouse.x - this.followerPos.x) * this.followerSpeed;
    this.followerPos.y += (this.mouse.y - this.followerPos.y) * this.followerSpeed;
    
    this.cursor.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0) translate(-50%, -50%)`;
    this.follower.style.transform = `translate3d(${this.followerPos.x}px, ${this.followerPos.y}px, 0) translate(-50%, -50%)`;
    
    requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize fluid cursor once DOM loads
  new LiquidCursor();
});
