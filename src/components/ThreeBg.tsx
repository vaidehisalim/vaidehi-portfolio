"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";

// Individual components of the ESP32 Board
function ESP32BoardInstance() {
  const boardRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  const [targetRotY, setTargetRotY] = useState(0);
  const [targetRotX, setTargetRotX] = useState(0);

  useFrame((state) => {
    if (!boardRef.current) return;

    // Slow continuous rotation + mouse interaction
    const time = state.clock.getElapsedTime();
    
    // Smooth follow mouse
    const rotX = (mouse.y * 0.3);
    const rotY = (mouse.x * 0.4);
    
    boardRef.current.rotation.y = THREE.MathUtils.lerp(boardRef.current.rotation.y, rotY + time * 0.05, 0.05);
    boardRef.current.rotation.x = THREE.MathUtils.lerp(boardRef.current.rotation.x, rotX + 0.2, 0.05);
    boardRef.current.rotation.z = Math.sin(time * 0.2) * 0.03; // Gentle wobble
    
    // Float effect
    boardRef.current.position.y = Math.sin(time * 0.5) * 0.15;
  });

  return (
    <group ref={boardRef} rotation={[0.2, 0, 0]}>
      {/* Main PCB Board wireframe */}
      <mesh>
        <boxGeometry args={[4.2, 0.08, 3]} />
        <meshBasicMaterial 
          color="#3b82f6" 
          wireframe 
          transparent 
          opacity={0.3} 
        />
      </mesh>
      
      {/* Glowing board outline edges */}
      <lineSegments>
        <edgesGeometry attach="geometry" args={[new THREE.BoxGeometry(4.2, 0.08, 3)]} />
        <lineBasicMaterial attach="material" color="#6366f1" linewidth={2} transparent opacity={0.6} />
      </lineSegments>

      {/* Main SoC Chip (ESP32-S3) */}
      <mesh position={[0.5, 0.1, 0]}>
        <boxGeometry args={[1.5, 0.12, 1.5]} />
        <meshBasicMaterial 
          color="#a855f7" 
          wireframe 
          transparent 
          opacity={0.4} 
        />
      </mesh>
      <lineSegments position={[0.5, 0.1, 0]}>
        <edgesGeometry attach="geometry" args={[new THREE.BoxGeometry(1.5, 0.12, 1.5)]} />
        <lineBasicMaterial attach="material" color="#c084fc" transparent opacity={0.8} />
      </lineSegments>

      {/* Antenna lines representing Wi-Fi/Bluetooth grid */}
      <mesh position={[-1.7, 0.1, 0]}>
        <boxGeometry args={[0.4, 0.05, 2.4]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Connectors / Capacitor wireframes */}
      <mesh position={[-0.8, 0.1, 0.8]}>
        <boxGeometry args={[0.5, 0.15, 0.5]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.4} />
      </mesh>
      <mesh position={[-0.8, 0.1, -0.8]}>
        <boxGeometry args={[0.4, 0.15, 0.4]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Pins along the top and bottom sides */}
      {Array.from({ length: 12 }).map((_, i) => {
        const xOffset = -1.6 + (i * 0.3);
        return (
          <group key={i}>
            {/* Top row pins */}
            <mesh position={[xOffset, -0.1, 1.45]}>
              <boxGeometry args={[0.08, 0.25, 0.08]} />
              <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
            </mesh>
            {/* Bottom row pins */}
            <mesh position={[xOffset, -0.1, -1.45]}>
              <boxGeometry args={[0.08, 0.25, 0.08]} />
              <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Background animated star/particle field
function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = time * 0.01;
  });

  const particleCount = 180;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 12;
    positions[i + 1] = (Math.random() - 0.5) * 12;
    positions[i + 2] = (Math.random() - 0.5) * 12;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#a855f7"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.5}
      />
    </points>
  );
}

export default function ThreeBg() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <ESP32BoardInstance />
        <Particles />
      </Canvas>
    </div>
  );
}
