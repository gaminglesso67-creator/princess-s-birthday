"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface BirthdayCakeCanvasProps {
  candlesLit: boolean;
  candleCount: number;
  onCakeClick: () => void;
}

export function BirthdayCakeCanvas({
  candlesLit,
  candleCount,
  onCakeClick,
}: BirthdayCakeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const litRef = useRef(candlesLit);

  useEffect(() => {
    litRef.current = candlesLit;
  }, [candlesLit]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 2.25, 6.2);
    camera.lookAt(0, 0.45, 0);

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

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.55;

    // Intimate evening lighting
    scene.add(new THREE.AmbientLight(0x4b3f39, 1.15));

    const moonRim = new THREE.DirectionalLight(0xcfd8ea, 0.85);
    moonRim.position.set(-4, 5, -4);
    scene.add(moonRim);

    const warmFill = new THREE.DirectionalLight(0xf6cfa0, 0.7);
    warmFill.position.set(3, 3, 4);
    scene.add(warmFill);

    // Dynamic candlelight glow above the cake
    const candleGlow = new THREE.PointLight(0xffb552, 5.2, 12, 1.6);
    candleGlow.position.set(0, 2.05, 0.25);
    scene.add(candleGlow);

    const cakeRoot = new THREE.Group();
    scene.add(cakeRoot);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a94e,
      metalness: 0.82,
      roughness: 0.24,
    });

    const creamFrostingMat = new THREE.MeshStandardMaterial({
      color: 0xf6eee2,
      roughness: 0.55,
      metalness: 0.04,
    });

    const blushFrostingMat = new THREE.MeshStandardMaterial({
      color: 0xd99b88,
      roughness: 0.48,
      metalness: 0.06,
    });

    const waxMat = new THREE.MeshStandardMaterial({
      color: 0xfff8ed,
      roughness: 0.35,
      metalness: 0.02,
    });

    // Gold pedestal stand
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 1.68, 0.1, 64),
      goldMat
    );
    plate.position.y = -0.58;
    cakeRoot.add(plate);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.38, 0.58, 32),
      goldMat
    );
    stem.position.y = -0.9;
    cakeRoot.add(stem);

    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.85, 0.1, 48),
      goldMat
    );
    foot.position.y = -1.2;
    cakeRoot.add(foot);

    // Bottom tier
    const bottomTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.36, 1.38, 0.92, 64),
      creamFrostingMat
    );
    bottomTier.position.y = -0.06;
    cakeRoot.add(bottomTier);

    // Bottom pearl piping ring
    const pearlGeo = new THREE.SphereGeometry(0.065, 14, 14);
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const bead = new THREE.Mesh(pearlGeo, blushFrostingMat);
      bead.position.set(Math.cos(a) * 1.36, -0.48, Math.sin(a) * 1.36);
      cakeRoot.add(bead);
    }

    // Top tier
    const topTier = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.98, 0.72, 64),
      creamFrostingMat
    );
    topTier.position.y = 0.76;
    cakeRoot.add(topTier);

    // Delicate gold rim & blush pearls on top tier
    const topRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.022, 16, 72),
      goldMat
    );
    topRim.rotation.x = Math.PI / 2;
    topRim.position.y = 0.42;
    cakeRoot.add(topRim);

    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const bead = new THREE.Mesh(pearlGeo, goldMat);
      bead.scale.setScalar(0.72);
      bead.position.set(Math.cos(a) * 0.92, 1.12, Math.sin(a) * 0.92);
      cakeRoot.add(bead);
    }

    // Candles + Flames + Smoke puffs
    const count = Math.max(3, Math.min(candleCount, 7));
    const flames: {
      outer: THREE.Mesh;
      inner: THREE.Mesh;
      phase: number;
    }[] = [];
    const smokes: {
      mesh: THREE.Mesh;
      baseX: number;
      baseZ: number;
      phase: number;
    }[] = [];

    const candleGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.62, 18);
    const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.08, 8);
    const wickMat = new THREE.MeshBasicMaterial({ color: 0x2b2420 });
    const outerFlameGeo = new THREE.ConeGeometry(0.058, 0.22, 16);
    const innerFlameGeo = new THREE.ConeGeometry(0.028, 0.12, 14);
    const smokeGeo = new THREE.SphereGeometry(0.05, 12, 12);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = i === 0 && count % 2 === 1 ? 0 : 0.48;
      const cx = radius === 0 ? 0 : Math.cos(angle) * radius;
      const cz = radius === 0 ? 0 : Math.sin(angle) * radius;

      const candle = new THREE.Mesh(candleGeo, waxMat);
      candle.position.set(cx, 1.42, cz);
      cakeRoot.add(candle);

      const wick = new THREE.Mesh(wickGeo, wickMat);
      wick.position.set(cx, 1.76, cz);
      cakeRoot.add(wick);

      const outerFlame = new THREE.Mesh(
        outerFlameGeo,
        new THREE.MeshBasicMaterial({
          color: 0xffa63a,
          transparent: true,
          opacity: 0.92,
        })
      );
      outerFlame.position.set(cx, 1.9, cz);
      cakeRoot.add(outerFlame);

      const innerFlame = new THREE.Mesh(
        innerFlameGeo,
        new THREE.MeshBasicMaterial({
          color: 0xfff3c4,
          transparent: true,
          opacity: 0.98,
        })
      );
      innerFlame.position.set(cx, 1.87, cz);
      cakeRoot.add(innerFlame);

      flames.push({ outer: outerFlame, inner: innerFlame, phase: i * 1.37 });

      // 2 smoke wisps per candle
      for (let s = 0; s < 2; s++) {
        const smoke = new THREE.Mesh(
          smokeGeo,
          new THREE.MeshBasicMaterial({
            color: 0xd8cec2,
            transparent: true,
            opacity: 0,
          })
        );
        smoke.position.set(cx, 1.82, cz);
        cakeRoot.add(smoke);
        smokes.push({
          mesh: smoke,
          baseX: cx,
          baseZ: cz,
          phase: i * 0.7 + s * 1.2,
        });
      }
    }

    // Floating warm evening motes
    const moteGeo = new THREE.SphereGeometry(0.022, 10, 10);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xf5d799,
      transparent: true,
      opacity: 0.65,
    });
    const motes: { mesh: THREE.Mesh; radius: number; y: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(moteGeo, moteMat);
      const radius = 1.65 + (i % 6) * 0.28;
      const y = -0.3 + (i % 8) * 0.36;
      scene.add(m);
      motes.push({
        mesh: m,
        radius,
        y,
        speed: 0.14 + (i % 5) * 0.04,
        phase: (i / 24) * Math.PI * 2,
      });
    }

    // Gentle pointer orbit
    let pointerX = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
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
    let flameFactor = 1;
    let smokeTime = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      const targetLit = litRef.current ? 1 : 0;
      flameFactor += (targetLit - flameFactor) * 0.12;

      if (!litRef.current) {
        smokeTime = Math.min(smokeTime + dt, 4.5);
      } else {
        smokeTime = 0;
      }

      cakeRoot.rotation.y = t * 0.16 + pointerX * 0.35;

      // Flickering candlelight
      const flicker =
        1 + Math.sin(t * 14) * 0.08 + Math.cos(t * 23) * 0.05;
      candleGlow.intensity = flameFactor * 5.2 * flicker;

      for (const f of flames) {
        const localFlicker =
          1 + Math.sin(t * 15 + f.phase) * 0.12 + Math.cos(t * 27 + f.phase) * 0.06;
        const s = Math.max(0.001, flameFactor * localFlicker);
        f.outer.scale.set(s, s * (1 + Math.sin(t * 18 + f.phase) * 0.1), s);
        f.inner.scale.set(s, s, s);
        f.outer.visible = flameFactor > 0.03;
        f.inner.visible = flameFactor > 0.03;
      }

      // Soft rising smoke wisps right after candles are blown out
      for (const sm of smokes) {
        if (smokeTime > 0 && smokeTime < 4.2) {
          const cycle = (smokeTime * 0.65 + sm.phase * 0.25) % 1.4;
          const progress = cycle / 1.4;
          sm.mesh.position.set(
            sm.baseX + Math.sin(t * 2.4 + sm.phase) * 0.12 * progress,
            1.8 + progress * 1.05,
            sm.baseZ + Math.cos(t * 2 + sm.phase) * 0.08 * progress
          );
          const scale = 0.6 + progress * 1.7;
          sm.mesh.scale.setScalar(scale);
          const fadeWindow = Math.max(0, 1 - smokeTime / 4.2);
          const op = Math.sin(progress * Math.PI) * 0.32 * fadeWindow;
          (sm.mesh.material as THREE.MeshBasicMaterial).opacity = op;
        } else {
          (sm.mesh.material as THREE.MeshBasicMaterial).opacity = 0;
        }
      }

      for (const m of motes) {
        const a = t * m.speed + m.phase;
        m.mesh.position.set(
          Math.cos(a) * m.radius,
          m.y + Math.sin(t * 0.8 + m.phase) * 0.15,
          Math.sin(a) * m.radius
        );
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
  }, [candleCount]);

  return (
    <div
      ref={containerRef}
      onClick={onCakeClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCakeClick();
        }
      }}
      aria-label={candlesLit ? "Blow out the birthday candles" : "Relight the birthday candles"}
      className="w-full h-full cursor-pointer focus:outline-none"
    />
  );
}
