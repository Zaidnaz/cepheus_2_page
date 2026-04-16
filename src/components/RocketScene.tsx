"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import * as THREE from "three";

function RocketModel({ onLaunchComplete }: { onLaunchComplete: () => void }) {
  const rocketRef = useRef<THREE.Group>(null);
  const fireRef = useRef<THREE.Mesh>(null);
  const [launched, setLaunched] = useState(false);

  useFrame((state) => {
    if (!rocketRef.current) return;
    const t = state.clock.getElapsedTime();

    // 1. Continuous Spin
    rocketRef.current.rotation.y += 0.02;

    // 2. Snappier Timing Physics
    if (t < 1.0) {
      // Rise quickly into frame
      rocketRef.current.position.y = THREE.MathUtils.lerp(-10, -1, t);
    } else if (t >= 1.0 && t < 2.0) {
      // Hover and build tension (rumble)
      rocketRef.current.position.y = -1 + Math.sin(t * 20) * 0.02;
    } else if (t >= 2.0) {
      // Exponential Blast Off!
      const acceleration = Math.pow(t - 2.0, 3) * 3; 
      rocketRef.current.position.y = -1 + acceleration;
      
      // Trigger the transition when it leaves the screen
      if (!launched && rocketRef.current.position.y > 20) {
        setLaunched(true);
        onLaunchComplete();
      }
    }

    // 3. Aggressive Fire Flicker
    if (fireRef.current) {
      fireRef.current.scale.y = 1 + Math.random() * 1.2;
      fireRef.current.scale.x = 1 + Math.random() * 0.3;
      fireRef.current.scale.z = 1 + Math.random() * 0.3;
    }
  });

  return (
    <group ref={rocketRef} position={[0, -10, 0]}>
      {/* Rocket Body */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.8, 1, 4, 32]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.6} roughness={0.2} />
      </mesh>

      {/* Nose Cone */}
      <mesh position={[0, 4.5, 0]}>
        <coneGeometry args={[0.8, 1.5, 32]} />
        <meshStandardMaterial color="#9333ea" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Fins */}
      <group position={[0, 0.5, 0]}>
        {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((rot, i) => (
          <mesh key={i} rotation={[0, rot, 0]} position={[0, 0, 0]}>
            <mesh position={[1, 0, 0]} rotation={[0, 0, -Math.PI / 6]}>
              <boxGeometry args={[1, 1.5, 0.2]} />
              <meshStandardMaterial color="#9333ea" metalness={0.5} roughness={0.4} />
            </mesh>
          </mesh>
        ))}
      </group>

      {/* Engine Nozzle */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 0.5, 32]} />
        <meshStandardMaterial color="#374151" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Ignition Fire */}
      <mesh ref={fireRef} position={[0, -1.5, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.6, 3, 16]} />
        <meshStandardMaterial color="#f97316" emissive="#ef4444" emissiveIntensity={3} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function RocketScene({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="absolute inset-0 z-50 bg-[#0a001a] pointer-events-none">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <directionalLight position={[-10, 5, -10]} intensity={1} color="#9333ea" />
        
        {/* The Animated 3D Rocket */}
        <RocketModel onLaunchComplete={onComplete} />

        {/* High-quality starfield background */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}