import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { useEffect, useRef } from 'react';

function lerp(p1, p2, t) {
  return p1 + (p2 - p1) * t;
}

function autoBind(instance) {
  const proto = Object.getPrototypeOf(instance);
  Object.getOwnPropertyNames(proto).forEach((key) => {
    if (key !== 'constructor' && typeof instance[key] === 'function') {
      instance[key] = instance[key].bind(instance);
    }
  });
}

function getFontSize(font) {
  const match = font.match(/(\d+)px/);
  return match ? parseInt(match[1], 10) : 30;
}

export function createFallbackCardImage(title, subtitle = 'Full-Stack Web App') {
  const safeTitle = String(title || 'Project').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safeSub = String(subtitle).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="960" height="720" viewBox="0 0 960 720">
      <defs>
        <radialGradient id="glow" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#ff6b1a" stop-opacity="0.45"/>
          <stop offset="55%" stop-color="#1a0f0a" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#070606" stop-opacity="1"/>
        </radialGradient>
      </defs>
      <rect width="960" height="720" fill="url(#glow)"/>
      <rect x="36" y="36" width="888" height="648" rx="34" fill="none" stroke="#ff6b1a" stroke-opacity="0.45" stroke-width="2"/>
      <text x="480" y="360" text-anchor="middle" fill="#fafaf9" font-family="sans-serif" font-size="48" font-weight="700">${safeTitle}</text>
      <text x="480" y="420" text-anchor="middle" fill="#ff922b" font-family="monospace" font-size="24">${safeSub}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function createPlaceholderCanvas() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 9;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#18110d';
    ctx.fillRect(0, 0, 16, 9);
  }
  return c;
}

function createTextTexture(gl, text, font = 'bold 30px sans-serif', color = '#ffffff') {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not get 2d context');
  context.font = font;
  const metrics = context.measureText(text);
  const textWidth = Math.ceil(metrics.width);
  const fontSize = getFontSize(font);
  const textHeight = Math.ceil(fontSize * 1.25);
  canvas.width = Math.max(textWidth + 28, 64);
  canvas.height = Math.max(textHeight + 24, 48);
  context.font = font;
  context.fillStyle = color;
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillText(text, canvas.width / 2, canvas.height / 2);
  const texture = new Texture(gl, { generateMipmaps: false });
  texture.image = canvas;
  return { texture, width: canvas.width, height: canvas.height };
}

class Title {
  constructor({ gl, plane, renderer, text, textColor = '#ffa94d', font = 'bold 30px sans-serif' }) {
    autoBind(this);
    this.gl = gl;
    this.plane = plane;
    this.renderer = renderer;
    this.text = text;
    this.textColor = textColor;
    this.font = font;
    this.createMesh();
  }

  createMesh() {
    const { texture, width, height } = createTextTexture(this.gl, this.text, this.font, this.textColor);
    const geometry = new Plane(this.gl);
    const program = new Program(this.gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: texture } },
      transparent: true,
    });
    this.mesh = new Mesh(this.gl, { geometry, program });
    const aspect = width / height;
    const textHeightScaled = this.plane.scale.y * 0.15;
    const textWidthScaled = textHeightScaled * aspect;
    this.mesh.scale.set(textWidthScaled, textHeightScaled, 1);
    this.mesh.position.y = -this.plane.scale.y * 0.5 - textHeightScaled * 0.5 - 0.08;
    this.mesh.setParent(this.plane);
  }
}

class Media {
  constructor({
    geometry,
    gl,
    image,
    index,
    length,
    renderer,
    scene,
    screen,
    text,
    viewport,
    bend,
    textColor,
    borderRadius = 0.05,
    font,
    payload,
  }) {
    this.extra = 0;
    this.geometry = geometry;
    this.gl = gl;
    this.image = image;
    this.index = index;
    this.length = length;
    this.renderer = renderer;
    this.scene = scene;
    this.screen = screen;
    this.text = text;
    this.viewport = viewport;
    this.bend = bend;
    this.textColor = textColor;
    this.borderRadius = borderRadius;
    this.font = font;
    this.payload = payload;
    this.speed = 0;

    this.createShader();
    this.createMesh();
    this.createTitle();
    this.onResize();
  }

