import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { personalInfo, metrics } from '../data/portfolioData';

// Dynamically load profile image using import.meta.glob
const profileImages = import.meta.glob('/src/assets/profile/profile-picture.*', {
  eager: true,
  import: 'default',
});
const profilePicUrl = Object.values(profileImages)[0] || null;

export default function Hero() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    // Geometries & Materials
    const icosahedronGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xff5b1f,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const mesh = new THREE.Mesh(icosahedronGeo, wireframeMat);
    scene.add(mesh);

    // Outer Target Rings
    const ringGeo = new THREE.TorusGeometry(1.9, 0.015, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe8e6df,
      transparent: true,
      opacity: 0.25,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);

    // Technical particles
    const particleCount = 60;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 6;
      particlePositions[i + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i + 2] = (Math.random() - 0.5) * 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe8e6df,
      size: 0.03,
      transparent: true,
      opacity: 0.4,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    let animationFrameId;
    let isRendering = true;

    const animate = () => {
      if (isRendering && !prefersReducedMotion) {
        mesh.rotation.x += 0.003;
        mesh.rotation.y += 0.005;
        ring.rotation.z -= 0.002;
        particleSystem.rotation.y += 0.001;
        renderer.render(scene, camera);
      } else if (isRendering) {
        renderer.render(scene, camera);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // Pause rendering when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isRendering = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(canvas);

    // Entrance Animation with gsap.context
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.hero-anim', {
          y: 28,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          once: true,
        });
      }
    }, containerRef);

    return () => {
      ctx.revert();
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);

      // Clean up Three.js resources
      icosahedronGeo.dispose();
      wireframeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen pt-24 pb-16 flex items-center justify-center hud-grid overflow-hidden border-b border-bone/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Col: Text & Identification */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="hero-anim flex items-center gap-3">
            <span className="inline-block px-2.5 py-1 bg-signal/10 border border-signal text-signal font-mono text-xs uppercase tracking-widest">
              {personalInfo.status}
            </span>
            <span className="font-mono text-xs text-dim uppercase tracking-wider">
              {personalInfo.coordinates}
            </span>
          </div>

          <h1 className="hero-anim font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-bone leading-[1.08]">
            {personalInfo.headline}
          </h1>

          <p className="hero-anim text-dim text-base sm:text-lg max-w-2xl leading-relaxed">
            {personalInfo.subheadline}
          </p>

          {/* Call to Actions */}
          <div className="hero-anim flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 bg-signal text-ink font-mono text-xs uppercase tracking-widest font-semibold hover:bg-bone transition-colors"
            >
              EXPLORE_PROJECTS &rarr;
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-panel border border-bone/20 text-bone font-mono text-xs uppercase tracking-widest hover:border-signal transition-colors"
            >
              INITIATE_CONTACT
            </a>
          </div>

          {/* Telemetry Metrics */}
          <div className="hero-anim grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-bone/10">
            {metrics.map((m, idx) => (
              <div key={idx} className="bg-panel/60 p-3 border border-bone/5">
                <span className="block font-mono text-[10px] text-dim tracking-widest uppercase">
                  {m.label}
                </span>
                <span className="block font-mono text-xs sm:text-sm font-semibold text-bone mt-1">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Three.js 3D Viewport + Profile Image */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
            {/* Background 3D Canvas */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
            />

            {/* Profile Picture Overlay in HUD Frame */}
            <div className="relative z-10 w-48 sm:w-56 aspect-square p-2 bg-ink/75 backdrop-blur-sm hud-frame border border-bone/20">
              {profilePicUrl ? (
                <img
                  src={profilePicUrl}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <div className="w-full h-full bg-panel flex flex-col items-center justify-center text-center p-4">
                  <span className="font-mono text-signal text-xs tracking-widest uppercase">
                    OPERATOR_IMAGE
                  </span>
                  <span className="font-mono text-[10px] text-dim mt-1">
                    [STANDBY_SIGNAL]
                  </span>
                </div>
              )}
              <div className="absolute -bottom-3 left-3 bg-panel px-2 py-0.5 border border-bone/20 font-mono text-[9px] text-signal uppercase tracking-wider">
                ID // {personalInfo.name}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
