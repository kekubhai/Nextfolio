"use client";

import { useEffect, useRef } from "react";

type Props = {
  word?: string;
  className?: string;
  /** called with false when WebGL is unavailable so the page can show a fallback */
  onStatus?: (ok: boolean) => void;
  /** increment to rebuild/drop the letters again */
  resetSignal?: number;
};

const COLORS = ["#FF4A1C", "#C8F031", "#FF9EC7", "#FFB000", "#B79CFF", "#FF4A1C", "#C8F031", "#FF9EC7"];

/**
 * A little physics playground: the word is made of chunky 3D letters that
 * fall onto an invisible floor. The pointer is a (kinematic) ball that shoves
 * them around; a click/tap sets off a small blast. three.js + cannon-es are
 * loaded lazily so the page's HTML paints first.
 */
export default function ToyBox({ word = "ANIRBAN", className, onStatus, resetSignal = 0 }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const firstReset = useRef(true);

  useEffect(() => {
    if (firstReset.current) {
      firstReset.current = false;
      return;
    }
    resetRef.current();
  }, [resetSignal]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      // WebGL check before pulling ~600kb of 3D code
      try {
        const test = document.createElement("canvas");
        const gl = test.getContext("webgl2") || test.getContext("webgl");
        if (!gl) throw new Error("no webgl");
      } catch {
        onStatus?.(false);
        return;
      }

      const [THREE, CANNON, { FontLoader }, { TextGeometry }] = await Promise.all([
        import("three"),
        import("cannon-es"),
        import("three/examples/jsm/loaders/FontLoader.js"),
        import("three/examples/jsm/geometries/TextGeometry.js"),
      ]);
      const fontJson = await fetch("/fonts/bricolage-800.typeface.json").then((r) => r.json());
      if (disposed) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const font = new FontLoader().parse(fontJson);

      // ---------- renderer / scene ----------
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.touchAction = "pan-y";
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

      scene.add(new THREE.HemisphereLight(0xfff6e8, 0x8a6f5a, 1.6));
      const sun = new THREE.DirectionalLight(0xffffff, 2.6);
      sun.position.set(-6, 14, 9);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.left = -14;
      sun.shadow.camera.right = 14;
      sun.shadow.camera.top = 10;
      sun.shadow.camera.bottom = -10;
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 40;
      sun.shadow.radius = 6;
      sun.shadow.bias = -0.0005;
      scene.add(sun);
      const rim = new THREE.DirectionalLight(0xffd2b8, 0.9);
      rim.position.set(8, 5, -6);
      scene.add(rim);

      const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(80, 80),
        new THREE.ShadowMaterial({ opacity: 0.16, color: 0x2a1a10 })
      );
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.receiveShadow = true;
      scene.add(floorMesh);

      // ---------- physics ----------
      const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -32, 0) });
      world.allowSleep = true;
      world.broadphase = new CANNON.SAPBroadphase(world);
      const toyMat = new CANNON.Material("toy");
      const floorMat = new CANNON.Material("floor");
      world.addContactMaterial(new CANNON.ContactMaterial(toyMat, floorMat, { friction: 0.35, restitution: 0.25 }));
      world.addContactMaterial(new CANNON.ContactMaterial(toyMat, toyMat, { friction: 0.3, restitution: 0.2 }));

      const floorBody = new CANNON.Body({ mass: 0, material: floorMat, shape: new CANNON.Plane() });
      floorBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
      world.addBody(floorBody);

      // invisible walls, repositioned on resize to match the visible area
      const walls = [0, 1, 2, 3].map(() => {
        const b = new CANNON.Body({ mass: 0, material: floorMat, shape: new CANNON.Plane() });
        world.addBody(b);
        return b;
      });

      // ---------- toys ----------
      type Toy = { mesh: import("three").Mesh; body: import("cannon-es").Body; home: import("cannon-es").Vec3 };
      const toys: Toy[] = [];
      const SIZE = 1.6;
      const DEPTH = 0.75;

      const letterMaterials = COLORS.map(
        (c) =>
          new THREE.MeshPhysicalMaterial({
            color: c,
            roughness: 0.42,
            metalness: 0,
            clearcoat: 0.7,
            clearcoatRoughness: 0.35,
          })
      );

      const glyphs = word.split("").map((ch, i) => {
        const geo = new TextGeometry(ch, {
          font,
          size: SIZE,
          depth: DEPTH,
          curveSegments: 8,
          bevelEnabled: true,
          bevelThickness: 0.06,
          bevelSize: 0.04,
          bevelSegments: 3,
        });
        geo.computeBoundingBox();
        geo.center();
        const bb = geo.boundingBox!;
        const half = new THREE.Vector3().subVectors(bb.max, bb.min).multiplyScalar(0.5);
        return { ch, geo, half, mat: letterMaterials[i % letterMaterials.length] };
      });

      // layout rows (two rows on narrow screens)
      let rows: number[][] = [];
      const layoutRows = (aspect: number) => {
        const idx = glyphs.map((_, i) => i);
        if (aspect < 0.85 && glyphs.length > 4) {
          const cut = Math.ceil(glyphs.length / 2) + (glyphs.length % 2 === 0 ? 0 : 0);
          rows = [idx.slice(0, cut), idx.slice(cut)];
        } else rows = [idx];
      };
      const GAP = 0.12;
      const rowWidth = (r: number[]) => r.reduce((w, i) => w + glyphs[i].half.x * 2 + GAP, -GAP);

      const homes: import("cannon-es").Vec3[] = [];
      const computeHomes = () => {
        homes.length = 0;
        const rowZ = rows.length === 1 ? [0] : [-1.5, 1.5];
        rows.forEach((r, ri) => {
          let x = -rowWidth(r) / 2;
          r.forEach((i) => {
            const g = glyphs[i];
            homes[i] = new CANNON.Vec3(x + g.half.x, g.half.y + 0.001, rowZ[ri]);
            x += g.half.x * 2 + GAP;
          });
        });
      };

      glyphs.forEach((g) => {
        const mesh = new THREE.Mesh(g.geo, g.mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        scene.add(mesh);
        const body = new CANNON.Body({
          mass: 1,
          material: toyMat,
          shape: new CANNON.Box(new CANNON.Vec3(g.half.x, g.half.y, g.half.z)),
          linearDamping: 0.08,
          angularDamping: 0.12,
          sleepSpeedLimit: 0.25,
          sleepTimeLimit: 0.6,
        });
        world.addBody(body);
        toys.push({ mesh, body, home: new CANNON.Vec3() });
      });

      // the football ⚽ (low-poly, black patches around the 12 icosahedron vertices)
      {
        const R = 0.5;
        const geo = new THREE.IcosahedronGeometry(R, 3).toNonIndexed();
        const ico = new THREE.IcosahedronGeometry(1, 0);
        const ip = ico.getAttribute("position");
        const dirs: import("three").Vector3[] = [];
        for (let i = 0; i < ip.count; i++) {
          const v = new THREE.Vector3().fromBufferAttribute(ip, i).normalize();
          if (!dirs.some((d) => d.distanceTo(v) < 1e-3)) dirs.push(v);
        }
        const pos = geo.getAttribute("position");
        const colors = new Float32Array(pos.count * 3);
        const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
        for (let f = 0; f < pos.count; f += 3) {
          a.fromBufferAttribute(pos, f);
          b.fromBufferAttribute(pos, f + 1);
          c.fromBufferAttribute(pos, f + 2);
          const centroid = a.add(b).add(c).normalize();
          const dark = dirs.some((d) => d.angleTo(centroid) < 0.36);
          const col = dark ? [0.09, 0.075, 0.06] : [0.97, 0.95, 0.91];
          for (let k = 0; k < 3; k++) colors.set(col, (f + k) * 3);
        }
        geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(
          geo,
          new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, flatShading: true })
        );
        mesh.castShadow = true;
        scene.add(mesh);
        const body = new CANNON.Body({
          mass: 0.45,
          material: toyMat,
          shape: new CANNON.Sphere(R),
          linearDamping: 0.15,
          angularDamping: 0.2,
          sleepSpeedLimit: 0.2,
        });
        world.addBody(body);
        toys.push({ mesh, body, home: new CANNON.Vec3() });
      }
      const ball = toys[toys.length - 1];

      // pointer pusher
      const pusher = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, shape: new CANNON.Sphere(0.55) });
      pusher.collisionResponse = true;
      pusher.position.set(0, -10, 0);
      world.addBody(pusher);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.55, 48),
        new THREE.MeshBasicMaterial({ color: 0xff4a1c, transparent: true, opacity: 0 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.01;
      scene.add(ring);

      // ---------- layout / resize ----------
      let halfW = 8, halfD = 3;
      const placeWalls = () => {
        const set = (b: import("cannon-es").Body, x: number, z: number, rotY: number) => {
          b.position.set(x, 0, z);
          b.quaternion.setFromEuler(0, rotY, 0);
        };
        set(walls[0], -halfW, 0, Math.PI / 2); // left, normal +x
        set(walls[1], halfW, 0, -Math.PI / 2); // right, normal -x
        set(walls[2], 0, -halfD, 0); // back, normal +z
        set(walls[3], 0, halfD, Math.PI); // front, normal -z
      };

      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        layoutRows(camera.aspect);
        computeHomes();
        const widest = Math.max(...rows.map(rowWidth));
        const narrow = camera.aspect < 0.85;
        const targetW = widest / (narrow ? 0.72 : 0.74);
        const vFov = (camera.fov * Math.PI) / 180;
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
        const dist = Math.max(targetW / 2 / Math.tan(hFov / 2), rows.length * 4.2);
        const tilt = narrow ? 0.62 : 0.32; // radians looking down
        // on tall screens aim below the letters so they sit in the upper half,
        // clear of the headline at the bottom
        const aimY = narrow ? -0.6 : 0.9;
        camera.position.set(0, Math.sin(tilt) * dist + aimY, Math.cos(tilt) * dist);
        camera.lookAt(0, aimY, 0);
        camera.updateProjectionMatrix();
        halfD = rows.length === 1 ? 3 : 3.6;
        // keep toys inside what the camera can see at the front edge of the floor
        const visibleHalf = Math.tan(hFov / 2) * (dist - halfD * Math.cos(tilt)) * 0.95 - 0.3;
        halfW = Math.max(widest / 2 + 0.1, visibleHalf);
        placeWalls();
      };

      const drop = (instant: boolean) => {
        toys.forEach((t, i) => {
          const b = t.body;
          b.velocity.setZero();
          b.angularVelocity.setZero();
          if (t === ball) {
            b.position.set(Math.min(halfW - 1, homes[0] ? -homes[0].x + 1.6 : 4), instant ? 0.5 : 4 + toys.length * 0.9, 1.4);
            b.quaternion.set(0, 0, 0, 1);
            if (!instant) b.velocity.set(-1.5, 0, 0);
          } else {
            const home = homes[i];
            if (instant) {
              b.position.copy(home);
              b.quaternion.set(0, 0, 0, 1);
            } else {
              // land upright so the word is readable; the play comes after
              b.position.set(home.x, 4 + i * 0.9, home.z);
              b.quaternion.setFromEuler(0, 0, (Math.random() - 0.5) * 0.12);
            }
          }
          b.wakeUp();
        });
        wake();
      };

      // ---------- interaction ----------
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.7);
      const hit = new THREE.Vector3();
      let pointerActive = false;
      let downAt: { x: number; y: number; t: number } | null = null;

      const toWorld = (clientX: number, clientY: number) => {
        const r = renderer.domElement.getBoundingClientRect();
        ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        return raycaster.ray.intersectPlane(plane, hit) ? hit : null;
      };

      const target = new CANNON.Vec3();
      const onMove = (e: PointerEvent) => {
        const p = toWorld(e.clientX, e.clientY);
        if (!p) return;
        const x = THREE.MathUtils.clamp(p.x, -halfW, halfW);
        const z = THREE.MathUtils.clamp(p.z, -halfD, halfD);
        if (!pointerActive) {
          pusher.position.set(x, 0.55, z);
          pointerActive = true;
        }
        target.set(x, 0.55, z);
        ring.position.set(x, 0.01, z);
        wake();
      };
      const onLeave = () => {
        pointerActive = false;
        pusher.velocity.setZero();
        pusher.position.set(0, -10, 0);
      };
      const onDown = (e: PointerEvent) => {
        downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
      };
      const onUp = (e: PointerEvent) => {
        if (!downAt) return;
        const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
        const quick = performance.now() - downAt.t < 400;
        downAt = null;
        if (moved > 10 || !quick) return;
        const p = toWorld(e.clientX, e.clientY);
        if (!p) return;
        blast(p.x, p.z);
      };

      const tmp = new CANNON.Vec3();
      const blast = (x: number, z: number) => {
        toys.forEach((t) => {
          const b = t.body;
          const dx = b.position.x - x;
          const dz = b.position.z - z;
          const d = Math.hypot(dx, dz);
          if (d > 4.5) return;
          const f = (1 - d / 4.5) * (t === ball ? 7 : 11);
          tmp.set((dx / (d || 1)) * f, f * 1.15, (dz / (d || 1)) * f);
          b.wakeUp();
          b.applyImpulse(tmp, new CANNON.Vec3(b.position.x + (Math.random() - 0.5) * 0.3, b.position.y + 0.3, b.position.z));
        });
        wake();
      };

      const el = renderer.domElement;
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("pointercancel", onLeave);
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointerup", onUp);

      // ---------- loop ----------
      let raf = 0;
      let running = false;
      let visible = true;
      let idleFrames = 0;
      let last = performance.now();
      const step = () => {
        raf = 0;
        const now = performance.now();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        if (pointerActive) {
          // kinematic body: steer it toward the pointer with a velocity so
          // collisions transfer momentum (a fast swipe hits harder)
          const vx = (target.x - pusher.position.x) / Math.max(dt, 1 / 120);
          const vz = (target.z - pusher.position.z) / Math.max(dt, 1 / 120);
          const sp = Math.hypot(vx, vz);
          const k = sp > 40 ? 40 / sp : 1;
          pusher.velocity.set(vx * k, 0, vz * k);
        }
        world.step(1 / 60, dt, 4);

        let awake = false;
        for (const t of toys) {
          // anything that escapes (e.g. a huge blast) comes back from the sky
          if (t.body.position.y < -5 || Math.abs(t.body.position.x) > halfW + 3 || Math.abs(t.body.position.z) > halfD + 3) {
            t.body.position.set((Math.random() - 0.5) * halfW, 8, 0);
            t.body.velocity.setZero();
          }
          t.mesh.position.set(t.body.position.x, t.body.position.y, t.body.position.z);
          t.mesh.quaternion.set(t.body.quaternion.x, t.body.quaternion.y, t.body.quaternion.z, t.body.quaternion.w);
          if (t.body.sleepState !== CANNON.Body.SLEEPING) awake = true;
        }
        const ringMat = ring.material as import("three").MeshBasicMaterial;
        ringMat.opacity += ((pointerActive ? 0.85 : 0) - ringMat.opacity) * 0.15;
        renderer.render(scene, camera);

        idleFrames = awake || pointerActive || ringMat.opacity > 0.01 ? 0 : idleFrames + 1;
        if (visible && idleFrames < 30) raf = requestAnimationFrame(step);
        else running = false;
      };
      const wake = () => {
        idleFrames = 0;
        if (!running && visible && !disposed) {
          running = true;
          last = performance.now();
          raf = requestAnimationFrame(step);
        }
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && !document.hidden;
        if (visible) wake();
      });
      io.observe(host);
      const onVis = () => {
        visible = !document.hidden;
        if (visible) wake();
      };
      document.addEventListener("visibilitychange", onVis);

      const ro = new ResizeObserver(() => {
        resize();
        wake();
      });
      ro.observe(host);

      resize();
      drop(reduceMotion);
      resetRef.current = () => drop(false);
      requestAnimationFrame(() => {
        el.style.opacity = "1";
      });
      el.style.opacity = "0";
      el.style.transition = "opacity 0.8s ease";
      onStatus?.(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("pointercancel", onLeave);
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointerup", onUp);
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          if (m.geometry) m.geometry.dispose();
          const mat = m.material as import("three").Material | import("three").Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        renderer.dispose();
        el.remove();
      };
    })().catch(() => onStatus?.(false));

    return () => {
      disposed = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word]);

  return <div ref={hostRef} className={className} />;
}
