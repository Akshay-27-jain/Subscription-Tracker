'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useSubTrackStore } from '@/lib/store';
import { Sparkles, PieChart, TrendingDown, ShieldCheck } from 'lucide-react';

export function ThreeDSpendingSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { stats, formatAmount, currency } = useSubTrackStore();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 350;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.03);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 4, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x38bdf8, 4, 40);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // CENTRAL SPENDING PLANET
    const coreGeo = new THREE.IcosahedronGeometry(2.2, 4);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.5,
      wireframe: true,
      roughness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Inner Glowing Core
    const innerGeo = new THREE.SphereGeometry(1.8, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);

    // CATEGORY SATELLITES
    const categories = stats.categoryBreakdown.length > 0 ? stats.categoryBreakdown : [
      { name: 'Entertainment', amount: 1200, color: '#38BDF8' },
      { name: 'Productivity', amount: 2400, color: '#818CF8' },
      { name: 'Cloud & Tech', amount: 4800, color: '#10B981' },
      { name: 'Education', amount: 800, color: '#F59E0B' },
      { name: 'Fitness', amount: 1500, color: '#F43F5E' },
    ];

    const categoryNodes: { mesh: THREE.Mesh; name: string; radius: number; speed: number; angle: number }[] = [];

    categories.forEach((cat, idx) => {
      const radius = 4.5 + (idx % 2) * 1.2;
      const speed = 0.005 + idx * 0.002;
      const angle = (idx / categories.length) * Math.PI * 2;
      const hexColor = parseInt((cat.color || '#38BDF8').replace('#', '0x'));

      const satGeo = new THREE.SphereGeometry(0.55 + Math.min(0.5, cat.amount / 3000), 16, 16);
      const satMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        emissive: hexColor,
        emissiveIntensity: 0.4,
        roughness: 0.2,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      scene.add(satMesh);

      categoryNodes.push({ mesh: satMesh, name: cat.name, radius, speed, angle });
    });

    // SPENDING DUST RING PARTICLES
    const particleCount = 150;
    const particleGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.15, transparent: true, opacity: 0.6 });
    const particleRing = new THREE.Points(particleGeo, particleMat);
    scene.add(particleRing);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      coreMesh.rotation.y = elapsedTime * 0.25;
      coreMesh.rotation.x = elapsedTime * 0.15;
      particleRing.rotation.y = -elapsedTime * 0.1;

      categoryNodes.forEach(node => {
        node.angle += node.speed;
        node.mesh.position.x = Math.cos(node.angle) * node.radius;
        node.mesh.position.z = Math.sin(node.angle) * node.radius;
        node.mesh.position.y = Math.sin(node.angle * 2) * 0.5;
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 350;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [stats]);

  return (
    <div className="relative w-full h-[360px] rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 shadow-2xl backdrop-blur-xl overflow-hidden select-none">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/60 relative z-10">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase text-sky-400 bg-sky-500/10 border border-sky-500/20 flex items-center gap-1.5">
            <PieChart className="w-3.5 h-3.5 text-sky-400" />
            3D SPENDING SPHERE
          </span>
        </div>
        <span className="text-xs font-mono font-bold text-white">
          Total: {formatAmount(stats.totalMonthlySpend)}/mo
        </span>
      </div>

      <div ref={containerRef} className="w-full h-full absolute inset-0 pt-10" />

      <div className="absolute bottom-4 left-6 z-20 pointer-events-none space-y-1">
        <div className="text-xs text-zinc-400 font-semibold">Categorical Financial Satellites</div>
        <div className="flex flex-wrap gap-2 text-[10px]">
          {stats.categoryBreakdown.map(cat => (
            <span key={cat.name} className="px-2 py-0.5 rounded bg-zinc-900/90 border border-zinc-700/80 text-zinc-300 font-medium">
              {cat.name}: {formatAmount(cat.amount)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
