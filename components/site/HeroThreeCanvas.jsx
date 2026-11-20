"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroThreeCanvas() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cleanupScene = null;
    let cancelled = false;

    const initWebGL = () => {
      if (cancelled) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 11.5);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Core geodesic wireframe sphere (Enterprise Architecture Core)
      const coreGeo = new THREE.IcosahedronGeometry(2.35, 2);
      const coreMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#34d399"),
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(coreMesh);

      // 2. Inner glowing lattice shell
      const innerGeo = new THREE.IcosahedronGeometry(1.45, 1);
      const innerMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#38bdf8"),
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      rootGroup.add(innerMesh);

      // 3. Orbital data rings
      const ring1Geo = new THREE.TorusGeometry(3.4, 0.012, 12, 96);
      const ring1Mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#34d399"),
        transparent: true,
        opacity: 0.28,
      });
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI / 2.6;
      ring1.rotation.y = Math.PI / 8;
      rootGroup.add(ring1);

      const ring2Geo = new THREE.TorusGeometry(4.15, 0.01, 12, 96);
      const ring2Mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#818cf8"),
        transparent: true,
        opacity: 0.22,
      });
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI / 3.1;
      ring2.rotation.z = Math.PI / 5;
      rootGroup.add(ring2);

      // 4. Neural compute particle field
      const particleCount = 180;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const palette = [
        new THREE.Color("#34d399"),
        new THREE.Color("#38bdf8"),
        new THREE.Color("#818cf8"),
      ];

      for (let i = 0; i < particleCount; i++) {
        const r = 2.6 + Math.random() * 4.8;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
        positions[i * 3 + 2] = r * Math.cos(phi);

        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const particlesGeo = new THREE.BufferGeometry();
      particlesGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const particlesMat = new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
      });

      const particles = new THREE.Points(particlesGeo, particlesMat);
      rootGroup.add(particles);

      if (!prefersReducedMotion) {
        rootGroup.scale.set(0.84, 0.84, 0.84);
        gsap.to(rootGroup.scale, {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.4,
          ease: "power3.out",
        });
      }

      let cachedWidth = window.innerWidth;
      let cachedHeight = window.innerHeight;

      function updateSize() {
        if (!wrapper) return;
        const width = wrapper.clientWidth || window.innerWidth;
        const height = wrapper.clientHeight || 720;
        cachedWidth = window.innerWidth || width;
        cachedHeight = window.innerHeight || height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      }

      updateSize();
      const resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(wrapper);

      // Zero-allocation GSAP quickTo setters for smooth INP-friendly pointer tracking
      const targetTilt = { x: 0, y: 0 };
      const quickTiltX = gsap.quickTo(targetTilt, "x", {
        duration: 0.85,
        ease: "power2.out",
      });
      const quickTiltY = gsap.quickTo(targetTilt, "y", {
        duration: 0.85,
        ease: "power2.out",
      });

      function onPointerMove(e) {
        if (prefersReducedMotion || e.pointerType === "touch") return;
        const nx = (e.clientX / cachedWidth - 0.5) * 2;
        const ny = (e.clientY / cachedHeight - 0.5) * 2;
        quickTiltX(ny * 0.26);
        quickTiltY(nx * 0.34);
      }

      window.addEventListener("pointermove", onPointerMove, { passive: true });

      let rafId = 0;
      let isRunning = false;

      function renderFrame(time) {
        if (!isRunning) return;
        const t = time * 0.001;

        if (!prefersReducedMotion) {
          coreMesh.rotation.y = t * 0.16 + targetTilt.y;
          coreMesh.rotation.x = t * 0.09 + targetTilt.x;

          innerMesh.rotation.y = -t * 0.24 + targetTilt.y * 0.6;
          innerMesh.rotation.z = t * 0.14;

          ring1.rotation.z = t * 0.22;
          ring2.rotation.y = -t * 0.18;

          particles.rotation.y = t * 0.06 + targetTilt.y * 0.4;
          particles.rotation.x = targetTilt.x * 0.35;
        }

        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      }

      function startSimulation() {
        if (isRunning) return;
        isRunning = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }

      function stopSimulation() {
        isRunning = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }

      function onContentVisibilityChange(event) {
        if (event.skipped) {
          stopSimulation();
        } else {
          startSimulation();
        }
      }

      wrapper.addEventListener(
        "contentvisibilityautostatechange",
        onContentVisibilityChange
      );

      let io;
      const isContentVisibilitySupported =
        "contentVisibility" in document.documentElement.style;

      if (!isContentVisibilitySupported && "IntersectionObserver" in window) {
        io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) startSimulation();
              else stopSimulation();
            }
          },
          { rootMargin: "200px" }
        );
        io.observe(wrapper);
      }

      function onVisibilityChange() {
        if (document.hidden) stopSimulation();
        else startSimulation();
      }

      document.addEventListener("visibilitychange", onVisibilityChange);
      startSimulation();

      cleanupScene = () => {
        stopSimulation();
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        wrapper.removeEventListener(
          "contentvisibilityautostatechange",
          onContentVisibilityChange
        );
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (io) io.disconnect();

        coreGeo.dispose();
        coreMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ring1Geo.dispose();
        ring1Mat.dispose();
        ring2Geo.dispose();
        ring2Mat.dispose();
        particlesGeo.dispose();
        particlesMat.dispose();
        renderer.dispose();
      };
    };

    // Defer WebGL buffer initialization until after initial LCP paint
    const idleId =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(initWebGL, { timeout: 300 })
        : window.setTimeout(initWebGL, 32);

    return () => {
      cancelled = true;
      if ("cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      if (cleanupScene) cleanupScene();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="hero-webgl-stage pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full opacity-80" />
    </div>
  );
}
