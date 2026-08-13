import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const Workspace3D: React.FC<{ scrollOffset: number }> = ({ scrollOffset }) => {
  const groupRef = useRef<THREE.Group>(null);
  const laptopScreenRef = useRef<THREE.Mesh>(null);
  const monitorScreenRef = useRef<THREE.Mesh>(null);
  const hologramRingRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle floating and parallax based on mouse
      const mouseX = state.pointer.x * 0.3;
      const mouseY = state.pointer.y * 0.2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY * 0.5, 0.05);

      // Scroll effect on workspace
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, -scrollOffset * 4, 0.05);
    }

    if (hologramRingRef.current) {
      hologramRingRef.current.rotation.y += delta * 0.5;
      hologramRingRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Ambient Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} color="#00E5FF" intensity={3} distance={15} />
      <pointLight position={[-5, 3, -2]} color="#7C3AED" intensity={4} distance={15} />
      <directionalLight position={[0, 8, 5]} intensity={1.2} color="#FFFFFF" />

      {/* Cyber Desk Surface */}
      <mesh position={[0, -0.4, 0]} receiveShadow>
        <boxGeometry args={[14, 0.4, 6]} />
        <meshStandardMaterial color="#0A0E1A" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Desk Neon Border Strip */}
      <mesh position={[0, -0.19, 3.01]}>
        <boxGeometry args={[14, 0.04, 0.05]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>

      {/* MAIN CURVED MONITOR */}
      <group position={[0, 2.2, -1.8]}>
        {/* Monitor Frame */}
        <mesh>
          <boxGeometry args={[6.5, 3.8, 0.2]} />
          <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.9} />
        </mesh>
        
        {/* Monitor Screen (Glowing Code Interface) */}
        <mesh ref={monitorScreenRef} position={[0, 0, 0.11]}>
          <planeGeometry args={[6.2, 3.5]} />
          <meshBasicMaterial color="#050B14">
            {/* Subtle glow shader/canvas texture simulated */}
          </meshBasicMaterial>
        </mesh>

        {/* Screen Content Graphic (Glowing Lines) */}
        <group position={[0, 0, 0.12]}>
          {/* Header Bar */}
          <mesh position={[0, 1.4, 0]}>
            <planeGeometry args={[5.8, 0.3]} />
            <meshBasicMaterial color="#00E5FF" transparent opacity={0.3} />
          </mesh>
          {/* Simulated Code Lines */}
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh key={i} position={[-1.5, 0.9 - i * 0.3, 0]}>
              <planeGeometry args={[2.5 + (i % 3) * 0.6, 0.12]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#00E5FF" : "#7C3AED"} transparent opacity={0.8} />
            </mesh>
          ))}
          {/* Simulated Growth Chart Graphic on Right */}
          <mesh position={[1.5, 0, 0]}>
            <planeGeometry args={[2.2, 2.2]} />
            <meshBasicMaterial color="#00FFB2" transparent opacity={0.2} />
          </mesh>
        </group>

        {/* Monitor Stand */}
        <mesh position={[0, -2.1, 0.2]}>
          <cylinderGeometry args={[0.2, 0.5, 0.8, 16]} />
          <meshStandardMaterial color="#1F2937" metalness={0.9} />
        </mesh>
        <mesh position={[0, -2.4, 0.4]}>
          <boxGeometry args={[2, 0.1, 1.5]} />
          <meshStandardMaterial color="#111827" metalness={0.9} />
        </mesh>

        {/* LED Backlight Glow */}
        <pointLight position={[0, 0, -0.5]} color="#7C3AED" intensity={6} distance={6} />
      </group>

      {/* SLEEK HIGH-TECH LAPTOP */}
      <group position={[-3.2, 0.1, 0.5]} rotation={[0, 0.3, 0]}>
        {/* Base */}
        <mesh>
          <boxGeometry args={[2.8, 0.15, 2.0]} />
          <meshStandardMaterial color="#1F2937" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Keyboard Glow */}
        <mesh position={[0, 0.08, -0.1]}>
          <planeGeometry args={[2.4, 1.2]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.4} />
        </mesh>
        {/* Screen */}
        <group position={[0, 1.0, -0.9]} rotation={[-0.3, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.8, 1.8, 0.1]} />
            <meshStandardMaterial color="#111827" metalness={0.9} />
          </mesh>
          <mesh ref={laptopScreenRef} position={[0, 0, 0.06]}>
            <planeGeometry args={[2.6, 1.6]} />
            <meshBasicMaterial color="#00FFB2" transparent opacity={0.6} />
          </mesh>
        </group>
      </group>

      {/* MECHANICAL RGB KEYBOARD & MOUSE */}
      <group position={[0, 0.05, 1.2]}>
        {/* Keyboard Base */}
        <mesh>
          <boxGeometry args={[3.2, 0.12, 1.2]} />
          <meshStandardMaterial color="#1F2937" metalness={0.8} />
        </mesh>
        {/* Key Underglow */}
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[3.0, 0.02, 1.0]} />
          <meshBasicMaterial color="#7C3AED" />
        </mesh>
        {/* Mouse */}
        <mesh position={[2.4, 0.06, 0.2]}>
          <boxGeometry args={[0.6, 0.2, 1.0]} />
          <meshStandardMaterial color="#111827" metalness={0.9} />
        </mesh>
        <pointLight position={[2.4, 0.2, 0.2]} color="#00E5FF" intensity={1} distance={2} />
      </group>

      {/* CYBER MUG WITH STEAM */}
      <group position={[3.2, 0.3, 0.8]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.25, 0.6, 16]} />
          <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* Mug Logo Accent */}
        <mesh position={[0, 0, 0.31]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
      </group>

      {/* FUTURISTIC CYBER PLANT */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} position={[3.8, 0.8, -1.2]}>
        <group>
          {/* Pot */}
          <mesh>
            <cylinderGeometry args={[0.4, 0.3, 0.8, 12]} />
            <meshStandardMaterial color="#1F2937" metalness={0.8} />
          </mesh>
          {/* Glowing Leaves */}
          <mesh position={[0, 0.6, 0]}>
            <icosahedronGeometry args={[0.5, 1]} />
            <MeshWobbleMaterial color="#00FFB2" factor={0.4} speed={2} wireframe />
          </mesh>
        </group>
      </Float>

      {/* FLOATING HOLOGRAM RINGS (Awwwards Style) */}
      <group ref={hologramRingRef} position={[0, 3.8, -1]}>
        <mesh>
          <torusGeometry args={[2.5, 0.03, 16, 100]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[3.2, 0.02, 16, 100]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.4} />
        </mesh>
      </group>

      {/* AMBIENT DUST / LIGHT PARTICLES */}
      <group position={[0, 2, 0]}>
        {Array.from({ length: 45 }).map((_, i) => {
          const x = (Math.random() - 0.5) * 12;
          const y = Math.random() * 5;
          const z = (Math.random() - 0.5) * 8;
          return (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#00E5FF" : "#00FFB2"} transparent opacity={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};
