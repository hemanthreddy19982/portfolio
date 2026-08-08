/* ==========================================================================
   AuraOS Portfolio - Three.js 3D Background & Skill Galaxy Scene Manager
   ========================================================================== */

class AmbientParticleScene {
  constructor() {
    this.container = document.getElementById('canvas-container');
    if (!this.container || typeof THREE === 'undefined') return;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    this.init();
  }

  init() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.camera.position.z = 30;

    // Create floating ambient star dust particles
    const particleCount = window.innerWidth < 768 ? 150 : 350;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color('#6366F1'),
      new THREE.Color('#06B6D4'),
      new THREE.Color('#EC4899'),
      new THREE.Color('#8B5CF6')
    ];

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 80;
      positions[i + 1] = (Math.random() - 0.5) * 80;
      positions[i + 2] = (Math.random() - 0.5) * 40;

      const randomColor = palette[Math.floor(Math.random() * palette.length)];
      colors[i] = randomColor.r;
      colors[i + 1] = randomColor.g;
      colors[i + 2] = randomColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);

    // Mouse movement interaction
    this.mouseX = 0;
    this.mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX - window.innerWidth / 2) * 0.0005;
      this.mouseY = (e.clientY - window.innerHeight / 2) * 0.0005;
    });

    window.addEventListener('resize', () => this.onResize());

    this.animate();
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.particles) {
      this.particles.rotation.y += 0.001;
      this.particles.rotation.x += 0.0005;

      this.scene.rotation.x += (this.mouseY - this.scene.rotation.x) * 0.05;
      this.scene.rotation.y += (this.mouseX - this.scene.rotation.y) * 0.05;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

/* --------------------------------------------------------------------------
   3D Skill Galaxy Canvas
   -------------------------------------------------------------------------- */
class SkillGalaxyScene {
  constructor() {
    this.canvas = document.getElementById('skills-canvas');
    if (!this.canvas || typeof THREE === 'undefined') return;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, this.canvas.clientWidth / this.canvas.clientHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });

    this.planets = [];
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.skillsData = [
      { name: 'Frontend Architecture', color: '#6366F1', size: 1.8, pos: [-6, 2, 0], level: '98%', tags: ['React', 'Next.js', 'Vanilla JS', 'TypeScript', 'State Management'] },
      { name: 'Motion & WebGL', color: '#06B6D4', size: 1.5, pos: [5, 4, -2], level: '95%', tags: ['Three.js', 'GSAP', 'GLSL Shaders', 'Canvas 2D', 'CSS Animations'] },
      { name: 'Design Systems', color: '#EC4899', size: 1.6, pos: [-4, -4, 2], level: '96%', tags: ['Figma', 'UI/UX Research', 'Design Tokens', 'Accessibility', 'Atomic Design'] },
      { name: 'Fullstack & APIs', color: '#8B5CF6', size: 1.4, pos: [6, -3, -1], level: '92%', tags: ['Node.js', 'GraphQL', 'REST APIs', 'PostgreSQL', 'Vercel/Cloud'] },
      { name: 'Creative AI Integration', color: '#10B981', size: 1.3, pos: [0, 5, -3], level: '90%', tags: ['LLM Workflows', 'Agentic UX', 'WebGPU', 'Prompt Design'] }
    ];

    this.init();
  }

  init() {
    this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera.position.z = 18;

    // Ambient Lighting inside Skill Galaxy
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x6366f1, 1.5);
    dirLight.position.set(10, 10, 10);
    this.scene.add(dirLight);

    // Create 3D Orbiting Skill Planets
    const constellationGeo = new THREE.BufferGeometry();
    const constellationLinePositions = [];

    this.skillsData.forEach((skill, index) => {
      const geometry = new THREE.IcosahedronGeometry(skill.size, 2);
      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color(skill.color),
        emissive: new THREE.Color(skill.color),
        emissiveIntensity: 0.3,
        shininess: 80,
        wireframe: false,
        flatShading: true
      });

      const planet = new THREE.Mesh(geometry, material);
      planet.position.set(...skill.pos);
      planet.userData = { ...skill, index };

      // Outer glowing ring
      const ringGeo = new THREE.TorusGeometry(skill.size * 1.5, 0.05, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(skill.color), transparent: true, opacity: 0.4 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 3;
      planet.add(ring);

      this.scene.add(planet);
      this.planets.push(planet);

      // Add constellation points
      constellationLinePositions.push(...skill.pos);
    });

    // Draw Constellation Lines connecting skill planets
    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.25 });
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(constellationLinePositions, 3));
    const constellationLines = new THREE.LineLoop(lineGeo, lineMat);
    this.scene.add(constellationLines);

    // Raycasting click & hover events
    this.canvas.addEventListener('click', (e) => this.onClick(e));
    this.canvas.addEventListener('mousemove', (e) => this.onHover(e));

    window.addEventListener('resize', () => {
      if (!this.canvas) return;
      this.camera.aspect = this.canvas.clientWidth / this.canvas.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    });

    this.animate();
  }

  onHover(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((e.clientX - rect.left) / this.canvas.clientWidth) * 2 - 1;
    this.mouse.y = -((e.clientY - rect.top) / this.canvas.clientHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.planets);

    if (intersects.length > 0) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = 'default';
    }
  }

  onClick(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((e.clientX - rect.left) / this.canvas.clientWidth) * 2 - 1;
    this.mouse.y = -((e.clientY - rect.top) / this.canvas.clientHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.planets);

    if (intersects.length > 0) {
      const selected = intersects[0].object.userData;
      this.showSkillDetail(selected);
    }
  }

  showSkillDetail(skill) {
    const drawer = document.querySelector('.skill-detail-drawer');
    if (!drawer) return;

    drawer.querySelector('.skill-detail-title').textContent = skill.name;
    drawer.querySelector('.skill-proficiency').textContent = `Proficiency: ${skill.level}`;

    const tagsContainer = drawer.querySelector('.skill-tags');
    tagsContainer.innerHTML = skill.tags.map(t => `<span class="skill-tag">${t}</span>`).join('');

    drawer.classList.add('active');
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    this.planets.forEach((planet, idx) => {
      planet.rotation.y += 0.01;
      planet.rotation.x += 0.005;
      planet.position.y += Math.sin(Date.now() * 0.001 + idx) * 0.005;
    });

    this.renderer.render(this.scene, this.camera);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AmbientParticleScene();
  new SkillGalaxyScene();
});
