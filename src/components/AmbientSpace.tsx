"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Environment } from "@react-three/drei";
import * as THREE from "three";

function RotatingStars({ warpSpeed, isMobile }: { warpSpeed: boolean; isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current && !warpSpeed) {
      groupRef.current.rotation.y -= 0.0003; 
      groupRef.current.rotation.x += 0.0001;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars 
        radius={100} 
        depth={50} 
        count={isMobile ? 600 : 3000} 
        factor={warpSpeed ? 20 : 6} 
        saturation={0} 
        fade={!warpSpeed} 
        speed={warpSpeed ? 30 : 0.5} 
      />
    </group>
  );
}

function StylizedAstronaut({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2} position={position}>
      <group scale={scale}>
        <mesh position={[0, 1.5, 0]}><sphereGeometry args={[0.6, 32, 32]} /><meshStandardMaterial color="#ffffff" roughness={0.1} /></mesh>
        <mesh position={[0, 1.5, 0.4]}><boxGeometry args={[0.8, 0.5, 0.3]} /><meshStandardMaterial color="#3770FF" metalness={0.8} roughness={0.1} emissive="#1e3a8a" /></mesh>
        <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.5, 0.6, 1.2, 16]} /><meshStandardMaterial color="#e5e7eb" roughness={0.6} /></mesh>
        <mesh position={[0, 0.5, -0.6]}><boxGeometry args={[0.8, 1, 0.4]} /><meshStandardMaterial color="#d1d5db" /></mesh>
        <mesh position={[-0.8, 0.5, 0]} rotation={[0, 0, -Math.PI / 6]}><capsuleGeometry args={[0.15, 0.6, 16, 16]} /><meshStandardMaterial color="#ffffff" /></mesh>
        <mesh position={[0.8, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}><capsuleGeometry args={[0.15, 0.6, 16, 16]} /><meshStandardMaterial color="#ffffff" /></mesh>
      </group>
    </Float>
  );
}

function FloatingPlanet({ position, color, size, hasRing = false }: { position: [number, number, number], color: string, size: number, hasRing?: boolean }) {
  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={1} position={position}>
      <mesh>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.2} />
      </mesh>
      {hasRing && (
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[size * 1.5, size * 0.1, 32, 100]} />
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} transparent opacity={0.6} />
        </mesh>
      )}
    </Float>
  );
}

export default function AmbientSpace({ warpSpeed = false, isMobile = false }: { warpSpeed?: boolean; isMobile?: boolean }) {
  return (
    // CRITICAL FIX: Changed 'absolute' to 'fixed w-full h-full' so it stays behind the user while they scroll down the dummy sections
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: isMobile ? 70 : 50 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#9333ea" />
        
        {/* Adjusted positions slightly to ensure they fit well on mobile screens */}
        <FloatingPlanet position={[-5, 3, -5]} color="#4ade80" size={1.2} hasRing />
        <FloatingPlanet position={[6, -2, -8]} color="#f472b6" size={isMobile ? 1.5 : 2} />
        <FloatingPlanet position={[-3, -4, -3]} color="#60a5fa" size={0.6} />

        <StylizedAstronaut position={[isMobile ? 2 : 4, isMobile ? 3 : 2, -2]} scale={isMobile ? 0.6 : 0.8} />

        <RotatingStars warpSpeed={warpSpeed} isMobile={isMobile} />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}