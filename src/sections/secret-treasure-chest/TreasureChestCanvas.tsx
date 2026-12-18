"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface TreasureChestCanvasProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function TreasureChestCanvas({
  isOpen,
  onToggle,
}: TreasureChestCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(isOpen);

  useEffect(() => {
    openRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.55, 5.4);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.78;

    scene.add(new THREE.AmbientLight(0xfff5e4, 1.35));

    const key = new THREE.DirectionalLight(0xffe9c2, 2.3);
    key.position.set(4, 6, 4);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xe5b19b, 1.1);
    fill.position.set(-4, 2, -2);
    scene.add(fill);

    const innerGlow = new THREE.PointLight(0xffcf70, 0, 8);
    innerGlow.position.set(0, 0.45, 0);
    scene.add(innerGlow);

    const root = new THREE.Group();
    scene.add(root);

    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x5c3e2e,
      roughness: 0.48,
      metalness: 0.08,
    });

    const velvetMat = new THREE.MeshStandardMaterial({
      color: 0x8f3d35,
      roughness: 0.85,
      metalness: 0.02,
    });

    const goldBrassMat = new THREE.MeshStandardMaterial({
      color: 0xd4a94e,
      roughness: 0.25,
      metalness: 0.82,
    });

    // Chest base body
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 1.04, 1.36),
      walnutMat
    );
    base.position.y = -0.2;
    root.add(base);

    // Velvet interior cushion
    const cushion = new THREE.Mesh(
      new THREE.BoxGeometry(1.76, 0.14, 1.2),
      velvetMat
    );
    cushion.position.y = 0.28;
    root.add(cushion);

    // Brass straps on base
    [-0.68, 0.68].forEach((xPos) => {
      const strap = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 1.07, 1.4),
        goldBrassMat
      );
      strap.position.set(xPos, -0.2, 0);
      root.add(strap);
    });

    // Brass lock plate on front
    const lockPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.3, 0.08),
      goldBrassMat
    );
    lockPlate.position.set(0, 0.22, 0.69);
    root.add(lockPlate);

    // Hinged lid group (pivots from the back edge)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.32, -0.68);
    root.add(lidPivot);

    const lidTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 1.92, 32, 1, false, 0, Math.PI),
      walnutMat
    );
    lidTop.rotation.z = Math.PI / 2;
    lidTop.position.set(0, 0, 0.68);
    lidPivot.add(lidTop);

    [-0.68, 0.68].forEach((xPos) => {
      const lidStrap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.7, 0.7, 0.15, 32, 1, false, 0, Math.PI),
        goldBrassMat
      );
      lidStrap.rotation.z = Math.PI / 2;
      lidStrap.position.set(xPos, 0, 0.68);
      lidPivot.add(lidStrap);
    });

    // Golden rising sparkles when unlocked
    const sparkleCount = 26;
    const sparkleGeo = new THREE.OctahedronGeometry(0.055, 0);
    const sparkles: {
      mesh: THREE.Mesh;
      angle: number;
      radius: number;
      speed: number;
      phase: number;
      height: number;
    }[] = [];

    for (let i = 0; i < sparkleCount; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xf6d594 : 0xd4a94e,
        emissive: 0xc49a45,
        emissiveIntensity: 0.55,
        roughness: 0.2,
        metalness: 0.85,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(sparkleGeo, mat);
      root.add(mesh);
      sparkles.push({
        mesh,
        angle: (i / sparkleCount) * Math.PI * 2,
        radius: 0.22 + (i % 5) * 0.15,
        speed: 0.65 + (i % 4) * 0.22,
        phase: (i / sparkleCount) * Math.PI * 2,
        height: 0.95 + (i % 6) * 0.24,
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let openProgress = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const targetOpen = openRef.current ? 1 : 0;
      openProgress += (targetOpen - openProgress) * 0.08;

      root.position.y = Math.sin(t * 1.1) * 0.07;
      root.rotation.y = Math.sin(t * 0.45) * 0.32 + pointerX * 0.35;
      root.rotation.x = pointerY * 0.12;

      lidPivot.rotation.x = -openProgress * 1.18;
      innerGlow.intensity = openProgress * 4.2;

      for (const s of sparkles) {
        const lift = ((t * s.speed + s.phase) % 1.8) / 1.8;
        const spread = s.radius * (0.4 + lift * 1.35);
        const angle = s.angle + t * 0.55;
        s.mesh.position.set(
          Math.cos(angle) * spread,
          0.32 + lift * s.height * openProgress,
          Math.sin(angle) * spread * 0.7
        );
        s.mesh.rotation.x = t * 1.8;
        s.mesh.rotation.y = t * 1.4;
        const fade = Math.sin(lift * Math.PI) * openProgress;
        s.mesh.scale.setScalar(Math.max(0.01, fade * 1.05));
        (s.mesh.material as THREE.MeshStandardMaterial).opacity = fade;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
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
      onClick={onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      aria-label={isOpen ? "Close treasure chest" : "Unlock secret treasure chest"}
      className="w-full h-full cursor-pointer focus:outline-none"
    />
  );
}
