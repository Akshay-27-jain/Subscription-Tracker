'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useSubTrackStore } from '@/lib/store';
import { Calendar, Clock, AlertTriangle, ArrowRight } from 'lucide-react';

export function ThreeDRenewalTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { subscriptions, formatAmount } = useSubTrackStore();
  const [activeHover, setActiveHover] = useState<{ name: string; date: string; amount: string } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.035);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 3, 16);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 2);
    dirLight.position.set(0, 10, 10);
    scene.add(dirLight);

    // HORIZONTAL TIMELINE AXIS TUBE
    const path = new THREE.LineCurve3(new THREE.Vector3(-14, 0, 0), new THREE.Vector3(14, 0, 0));
    const tubeGeo = new THREE.TubeGeometry(path, 64, 0.12, 16, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      metalness: 0.8,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(tubeMesh);

    // SORT SUBSCRIPTIONS BY RENEWAL DATE
    const sortedSubs = [...subscriptions]
      .sort((a, b) => new Date(a.nextPaymentDate).getTime() - new Date(b.nextPaymentDate).getTime())
      .slice(0, 8);

    const nodes: { mesh: THREE.Mesh; name: string; date: string; amountStr: string; origY: number }[] = [];

    sortedSubs.forEach((sub, idx) => {
      const stepX = -10 + idx * 2.8;
      const isUrgent = idx < 2;

      const nodeGeo = new THREE.SphereGeometry(0.6 + Math.min(0.5, sub.amount / 3000), 24, 24);
      const hexColor = isUrgent ? 0xf59e0b : sub.categoryColor ? parseInt(sub.categoryColor.replace('#', '0x')) : 0x38bdf8;
      const nodeMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        emissive: hexColor,
        emissiveIntensity: isUrgent ? 0.8 : 0.4,
        metalness: 0.7,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(stepX, (idx % 2 === 0 ? 1 : -1) * 1.2, 0);
      scene.add(nodeMesh);

      // Connecting Stem to Timeline Tube
      const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, Math.abs(nodeMesh.position.y), 8);
      const stemMat = new THREE.MeshBasicMaterial({ color: hexColor, transparent: true, opacity: 0.6 });
      const stemMesh = new THREE.Mesh(stemGeo, stemMat);
      stemMesh.position.set(stepX, nodeMesh.position.y / 2, 0);
      scene.add(stemMesh);

      nodes.push({
        mesh: nodeMesh,
        name: sub.name,
        date: sub.nextPaymentDate,
        amountStr: formatAmount(sub.amount, sub.currency),
        origY: nodeMesh.position.y,
      });
    });

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodes.map(n => n.mesh));

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const target = nodes.find(n => n.mesh === hit);
        if (target) {
          container.style.cursor = 'pointer';
          setActiveHover({ name: target.name, date: target.date, amount: target.amountStr });
          target.mesh.scale.set(1.3, 1.3, 1.3);
        }
      } else {
        container.style.cursor = 'default';
        setActiveHover(null);
        nodes.forEach(n => n.mesh.scale.set(1, 1, 1));
      }
    };

    container.addEventListener('mousemove', handlePointerMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      nodes.forEach((item, i) => {
        item.mesh.position.y = item.origY + Math.sin(elapsed * 2 + i) * 0.15;
        item.mesh.rotation.y += 0.01;
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [subscriptions]);

  return (
    <div className="relative w-full h-[280px] rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 shadow-2xl backdrop-blur-xl overflow-hidden select-none">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/60 relative z-10">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase text-amber-400 bg-amber-500/10 border border-amber-500/20 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            CINEMATIC 3D RENEWAL TIMELINE
          </span>
        </div>
        <span className="text-xs text-zinc-400 font-medium">
          Horizontal Temporal Matrix
        </span>
      </div>

      <div ref={containerRef} className="w-full h-full absolute inset-0 pt-8" />

      {activeHover && (
        <div className="absolute bottom-4 right-6 z-20 px-3.5 py-2 rounded-xl bg-zinc-900/95 border border-sky-500/40 text-xs text-white shadow-2xl backdrop-blur-md">
          <div className="font-bold text-white">{activeHover.name}</div>
          <div className="text-emerald-400 font-mono font-bold">{activeHover.amount}</div>
          <div className="text-[10px] text-zinc-400">Renews on {activeHover.date}</div>
        </div>
      )}

      <div className="absolute bottom-4 left-6 z-20 pointer-events-none text-xs text-zinc-400">
        Move cursor over timeline nodes to inspect upcoming renewals
      </div>
    </div>
  );
}