  createShader() {
    const texture = new Texture(this.gl, { generateMipmaps: true });
    texture.image = createPlaceholderCanvas();

    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z = (sin(p.x * 4.0 + uTime) * 1.35 + cos(p.y * 2.0 + uTime) * 1.35) * (0.08 + clamp(abs(uSpeed), 0.0, 0.8) * 0.35);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);

          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float edgeSmooth = 0.002;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);

          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [16, 9] },
        uImageSizes: { value: [16, 9] },
        uSpeed: { value: 0 },
        uTime: { value: 100 * Math.random() },
        uBorderRadius: { value: this.borderRadius },
      },
      transparent: true,
    });

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [
        img.naturalWidth || 1600,
        img.naturalHeight || 900,
      ];
    };
  }

  createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program,
    });
    this.plane.setParent(this.scene);
  }

  createTitle() {
    this.title = new Title({
      gl: this.gl,
      plane: this.plane,
      renderer: this.renderer,
      text: this.text,
      textColor: this.textColor,
      font: this.font,
    });
  }

  update(scroll) {
    // Wrap seamlessly inside [-widthTotal/2, widthTotal/2] so there is NEVER a blank gap
    const halfTotal = this.widthTotal / 2;
    let relX = this.x - scroll.current - this.extra;
    while (relX < -halfTotal) {
      this.extra -= this.widthTotal;
      relX = this.x - scroll.current - this.extra;
    }
    while (relX > halfTotal) {
      this.extra += this.widthTotal;
      relX = this.x - scroll.current - this.extra;
    }

    this.plane.position.x = relX;
    const x = this.plane.position.x;
    const H = Math.max(this.viewport.width / 2, 0.01);

    if (this.bend === 0) {
      this.plane.position.y = 0;
      this.plane.rotation.z = 0;
    } else {
      const bAbs = Math.abs(this.bend);
      const R = (H * H + bAbs * bAbs) / (2 * B_safe(bAbs));
      const effectiveX = Math.min(Math.abs(x), H);
      const arc = R - Math.sqrt(Math.max(0, R * R - effectiveX * effectiveX));
      if (this.bend > 0) {
        this.plane.position.y = -arc;
        this.plane.rotation.z = -Math.sign(x) * Math.asin(Math.min(1, effectiveX / R));
      } else {
        this.plane.position.y = arc;
        this.plane.rotation.z = Math.sign(x) * Math.asin(Math.min(1, effectiveX / R));
      }
    }

    this.speed = scroll.current - scroll.last;
    this.program.uniforms.uTime.value += 0.035;
    this.program.uniforms.uSpeed.value = this.speed;
  }

  onResize({ screen, viewport } = {}) {
    if (screen) this.screen = screen;
    if (viewport) this.viewport = viewport;

    this.scale = Math.min(this.screen.width, this.screen.height) / 1000;
    const rawHeight = (this.viewport.height * (760 * this.scale)) / Math.max(this.screen.height, 1);
    const maxW = this.viewport.width * 0.72;
    this.plane.scale.x = Math.min(rawHeight * 1.58, maxW);
    this.plane.scale.y = this.plane.scale.x / 1.58;
    this.plane.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];
    this.padding = Math.max(0.9, this.plane.scale.x * 0.22);
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }
}

function B_safe(v) {
  return Math.max(v, 0.001);
}

class AppCore {
  constructor(
    container,
    {
      items,
      bend = 3,
      textColor = '#ffa94d',
      borderRadius = 0.06,
      font = 'bold 28px sans-serif',
      scrollSpeed = 2,
      scrollEase = 0.05,
      autoSpeed = 0.022,
      onItemClick,
    }
  ) {
    this.container = container;
    this.scrollSpeed = scrollSpeed;
    this.autoSpeed = autoSpeed;
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
    this.onItemClick = onItemClick;
    this.isDown = false;
    this.isHovered = false;
    this.start = 0;
    this.movedDistance = 0;
    this.raf = 0;

    this.createRenderer();
    this.createCamera();
    this.createScene();
    this.onResize();
    this.createGeometry();
    this.createMedias(items, bend, textColor, borderRadius, font);
    this.update();
    this.addEventListeners();
  }

