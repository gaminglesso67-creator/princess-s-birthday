"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface CrownSculptureCanvasProps {
  scrollProgress: number;
}

export function CrownSculptureCanvas({
  scrollProgress,
}: CrownSculptureCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Real studio PBR environment map for authentic metallic & crystal reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.85;

    // Warm studio lighting (no harsh neon, purely golden-hour editorial)
    const ambient = new THREE.AmbientLight(0xfff6e8, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe6b8, 2.6);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5a88c, 1.45);
    rimLight.position.set(-5, 2, -3);
    scene.add(rimLight);

    const bottomFill = new THREE.PointLight(0xf6d594, 1.1, 14);
    bottomFill.position.set(0, -3.5, 2.5);
    scene.add(bottomFill);

    // Sculpted heirloom centerpiece group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const brushedGold = new THREE.MeshStandardMaterial({
      color: 0xd4a94e,
      metalness: 0.78,
      roughness: 0.24,
    });

    const champagneGold = new THREE.MeshStandardMaterial({
      color: 0xe8cc8e,
      metalness: 0.65,
      roughness: 0.3,
    });

    const pearlMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfffaf2,
      metalness: 0.05,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });

    const blushCrystal = new THREE.MeshPhysicalMaterial({
      color: 0xd99078,
      metalness: 0.15,
      roughness: 0.12,
      transmission: 0.35,
      thickness: 0.8,
      clearcoat: 0.9,
    });

    // Outer delicate armillary / celestial ring
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.022, 24, 128),
      brushedGold
    );
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.12;
    sculpture.add(outerRing);

    // Secondary counter-tilted filigree ring
    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.018, 20, 120),
      champagneGold
    );
    midRing.rotation.x = -Math.PI * 0.28;
    midRing.rotation.z = Math.PI * 0.18;
    sculpture.add(midRing);

    // Sculpted royal tiara/crown band floating at the heart
    const crownGroup = new THREE.Group();
    const crownBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.045, 24, 96),
      brushedGold
    );
    crownBand.rotation.x = Math.PI / 2;
    crownBand.position.y = -0.22;
    crownGroup.add(crownBand);

    // Crown arches & pearl tips (7 graceful spires)
    const spireCount = 7;
    const pearlGeo = new THREE.SphereGeometry(0.085, 24, 24);
    for (let i = 0; i < spireCount; i++) {
      const angle = (i / spireCount) * Math.PI * 2;
      const isCenter = i === 0;
      const heightVal = isCenter ? 0.68 : i === 1 || i === spireCount - 1 ? 0.52 : 0.4;
      const radius = 0.86;

      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(0.075, heightVal, 6),
        brushedGold
      );
      spire.position.set(
        Math.cos(angle) * radius,
        -0.22 + heightVal / 2,
        Math.sin(angle) * radius
      );
      crownGroup.add(spire);

      const pearl = new THREE.Mesh(
        pearlGeo,
        isCenter ? blushCrystal : pearlMaterial
      );
      pearl.scale.setScalar(isCenter ? 1.25 : 0.9);
      pearl.position.set(
        Math.cos(angle) * radius,
        -0.22 + heightVal + 0.06,
        Math.sin(angle) * radius
      );
      crownGroup.add(pearl);
    }

    // Central faceted floating gem inside the crown
    const heartGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      blushCrystal
    );
    heartGem.position.y = 0.08;
    crownGroup.add(heartGem);

    crownGroup.rotation.x = 0.22;
    sculpture.add(crownGroup);

    // Orbiting pearls & golden motes
    const moteGroup = new THREE.Group();
    const moteGeo = new THREE.SphereGeometry(0.035, 16, 16);
    const motes: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];

    for (let i = 0; i < 18; i++) {
      const mesh = new THREE.Mesh(
        moteGeo,
        i % 3 === 0 ? brushedGold : pearlMaterial
      );
      const scale = 0.45 + (i % 4) * 0.25;
      mesh.scale.setScalar(scale);
      const radius = 1.55 + (i % 5) * 0.22;
      const speed = 0.22 + (i % 4) * 0.08;
      const offset = (i / 18) * Math.PI * 2;
      const yAmp = 0.25 + (i % 3) * 0.22;
      moteGroup.add(mesh);
      motes.push({ mesh, radius, speed, offset, yAmp });
    }
    sculpture.add(moteGroup);

    // Mouse parallax tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointer.x = nx * 0.35;
      targetPointer.y = ny * 0.25;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Pause rendering when scrolled out of view to keep GPU cool
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const s = scrollRef.current;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      // Gentle float & scroll-linked rotation
      sculpture.position.y = Math.sin(t * 0.9) * 0.12 - s * 0.7;
      sculpture.rotation.y = t * 0.18 + currentPointer.x + s * 1.4;
      sculpture.rotation.x = currentPointer.y * 0.6 + s * 0.35;

      const scaleVal = Math.max(0.75, 1 - s * 0.22);
      sculpture.scale.setScalar(scaleVal);

      outerRing.rotation.z = t * 0.16;
      midRing.rotation.y = -t * 0.22;
      heartGem.rotation.y = -t * 0.55;
      heartGem.position.y = 0.08 + Math.sin(t * 1.6) * 0.06;

      for (const m of motes) {
        const a = t * m.speed + m.offset;
        m.mesh.position.set(
          Math.cos(a) * m.radius,
          Math.sin(a * 1.4) * m.yAmp,
          Math.sin(a) * m.radius
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      io.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative"
      aria-label="Interactive 3D golden keepsake sculpture"
    />
  );
}
