import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import * as THREE from 'three';
import { FORMATIONS } from '../data/portfolioData';

export interface SculptureHandle {
  setFormation: (idx: number, withBurst?: boolean) => void;
  triggerBurst: (power?: number, hexTint?: number | null) => void;
  setPaused: (paused: boolean) => void;
}

interface SculptureCanvasProps {
  onFormationChange?: (idx: number) => void;
}

export const SculptureCanvas = forwardRef<SculptureHandle, SculptureCanvasProps>(
  ({ onFormationChange }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const activeFormationRef = useRef(0);
    const userPausedRef = useRef(false);
    const triggerBurstFnRef = useRef<(power?: number, hexTint?: number | null) => void>(() => {});
    const onFormationChangeRef = useRef(onFormationChange);
    onFormationChangeRef.current = onFormationChange;

    const lastSwitchTsRef = useRef(0);

    useImperativeHandle(ref, () => ({
      setFormation(idx: number, withBurst = true) {
        const clamped = Math.max(0, Math.min(FORMATIONS.length - 1, idx));
        const now = performance.now();
        const changed = clamped !== activeFormationRef.current;
        activeFormationRef.current = clamped;
        onFormationChangeRef.current?.(clamped);

        if (withBurst && (changed || now - lastSwitchTsRef.current > 350)) {
          lastSwitchTsRef.current = now;
          triggerBurstFnRef.current(0.95, FORMATIONS[clamped].color);
        }
      },
      triggerBurst(power = 1.0, hexTint = null) {
        triggerBurstFnRef.current(power, hexTint);
      },
      setPaused(paused: boolean) {
        userPausedRef.current = paused;
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let rafId: number | null = null;
      let renderer: THREE.WebGLRenderer | null = null;
      let sphereGeo: THREE.SphereGeometry | null = null;
      let sphereMat: THREE.MeshStandardMaterial | null = null;
      let dustGeo: THREE.BufferGeometry | null = null;
      let dustMat: THREE.PointsMaterial | null = null;
      let dustTexture: THREE.CanvasTexture | null = null;
      let shockGeo: THREE.TorusGeometry | null = null;
      let shockMat: THREE.MeshBasicMaterial | null = null;

      let cleanupListeners: (() => void) | null = null;

      try {
        const isMobile = window.innerWidth < 768;
        const COUNT = isMobile ? 320 : 680;

        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          48,
          window.innerWidth / window.innerHeight,
          0.1,
          100
        );
        camera.position.set(0, 0, isMobile ? 10.6 : 9.2);

        scene.add(new THREE.AmbientLight(0x2a3b5e, 1.45));

        const dirKey = new THREE.DirectionalLight(0xf8fafc, 0.72);
        dirKey.position.set(4, 6, 8);
        scene.add(dirKey);

        const pointLights = [
          new THREE.PointLight(0x06b6d4, 2.35, 24),
          new THREE.PointLight(0x3b82f6, 2.25, 24),
          new THREE.PointLight(0xf5c26b, 2.2, 24),
        ];
        pointLights.forEach((pl) => scene.add(pl));

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        sphereGeo = new THREE.SphereGeometry(0.048, isMobile ? 10 : 14, isMobile ? 10 : 14);
        sphereMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          metalness: 0.64,
          roughness: 0.18,
        });

        const instancedMesh = new THREE.InstancedMesh(sphereGeo, sphereMat, COUNT);
        instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

        const jewelPalette = [0x3b82f6, 0x06b6d4, 0x818cf8, 0xf5c26b, 0xe2e8f0];
        const tmpColor = new THREE.Color();
        for (let i = 0; i < COUNT; i++) {
          tmpColor.setHex(jewelPalette[i % jewelPalette.length]);
          instancedMesh.setColorAt(i, tmpColor);
        }
        if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;
        rootGroup.add(instancedMesh);

        // 150 Subtle Starlight Dust Particles
        const DUST_COUNT = 150;
        const dustPositions = new Float32Array(DUST_COUNT * 3);
        for (let i = 0; i < DUST_COUNT; i++) {
          dustPositions[i * 3] = (Math.random() - 0.5) * 18;
          dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
          dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
        }
        dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

        const dotCanvas = document.createElement('canvas');
        dotCanvas.width = 32;
        dotCanvas.height = 32;
        const dctx = dotCanvas.getContext('2d');
        if (dctx) {
          const dGrad = dctx.createRadialGradient(16, 16, 0, 16, 16, 16);
          dGrad.addColorStop(0, 'rgba(248, 250, 252, 0.92)');
          dGrad.addColorStop(0.45, 'rgba(6, 182, 212, 0.35)');
          dGrad.addColorStop(1, 'rgba(6, 8, 14, 0)');
          dctx.fillStyle = dGrad;
          dctx.fillRect(0, 0, 32, 32);
        }

        dustTexture = new THREE.CanvasTexture(dotCanvas);
        dustMat = new THREE.PointsMaterial({
          size: 0.12,
          map: dustTexture,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const dustField = new THREE.Points(dustGeo, dustMat);
        scene.add(dustField);

        // Expanding 3D Shockwave Ring on Burst
        shockGeo = new THREE.TorusGeometry(1.0, 0.022, 12, 72);
        shockMat = new THREE.MeshBasicMaterial({
          color: 0x06b6d4,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const shockRing = new THREE.Mesh(shockGeo, shockMat);
        rootGroup.add(shockRing);

        let shockProgress = 1.0;

        // Pre-compute 6 Unique 3D Formations
        const formationsData = Array.from({ length: 6 }, () => new Float32Array(COUNT * 3));
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        for (let i = 0; i < COUNT; i++) {
          const u = i / COUNT;
          const i3 = i * 3;

          // 01: ORBITAL CORE
          {
            const arr = formationsData[0];
            if (i < COUNT * 0.58) {
              const su = i / (COUNT * 0.58);
              const y = 1 - su * 2;
              const r = Math.sqrt(Math.max(0, 1 - y * y));
              const th = goldenAngle * i;
              const rad = 1.72;
              arr[i3] = Math.cos(th) * r * rad;
              arr[i3 + 1] = y * rad;
              arr[i3 + 2] = Math.sin(th) * r * rad;
            } else if (i < COUNT * 0.8) {
              const a = ((i - COUNT * 0.58) / (COUNT * 0.22)) * Math.PI * 2;
              const R = 2.85;
              arr[i3] = Math.cos(a) * R;
              arr[i3 + 1] = Math.sin(a) * R * Math.sin(0.46);
              arr[i3 + 2] = Math.sin(a) * R * Math.cos(0.46);
            } else {
              const a = ((i - COUNT * 0.8) / (COUNT * 0.2)) * Math.PI * 2;
              const R = 3.45;
              const rx = Math.cos(a) * R;
              const rz = Math.sin(a) * R;
              arr[i3] = rx * Math.cos(0.36) - rz * Math.sin(0.36);
              arr[i3 + 1] = rz * Math.sin(-0.58);
              arr[i3 + 2] = rx * Math.sin(0.36) + rz * Math.cos(0.36);
            }
          }

          // 02: GROWTH HELIX
          {
            const arr = formationsData[1];
            const turns = 3.6;
            const h = (u - 0.5) * 5.8;
            const rad = 1.58 + u * 0.48;
            if (i % 5 === 0) {
              const rungT = ((i / 5) % 10) / 9;
              const ang = u * Math.PI * 2 * turns;
              const x1 = Math.cos(ang) * rad;
              const z1 = Math.sin(ang) * rad;
              arr[i3] = x1 + -2 * x1 * rungT;
              arr[i3 + 1] = h;
              arr[i3 + 2] = z1 + -2 * z1 * rungT;
            } else {
              const strand = i % 2 === 0 ? 0 : Math.PI;
              const ang = u * Math.PI * 2 * turns + strand;
              arr[i3] = Math.cos(ang) * rad;
              arr[i3 + 1] = h;
              arr[i3 + 2] = Math.sin(ang) * rad;
            }
          }

          // 03: EXECUTIVE PRISM
          {
            const arr = formationsData[2];
            const verts = [
              [0, 3.1, 0],
              [0, -3.1, 0],
              [2.5, 0, 0],
              [-2.5, 0, 0],
              [0, 0, 2.5],
              [0, 0, -2.5],
            ];
            const edges = [
              [0, 2],
              [0, 3],
              [0, 4],
              [0, 5],
              [1, 2],
              [1, 3],
              [1, 4],
              [1, 5],
              [2, 4],
              [4, 3],
              [3, 5],
              [5, 2],
            ];
            if (i < COUNT * 0.74) {
              const eIdx = i % edges.length;
              const t =
                (Math.floor(i / edges.length) / Math.ceil((COUNT * 0.74) / edges.length)) % 1;
              const a = verts[edges[eIdx][0]];
              const b = verts[edges[eIdx][1]];
              arr[i3] = a[0] + (b[0] - a[0]) * t;
              arr[i3 + 1] = a[1] + (b[1] - a[1]) * t;
              arr[i3 + 2] = a[2] + (b[2] - a[2]) * t;
            } else {
              const su = (i - COUNT * 0.74) / (COUNT * 0.26);
              const y = 1 - su * 2;
              const r = Math.sqrt(Math.max(0, 1 - y * y));
              const th = goldenAngle * i;
              arr[i3] = Math.cos(th) * r * 1.05;
              arr[i3 + 1] = y * 1.25;
              arr[i3 + 2] = Math.sin(th) * r * 1.05;
            }
          }

          // 04: NEURAL MATRIX
          {
            const arr = formationsData[3];
            const side = Math.ceil(Math.cbrt(COUNT));
            const ix = i % side;
            const iy = Math.floor(i / side) % side;
            const iz = Math.floor(i / (side * side));
            const span = 4.2;
            const step = span / Math.max(1, side - 1);
            arr[i3] = ix * step - span * 0.5;
            arr[i3 + 1] = iy * step - span * 0.5;
            arr[i3 + 2] = iz * step - span * 0.5;
          }

          // 05: PRESTIGE CROWN
          {
            const arr = formationsData[4];
            if (i < COUNT * 0.64) {
              const t = (i / (COUNT * 0.64)) * Math.PI * 2;
              const p = 3;
              const q = 2;
              const r = 1.9 + 0.55 * Math.cos(q * t);
              arr[i3] = r * Math.cos(p * t);
              arr[i3 + 1] = 0.65 * Math.sin(q * t) + 0.2;
              arr[i3 + 2] = r * Math.sin(p * t);
            } else {
              const a = ((i - COUNT * 0.64) / (COUNT * 0.36)) * Math.PI * 2;
              const peaks = 6;
              arr[i3] = Math.cos(a) * 2.85;
              arr[i3 + 1] = -1.05 + Math.abs(Math.sin(a * peaks * 0.5)) * 1.55;
              arr[i3 + 2] = Math.sin(a) * 2.85;
            }
          }

          // 06: SIGNAL BEACON
          {
            const arr = formationsData[5];
            const rings = 5;
            const rIdx = i % rings;
            const t = (Math.floor(i / rings) / Math.ceil(COUNT / rings)) * Math.PI * 2;
            const majorR = 0.85 + rIdx * 0.72;
            const minorR = 0.1 + rIdx * 0.02;
            arr[i3] = (majorR + minorR * Math.cos(t * 6)) * Math.cos(t);
            arr[i3 + 1] = (majorR + minorR * Math.cos(t * 6)) * Math.sin(t);
            arr[i3 + 2] = minorR * Math.sin(t * 6) + (rIdx - 2) * 0.32;
          }
        }

        const px = new Float32Array(COUNT);
        const py = new Float32Array(COUNT);
        const pz = new Float32Array(COUNT);
        const vx = new Float32Array(COUNT);
        const vy = new Float32Array(COUNT);
        const vz = new Float32Array(COUNT);
        const baseScale = new Float32Array(COUNT);
        const phases = new Float32Array(COUNT);

        for (let i = 0; i < COUNT; i++) {
          px[i] = formationsData[0][i * 3];
          py[i] = formationsData[0][i * 3 + 1];
          pz[i] = formationsData[0][i * 3 + 2];
          baseScale[i] = 0.72 + (i % 7) * 0.09;
          phases[i] = Math.random() * Math.PI * 2;
        }

        const pointerNDC = { x: 99, y: 99, active: false };
        const pointerWorld = new THREE.Vector3();
        const rayVec = new THREE.Vector3();
        const rayDir = new THREE.Vector3();
        const localPointer = new THREE.Vector3();
        const dummy = new THREE.Object3D();

        const onPointerUpdate = (clientX: number, clientY: number) => {
          pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
          pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
          pointerNDC.active = true;
        };

        const handlePointerMove = (e: PointerEvent) => onPointerUpdate(e.clientX, e.clientY);
        const handleTouchMove = (e: TouchEvent) => {
          if (e.touches && e.touches[0]) {
            onPointerUpdate(e.touches[0].clientX, e.touches[0].clientY);
          }
        };
        const handlePointerLeave = () => {
          pointerNDC.active = false;
        };

        const onResize = () => {
          if (!renderer) return;
          const w = window.innerWidth;
          const h = window.innerHeight;
          camera.aspect = w / h;
          camera.position.z = w < 768 ? 10.6 : 9.2;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
          renderer.setSize(w, h);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        window.addEventListener('pointerleave', handlePointerLeave);
        window.addEventListener('resize', onResize);

        cleanupListeners = () => {
          window.removeEventListener('pointermove', handlePointerMove);
          window.removeEventListener('touchmove', handleTouchMove);
          window.removeEventListener('pointerleave', handlePointerLeave);
          window.removeEventListener('resize', onResize);
        };

        triggerBurstFnRef.current = (power = 1.0, hexTint = null) => {
          if (prefersReducedMotion || !shockMat) return;
          const col = hexTint ?? FORMATIONS[activeFormationRef.current].color;
          shockMat.color.setHex(col);
          shockRing.rotation.set(
            (Math.random() - 0.5) * 0.55,
            (Math.random() - 0.5) * 0.55,
            0
          );
          shockProgress = 0.0;

          for (let i = 0; i < COUNT; i++) {
            const x = px[i];
            const y = py[i];
            const z = pz[i];
            const len = Math.sqrt(x * x + y * y + z * z) || 0.001;
            const speed = (6.2 + (i % 9) * 0.52) * power;
            vx[i] += (x / len) * speed + (-z / len) * speed * 0.36;
            vy[i] += (y / len) * speed + (i % 2 === 0 ? 1 : -1) * 1.05 * power;
            vz[i] += (z / len) * speed + (x / len) * speed * 0.36;
          }
        };

        const applyMatrices = (timeSec: number) => {
          for (let i = 0; i < COUNT; i++) {
            dummy.position.set(px[i], py[i], pz[i]);
            const s = baseScale[i] * (0.93 + 0.13 * Math.sin(timeSec * 2.0 + phases[i]));
            dummy.scale.setScalar(s);
            dummy.updateMatrix();
            instancedMesh.setMatrixAt(i, dummy.matrix);
          }
          instancedMesh.instanceMatrix.needsUpdate = true;
        };

        rootGroup.position.x = window.innerWidth >= 1024 ? 1.5 : 0;
        applyMatrices(0);
        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          let prevTime = performance.now();
          const animate = (now: number) => {
            rafId = requestAnimationFrame(animate);
            if (document.hidden || userPausedRef.current || !renderer || !shockMat) {
              prevTime = now;
              return;
            }

            const dt = Math.min((now - prevTime) / 1000, 0.045);
            prevTime = now;
            const t = now * 0.001;

            const desiredX =
              window.innerWidth >= 1024 ? (activeFormationRef.current === 0 ? 1.5 : 0.2) : 0;
            rootGroup.position.x += (desiredX - rootGroup.position.x) * Math.min(1, dt * 3.5);

            rootGroup.rotation.y += dt * 0.23;
            rootGroup.rotation.x = Math.sin(t * 0.34) * 0.14;

            pointLights[0].position.set(Math.cos(t * 0.68) * 6.4, Math.sin(t * 0.48) * 4.4, 4.5);
            pointLights[1].position.set(Math.sin(t * 0.58) * -6.0, Math.cos(t * 0.44) * 4.2, 3.8);
            pointLights[2].position.set(
              Math.cos(t * 0.52 + 2.2) * 5.8,
              Math.sin(t * 0.62) * -4.2,
              5.0
            );

            dustField.rotation.y = t * 0.022;

            if (shockProgress < 1.0) {
              shockProgress = Math.min(1.0, shockProgress + dt * 2.25);
              const easeOut = 1 - Math.pow(1 - shockProgress, 3);
              shockRing.scale.setScalar(0.35 + easeOut * 6.8);
              shockMat.opacity = (1 - shockProgress) * 0.85;
            } else {
              shockMat.opacity = 0;
            }

            let hasPtr = false;
            if (pointerNDC.active) {
              rayVec.set(pointerNDC.x, pointerNDC.y, 0.5).unproject(camera);
              rayDir.copy(rayVec).sub(camera.position).normalize();
              const dist = -camera.position.z / (rayDir.z || -1);
              pointerWorld.copy(camera.position).add(rayDir.multiplyScalar(dist));
              localPointer.copy(pointerWorld);
              rootGroup.worldToLocal(localPointer);
              hasPtr = true;
            }

            const targetArr = formationsData[activeFormationRef.current];
            const stiffness = 24.5;
            const damping = Math.pow(0.79, dt * 60);
            const repSq = 2.45 * 2.45;

            for (let i = 0; i < COUNT; i++) {
              const i3 = i * 3;
              vx[i] += (targetArr[i3] - px[i]) * stiffness * dt;
              vy[i] += (targetArr[i3 + 1] - py[i]) * stiffness * dt;
              vz[i] += (targetArr[i3 + 2] - pz[i]) * stiffness * dt;

              if (hasPtr) {
                const dx = px[i] - localPointer.x;
                const dy = py[i] - localPointer.y;
                const dz = pz[i] - localPointer.z;
                const dSq = dx * dx + dy * dy + dz * dz;
                if (dSq < repSq && dSq > 0.0001) {
                  const d = Math.sqrt(dSq);
                  const force = (1 - d / 2.45) * 26.0 * dt;
                  vx[i] += (dx / d) * force + (-dy / d) * force * 0.42;
                  vy[i] += (dy / d) * force + (dx / d) * force * 0.42;
                  vz[i] += (dz / d) * force * 0.8;
                }
              }

              vx[i] *= damping;
              vy[i] *= damping;
              vz[i] *= damping;

              px[i] += vx[i] * dt;
              py[i] += vy[i] * dt;
              pz[i] += vz[i] * dt;
            }

            applyMatrices(t);
            renderer.render(scene, camera);
          };

          rafId = requestAnimationFrame(animate);
        }
      } catch {
        canvas.style.display = 'none';
      }

      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        cleanupListeners?.();
        triggerBurstFnRef.current = () => {};
        sphereGeo?.dispose();
        sphereMat?.dispose();
        dustGeo?.dispose();
        dustMat?.dispose();
        dustTexture?.dispose();
        shockGeo?.dispose();
        shockMat?.dispose();
        renderer?.dispose();
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        id="bg-webgl"
        className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-75"
        aria-hidden="true"
      />
    );
  }
);

SculptureCanvas.displayName = 'SculptureCanvas';

export default SculptureCanvas;
