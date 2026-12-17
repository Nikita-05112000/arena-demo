"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Existing logo reinterpreted as a lightweight Three.js scene with particle hover. */
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    const rootStyle = getComputedStyle(document.documentElement);
    const royal = rootStyle.getPropertyValue("--c-royal").trim();
    const rose = rootStyle.getPropertyValue("--c-rose").trim();
    const gold = rootStyle.getPropertyValue("--c-gold").trim();
    const espresso = rootStyle.getPropertyValue("--c-espresso").trim();
    const texture = new THREE.TextureLoader().load("/logo-mark.png");
    texture.colorSpace = THREE.SRGBColorSpace;
    const logoMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uRoyal: { value: new THREE.Color(royal) },
        uRose: { value: new THREE.Color(rose) },
        uGold: { value: new THREE.Color(gold) },
        uEspresso: { value: new THREE.Color(espresso) },
        uOpacity: { value: 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform vec3 uRoyal;
        uniform vec3 uRose;
        uniform vec3 uGold;
        uniform vec3 uEspresso;
        uniform float uOpacity;
        varying vec2 vUv;

        void main() {
          vec4 texel = texture2D(uMap, vUv);
          float alpha = texel.a * uOpacity;
          if (alpha < 0.05) discard;

          float position = clamp(vUv.x, 0.0, 1.0);
          vec3 brand = position < 0.5
            ? mix(uRoyal, uRose, position * 2.0)
            : mix(uRose, uGold, (position - 0.5) * 2.0);
          float brightness = max(max(texel.r, texel.g), texel.b);
          vec3 color = mix(uEspresso, brand, smoothstep(0.03, 0.35, brightness));
          gl_FragColor = vec4(color, alpha);
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.25, 2.55),
      logoMaterial,
    );
    logoGroup.add(plane);

    const ringMaterials = [
      new THREE.MeshBasicMaterial({ color: new THREE.Color(royal), transparent: true, opacity: 0.25 }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(rose), transparent: true, opacity: 0.2 }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(gold), transparent: true, opacity: 0.18 }),
    ];
    const rings: THREE.Mesh[] = [];
    ringMaterials.forEach((material, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55 + i * 0.18, 0.012, 6, 96), material);
      ring.rotation.set(1.05 + i * 0.18, i * 0.72, i * 0.45);
      rings.push(ring);
      scene.add(ring);
    });

    const count = 700;
    const positions = new Float32Array(count * 3);
    const origins = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 2.15;
      const y = (Math.random() - 0.5) * 2.45;
      const z = (Math.random() - 0.5) * 0.12;
      positions[i * 3] = origins[i * 3] = x;
      positions[i * 3 + 1] = origins[i * 3 + 1] = y;
      positions[i * 3 + 2] = origins[i * 3 + 2] = z;
      const length = 1.1 + Math.random() * 1.7;
      const angle = Math.random() * Math.PI * 2;
      targets[i * 3] = x + Math.cos(angle) * length;
      targets[i * 3 + 1] = y + Math.sin(angle) * length;
      targets[i * 3 + 2] = z + (Math.random() - 0.5) * 1.6;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: new THREE.Color(rose),
      size: 0.018,
      transparent: true,
      opacity: 0,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    let disintegrate = 0;
    let targetDisintegrate = 0;
    let frame = 0;
    let entrance = 0;
    let active = false;

    const render = () => {
      frame = 0;
      disintegrate += (targetDisintegrate - disintegrate) * 0.075;
      entrance = Math.min(1, entrance + 0.025);
      const position = particleGeometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        position.array[i3] = THREE.MathUtils.lerp(origins[i3], targets[i3], disintegrate);
        position.array[i3 + 1] = THREE.MathUtils.lerp(origins[i3 + 1], targets[i3 + 1], disintegrate);
        position.array[i3 + 2] = THREE.MathUtils.lerp(origins[i3 + 2], targets[i3 + 2], disintegrate);
      }
      position.needsUpdate = true;
      particleMaterial.opacity = disintegrate * 0.9;
      logoMaterial.uniforms.uOpacity.value = 1 - disintegrate * 0.78;

      if (!reducedMotion) {
        logoGroup.rotation.y = THREE.MathUtils.lerp(logoGroup.rotation.y, active ? 0.18 : 0, 0.04);
        rings.forEach((ring, i) => {
          ring.rotation.z += 0.0015 * (i % 2 ? -1 : 1);
        });
      }
      scene.scale.setScalar(0.88 + entrance * 0.12);
      renderer.render(scene, camera);
      const reconstructing = Math.abs(targetDisintegrate - disintegrate) > 0.01;
      if (entrance < 1 || active || reconstructing) {
        frame = requestAnimationFrame(render);
      }
    };

    const resize = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const enter = () => {
      if (reducedMotion) return;
      active = true;
      targetDisintegrate = 1;
      if (!frame) render();
    };
    const leave = () => {
      active = false;
      targetDisintegrate = 0;
      if (!frame) render();
    };
    const toggle = () => active ? leave() : enter();

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", toggle);
    render();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", toggle);
      texture.dispose();
      plane.geometry.dispose();
      logoMaterial.dispose();
      rings.forEach((ring) => {
        ring.geometry.dispose();
        (ring.material as THREE.Material).dispose();
      });
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative h-[270px] w-[270px] cursor-pointer sm:h-[340px] sm:w-[340px] lg:h-[420px] lg:w-[420px]"
      role="img"
      aria-label="Interactive SYS-ARENA 3D logo"
    />
  );
}
