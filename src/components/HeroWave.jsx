// src/components/HeroWave.jsx

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    camera.position.set(0, 2.5, 3.5);
    camera.lookAt(0, 0, 0);

    const mouse = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };

    const onTouchMove = (e) => {
      mouse.x = e.touches[0].clientX / window.innerWidth;
      mouse.y = e.touches[0].clientY / window.innerHeight;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove);

    const geometry = new THREE.PlaneGeometry(12, 12, 180, 180);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uColor1: { value: new THREE.Color("#06060f") },
        uColor2: { value: new THREE.Color("#12123a") },
        uColor3: { value: new THREE.Color("#0a0a20") },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          vUv = uv;
          vec3 pos = position;

          float mx = uMouse.x - 0.5;
          float my = uMouse.y - 0.5;

          float wave1 = sin(pos.x * 2.0 + uTime * 0.5 + mx * 4.0) *
                        cos(pos.y * 1.5 - uTime * 0.4 + my * 3.0) * 0.4;
          float wave2 = sin(pos.x * 1.0 - pos.y * 1.2 + uTime * 0.35 + mx * 2.0) * 0.3;
          float wave3 = cos(pos.x * 3.0 + pos.y * 0.8 - uTime * 0.45 + my * 2.0) * 0.2;
          float wave4 = sin(length(vec2(pos.x - mx * 4.0, pos.y + my * 4.0)) * 2.0 - uTime * 0.6) * 0.25;

          pos.z = wave1 + wave2 + wave3 + wave4;
          vElevation = pos.z;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          float e = (vElevation + 0.8) / 1.6;
          vec3 color = mix(uColor1, uColor2, e);
          color = mix(color, uColor3, vUv.y * 0.4);

          float dx = vUv.x - uMouse.x;
          float dy = vUv.y - (1.0 - uMouse.y);
          float dist = sqrt(dx * dx + dy * dy);
          float glow = smoothstep(0.4, 0.0, dist) * 0.12;
          color += vec3(glow * 0.6, glow * 0.6, glow);

          float grain = fract(sin(dot(vUv, vec2(127.1, 311.7)) + uTime) * 43758.5453) * 0.06;
          float glitch = step(0.997, fract(sin(vUv.y * 80.0 + uTime * 2.0) * 4375.0)) * 0.1;
          color += grain + glitch;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI * 0.3;
    scene.add(mesh);

    let animationFrame;

    const animate = () => {
      smoothMouse.x += (mouse.x - smoothMouse.x) * 0.04;
      smoothMouse.y += (mouse.y - smoothMouse.y) * 0.04;

      material.uniforms.uTime.value += 0.018;
      material.uniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);

      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute left-0 top-0 z-0 h-full w-full"
    />
  );
}