  createRenderer() {
    this.renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);
    this.container.appendChild(this.renderer.gl.canvas);
  }

  createCamera() {
    this.camera = new Camera(this.gl);
    this.camera.fov = 45;
    this.camera.position.z = 20;
  }

  createScene() {
    this.scene = new Transform();
  }

  createGeometry() {
    this.planeGeometry = new Plane(this.gl, {
      heightSegments: 50,
      widthSegments: 100,
    });
  }

  createMedias(items, bend, textColor, borderRadius, font) {
    const baseItems = items && items.length ? items : [];
    if (!baseItems.length) return;

    // Ensure at least 12 items in the ring so wide screens never show blank gaps
    let repeated = [...baseItems];
    while (repeated.length < 12) {
      repeated = repeated.concat(baseItems);
    }

    this.mediasImages = repeated;
    this.medias = this.mediasImages.map((data, index) => {
      return new Media({
        geometry: this.planeGeometry,
        gl: this.gl,
        image: data.image,
        index,
        length: this.mediasImages.length,
        renderer: this.renderer,
        scene: this.scene,
        screen: this.screen,
        text: data.text,
        viewport: this.viewport,
        bend,
        textColor,
        borderRadius,
        font,
        payload: data.payload,
      });
    });
  }

  step(deltaUnits) {
    if (!this.medias || !this.medias[0]) return;
    this.scroll.target += deltaUnits * this.medias[0].width;
  }

  onTouchDown(e) {
    this.isDown = true;
    this.movedDistance = 0;
    this.scroll.position = this.scroll.current;
    this.start = 'touches' in e ? e.touches[0].clientX : e.clientX;
  }

  onTouchMove(e) {
    if (!this.isDown) return;
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.movedDistance = Math.max(this.movedDistance, Math.abs(this.start - x));
    const distance = (this.start - x) * (this.scrollSpeed * 0.025);
    this.scroll.target = (this.scroll.position ?? 0) + distance;
  }

  onTouchUp(e) {
    if (!this.isDown) return;
    this.isDown = false;

    if (this.movedDistance < 6 && this.onItemClick && this.medias?.length) {
      const rect = this.container.getBoundingClientRect();
      const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
      const normX = ((clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * this.viewport.width;
      let closest = null;
      let minDist = Infinity;
      this.medias.forEach((m) => {
        const dist = Math.abs(m.plane.position.x - normX);
        if (dist < m.plane.scale.x * 0.55 && dist < minDist) {
          minDist = dist;
          closest = m;
        }
      });
      if (closest?.payload) {
        this.onItemClick(closest.payload);
      }
    }
  }

  onWheel(e) {
    const delta = e.deltaY || e.wheelDelta || e.detail;
    this.scroll.target += (delta > 0 ? this.scrollSpeed : -this.scrollSpeed) * 0.14;
  }

  onResize() {
    this.screen = {
      width: this.container.clientWidth,
      height: Math.max(this.container.clientHeight, 1),
    };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({
      aspect: this.screen.width / this.screen.height,
    });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const width = height * this.camera.aspect;
    this.viewport = { width, height };
    if (this.medias) {
      this.medias.forEach((media) => media.onResize({ screen: this.screen, viewport: this.viewport }));
    }
  }

  update() {
    // Continuous smooth loop when idle (pauses slightly while user drags or hovers)
    if (!this.isDown) {
      this.scroll.target += this.isHovered ? this.autoSpeed * 0.25 : this.autoSpeed;
    }
    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
    if (this.medias) {
      this.medias.forEach((media) => media.update(this.scroll));
    }
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.scroll.last = this.scroll.current;
    this.raf = window.requestAnimationFrame(this.update.bind(this));
  }

  addEventListeners() {
    this.boundOnResize = this.onResize.bind(this);
    this.boundOnWheel = this.onWheel.bind(this);
    this.boundOnTouchDown = this.onTouchDown.bind(this);
    this.boundOnTouchMove = this.onTouchMove.bind(this);
    this.boundOnTouchUp = this.onTouchUp.bind(this);
    this.boundOnMouseEnter = () => {
      this.isHovered = true;
    };
    this.boundOnMouseLeave = () => {
      this.isHovered = false;
    };

    window.addEventListener('resize', this.boundOnResize);
    window.addEventListener('wheel', this.boundOnWheel, { passive: true });
    this.container.addEventListener('mouseenter', this.boundOnMouseEnter);
    this.container.addEventListener('mouseleave', this.boundOnMouseLeave);
    this.container.addEventListener('mousedown', this.boundOnTouchDown);
    window.addEventListener('mousemove', this.boundOnTouchMove);
    window.addEventListener('mouseup', this.boundOnTouchUp);
    this.container.addEventListener('touchstart', this.boundOnTouchDown, { passive: true });
    window.addEventListener('touchmove', this.boundOnTouchMove, { passive: true });
    window.addEventListener('touchend', this.boundOnTouchUp);
  }

  destroy() {
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.boundOnResize);
    window.removeEventListener('wheel', this.boundOnWheel);
    this.container.removeEventListener('mouseenter', this.boundOnMouseEnter);
    this.container.removeEventListener('mouseleave', this.boundOnMouseLeave);
    this.container.removeEventListener('mousedown', this.boundOnTouchDown);
    window.removeEventListener('mousemove', this.boundOnTouchMove);
    window.removeEventListener('mouseup', this.boundOnTouchUp);
    this.container.removeEventListener('touchstart', this.boundOnTouchDown);
    window.removeEventListener('touchmove', this.boundOnTouchMove);
    window.removeEventListener('touchend', this.boundOnTouchUp);

    if (this.renderer?.gl?.canvas?.parentNode === this.container) {
      this.container.removeChild(this.renderer.gl.canvas);
    }
  }
}

export function CircularGallery({
  items,
  bend = 3,
  textColor = '#ffa94d',
  borderRadius = 0.06,
  font = 'bold 28px Syne, sans-serif',
  scrollSpeed = 2.2,
  scrollEase = 0.04,
  autoSpeed = 0.022,
  className = '',
  onItemClick,
  galleryRef,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return undefined;
    let app;
    try {
      app = new AppCore(containerRef.current, {
        items,
        bend,
        textColor,
        borderRadius,
        font,
        scrollSpeed,
        scrollEase,
        autoSpeed,
        onItemClick,
      });
      if (galleryRef) galleryRef.current = app;
    } catch {
      return undefined;
    }

    return () => {
      if (galleryRef) galleryRef.current = null;
      app.destroy();
    };
  }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, autoSpeed, onItemClick, galleryRef]);

  return (
    <div
      ref={containerRef}
      className={`circular-gallery-stage ${className}`}
      title="Auto-looping WebGL gallery — drag, scroll, or click any project card"
    />
  );
}

export default CircularGallery;
