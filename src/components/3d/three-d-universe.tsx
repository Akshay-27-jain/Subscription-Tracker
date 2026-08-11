'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useSubTrackStore } from '@/lib/store';
import { Subscription } from '@/lib/types/subscription';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ExternalLink, Calendar, CreditCard, ShieldCheck, X } from 'lucide-react';
import { playUiClick, playSuccessChime } from '@/lib/audio-effects';

export function ThreeDUniverse() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { subscriptions, formatAmount, userProfile } = useSubTrackStore();
  const [selectedSub, setSelectedSub] = useState<Subscription | null>(null);
  const [hoveredSub, setHoveredSub] = useState<{ sub: Subscription; x: number; y: number } | null>(null);
  const [viewMode, setViewMode] = useState<'3D' | 'ORBITAL'>('3D');

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.025);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 8, 22);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // LIGHTS
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x38bdf8, 3, 50);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);

    const userGlowLight = new THREE.PointLight(0x10b981, 2, 30);
    userGlowLight.position.set(0, 0, 0);
    scene.add(userGlowLight);

    // CENTRAL USER NODE
    const userGroup = new THREE.Group();
    
    // Core sphere
    const userGeo = new THREE.SphereGeometry(1.4, 32, 32);
    const userMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8,
    });
    const userMesh = new THREE.Mesh(userGeo, userMat);
    userGroup.add(userMesh);

    // Pulsing outer aura ring
    const ringGeo = new THREE.RingGeometry(1.8, 2.2, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    userGroup.add(ringMesh);

    scene.add(userGroup);

    // SUBSCRIPTION NODES & ORBITAL PATHS
    const subList = subscriptions.length > 0 ? subscriptions.slice(0, 12) : [];
    const nodeObjects: {
      mesh: THREE.Mesh;
      glow: THREE.Mesh;
      sub: Subscription;
      orbitRadius: number;
      orbitSpeed: number;
      angle: number;
      incline: number;
      particleSys: THREE.Points;
      particlePositions: Float32Array;
    }[] = [];

    const orbitsGroup = new THREE.Group();
    scene.add(orbitsGroup);

    subList.forEach((sub, idx) => {
      const orbitRadius = 6 + (idx % 4) * 3 + Math.floor(idx / 4) * 1.5;
      const orbitSpeed = 0.003 + (idx % 3) * 0.002;
      const angle = (idx / subList.length) * Math.PI * 2;
      const incline = (idx % 2 === 0 ? 1 : -1) * (0.15 + (idx % 3) * 0.1);

      // Draw Orbit Track Line
      const orbitCurve = new THREE.EllipseCurve(0, 0, orbitRadius, orbitRadius * 0.85, 0, 2 * Math.PI, false, 0);
      const orbitPoints = orbitCurve.getPoints(100);
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(
        orbitPoints.map(p => new THREE.Vector3(p.x, 0, p.y))
      );
      const orbitMat = new THREE.LineBasicMaterial({
        color: sub.categoryColor ? parseInt(sub.categoryColor.replace('#', '0x')) : 0x38bdf8,
        transparent: true,
        opacity: 0.25,
      });
      const orbitLine = new THREE.Line(orbitGeo, orbitMat);
      orbitLine.rotation.x = incline;
      orbitsGroup.add(orbitLine);

      // Node Mesh
      const nodeGeo = new THREE.SphereGeometry(0.7 + Math.min(1.2, sub.amount / 3000), 24, 24);
      const hexColor = sub.categoryColor ? parseInt(sub.categoryColor.replace('#', '0x')) : 0x38bdf8;
      const nodeMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        emissive: hexColor,
        emissiveIntensity: 0.4,
        roughness: 0.3,
        metalness: 0.7,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);

      // Node Glow Halo
      const glowGeo = new THREE.SphereGeometry((0.7 + Math.min(1.2, sub.amount / 3000)) * 1.25, 16, 16);
      const glowMat = new THREE.MeshBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0.25,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      nodeMesh.add(glowMesh);

      // MONEY FLOW PARTICLES (User -> Subscription Node)
      const particleCount = 15;
      const particlePositions = new Float32Array(particleCount * 3);
      for (let p = 0; p < particleCount; p++) {
        const progress = (p / particleCount);
        particlePositions[p * 3] = 0;
        particlePositions[p * 3 + 1] = 0;
        particlePositions[p * 3 + 2] = 0;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x34d399,
        size: 0.25,
        transparent: true,
        opacity: 0.8,
      });
      const particleSys = new THREE.Points(particleGeo, particleMat);
      scene.add(particleSys);

      scene.add(nodeMesh);

      nodeObjects.push({
        mesh: nodeMesh,
        glow: glowMesh,
        sub,
        orbitRadius,
        orbitSpeed,
        angle,
        incline,
        particleSys,
        particlePositions,
      });
    });

    // BACKGROUND STARFIELD PARTICLES
    const starCount = 300;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 120;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x64748b, size: 0.4, transparent: true, opacity: 0.4 });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // RAYCASTING & INTERACTION
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeObjects.map(n => n.mesh));

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object as THREE.Mesh;
        const target = nodeObjects.find(n => n.mesh === hitMesh);
        if (target) {
          container.style.cursor = 'pointer';
          setHoveredSub({ sub: target.sub, x: event.clientX, y: event.clientY });
          target.mesh.scale.set(1.25, 1.25, 1.25);
        }
      } else {
        container.style.cursor = 'default';
        setHoveredSub(null);
        nodeObjects.forEach(n => n.mesh.scale.set(1, 1, 1));
      }
    };

    const handlePointerClick = (event: MouseEvent) => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeObjects.map(n => n.mesh));
      if (intersects.length > 0) {
        const hitMesh = intersects[0].object as THREE.Mesh;
        const target = nodeObjects.find(n => n.mesh === hitMesh);
        if (target) {
          playSuccessChime();
          setSelectedSub(target.sub);
        }
      }
    };

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('click', handlePointerClick);

    // ANIMATION LOOP
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // User node animation
      userGroup.rotation.y = elapsedTime * 0.4;
      ringMesh.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.1);

      // Orbiting Subscriptions & Particle Money Streams
      nodeObjects.forEach((item, index) => {
        item.angle += item.orbitSpeed;
        const x = Math.cos(item.angle) * item.orbitRadius;
        const z = Math.sin(item.angle) * (item.orbitRadius * 0.85);
        const y = Math.sin(item.angle + item.incline) * 1.5;

        item.mesh.position.set(x, y, z);
        item.mesh.rotation.y += 0.01;

        // Particle stream positions from (0,0,0) to (x,y,z)
        const posAttr = item.particleSys.geometry.attributes.position as THREE.BufferAttribute;
        const posArr = posAttr.array as Float32Array;
        const count = posArr.length / 3;

        for (let p = 0; p < count; p++) {
          const t = ((elapsedTime * 0.8 + p / count) % 1);
          posArr[p * 3] = x * t;
          posArr[p * 3 + 1] = y * t + Math.sin(t * Math.PI) * 0.8;
          posArr[p * 3 + 2] = z * t;
        }
        posAttr.needsUpdate = true;
      });

      // Slowly rotate background stars
      starField.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // RESIZE HANDLER
    const handleResize = () => {
      if (!containerRef.current) return;
      const newW = containerRef.current.clientWidth;
      const newH = containerRef.current.clientHeight || 500;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('click', handlePointerClick);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [subscriptions]);

  return (
    <div className="relative w-full h-[520px] rounded-3xl bg-zinc-950/90 border border-zinc-800/80 shadow-2xl overflow-hidden backdrop-blur-xl select-none">
      
      {/* 3D WebGL Canvas Mounting Point */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Overlay Badge */}
      <div className="absolute top-4 left-6 z-20 flex items-center space-x-3 pointer-events-none">
        <div className="px-3 py-1.5 rounded-full bg-zinc-900/90 border border-sky-500/30 text-xs font-bold text-sky-400 flex items-center space-x-2 backdrop-blur-md shadow-glow">
          <Sparkles className="w-4 h-4 animate-pulse text-sky-400" />
          <span>3D Subscription Universe</span>
        </div>
        <span className="text-xs text-zinc-400 font-medium hidden sm:inline">
          {subscriptions.length} Orbits Active • Particle Money Streams
        </span>
      </div>

      {/* Hover Tooltip Overlay */}
      {hoveredSub && (
        <div
          className="fixed z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-3 px-3 py-2 rounded-xl bg-zinc-900/95 border border-sky-500/40 text-xs text-white shadow-2xl backdrop-blur-md space-y-0.5"
          style={{ left: hoveredSub.x, top: hoveredSub.y - 12 }}
        >
          <div className="font-bold flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{hoveredSub.sub.name}</span>
          </div>
          <div className="text-emerald-400 font-mono font-bold">
            {formatAmount(hoveredSub.sub.amount, hoveredSub.sub.currency)} / {hoveredSub.sub.billingCycle.toLowerCase()}
          </div>
        </div>
      )}

      {/* Selected Subscription Detail Spatial Modal */}
      <AnimatePresence>
        {selectedSub && (
          <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="relative w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-2xl space-y-5"
            >
              <button
                onClick={() => setSelectedSub(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-zinc-950 p-2.5 border border-zinc-800 shadow-md shrink-0">
                  <img src={selectedSub.logoUrl} alt={selectedSub.name} className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedSub.name}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    {selectedSub.categoryName || 'SaaS Tier'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold block">Billing Amount</span>
                  <span className="text-lg font-mono font-extrabold text-white">
                    {formatAmount(selectedSub.amount, selectedSub.currency)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold block">Next Renewal</span>
                  <span className="text-sm font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedSub.nextPaymentDate}
                  </span>
                </div>
              </div>

              <div className="text-xs text-zinc-300 space-y-1.5">
                <div className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-400">Billing Cycle</span>
                  <span className="font-bold text-white uppercase">{selectedSub.billingCycle}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-400">Payment Method</span>
                  <span className="font-semibold text-zinc-200">{selectedSub.paymentMethodName || 'Default Card'}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">Auto-Renewal</span>
                  <span className="font-bold text-emerald-400">{selectedSub.autoRenew ? 'Active' : 'Disabled'}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center space-x-3">
                {selectedSub.websiteUrl && (
                  <a
                    href={selectedSub.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white text-center flex items-center justify-center space-x-1.5"
                  >
                    <span>Open Dashboard</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setSelectedSub(null)}
                  className="flex-1 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-xs font-bold text-black text-center shadow-lg"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <div className="px-4 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-[11px] font-medium text-zinc-400 backdrop-blur-md">
          Hover to inspect • Click nodes to view subscription contract
        </div>
      </div>
    </div>
  );
}
