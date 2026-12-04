import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeHeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Warm fiery orange & obsidian lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const orangeLight = new THREE.PointLight(0xff6b1a, 5.2, 26);
    orangeLight.position.set(4, 3, 4);
    scene.add(orangeLight);

    const amberLight = new THREE.PointLight(0xffa94d, 3.4, 22);
    amberLight.position.set(-4, -2, 3);
    scene.add(amberLight);

    const crimsonLight = new THREE.PointLight(0xe8590c, 2.8, 18);
    crimsonLight.position.set(0, -4, 2);
    scene.add(crimsonLight);

    // Sculptural group (obsidian core knot + glowing orange wireframe cage)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(2.15, 0.1, 0);
    scene.add(sculptureGroup);

    const knotGeo = new THREE.TorusKnotGeometry(1.42, 0.36, 180, 28, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x110b08,
      emissive: 0x431407,
      emissiveIntensity: 0.9,
      metalness: 0.88,
      roughness: 0.22,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff6b1a,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(knotGeo, wireMat);
    wireMesh.scale.setScalar(1.03);
    sculptureGroup.add(wireMesh);

    // Orbiting amber ring
    const ringGeo = new THREE.TorusGeometry(2.55, 0.016, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff922b,
      transparent: true,
      opacity: 0.42,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    sculptureGroup.add(ringMesh);

    // Secondary outer tilted ring
    const ring2Geo = new THREE.TorusGeometry(2.9, 0.01, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xfd7e14,
      transparent: true,
      opacity: 0.22,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.y = Math.PI / 3;
    sculptureGroup.add(ring2Mesh);

    // Ember particle field
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xff6b1a),
      new THREE.Color(0xff922b),
      new THREE.Color(0xffa94d),
      new THREE.Color(0x52525b),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 22;
      positions[i3 + 1] = (Math.random() - 0.5) * 14;
      positions[i3 + 2] = (Math.random() - 0.5) * 14 - 2;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const updateLayout = () => {
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      if (width < 900) {
        sculptureGroup.position.set(0, 0.3, -1.7);
        sculptureGroup.scale.setScalar(0.74);
      } else {
        sculptureGroup.position.set(2.25, 0.05, 0);
        sculptureGroup.scale.setScalar(1);
      }
    };
    updateLayout();

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress = window.scrollY / maxScroll;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateLayout);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      sculptureGroup.rotation.y = elapsed * 0.24 + pointer.x * 0.48 + scrollProgress * Math.PI * 2.2;
      sculptureGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.25 - pointer.y * 0.3 + scrollProgress * 1.4;
      ringMesh.rotation.z = elapsed * 0.35;
      ring2Mesh.rotation.x = elapsed * -0.22;

      particles.rotation.y = elapsed * 0.035 + pointer.x * 0.08;
      particles.rotation.x = -pointer.y * 0.06 + scrollProgress * 0.5;

      camera.position.y = -scrollProgress * 1.35;
      camera.position.z = 7.5 + Math.sin(scrollProgress * Math.PI) * 1.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateLayout);

      knotGeo.dispose();
      knotMat.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="three-canvas-layer" aria-hidden="true" />;
}
