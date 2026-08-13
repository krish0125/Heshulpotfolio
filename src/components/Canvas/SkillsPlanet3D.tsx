import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS_DATA } from '../../data/portfolioData';

export const SkillsPlanet3D: React.FC<{ scrollProgress: number }> = ({ scrollProgress }) => {
  const planetRef = useRef<THREE.Group>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.2;
    }
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y -= delta * 0.15;
      orbitGroupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group position={[0, 0, -2]}>
      {/* Central Glowing Planet */}
      <group ref={planetRef}>
        {/* Core Sphere */}
        <mesh>
          <sphereGeometry args={[2.0, 32, 32]} />
          <meshStandardMaterial color="#0A0E2A" roughness={0.1} metalness={0.9} wireframe />
        </mesh>
        
        {/* Inner Glowing Core */}
        <mesh>
          <sphereGeometry args={[1.6, 24, 24]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.3} />
        </mesh>

        {/* Outer Shield Rings */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.8, 0.02, 16, 100]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Orbiting Technology Nodes */}
      <group ref={orbitGroupRef}>
        {SKILLS_DATA.map((skill, index) => {
          const angle = (index / SKILLS_DATA.length) * Math.PI * 2;
          const radius = 4.2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = (index % 2 === 0 ? 1 : -1) * 0.8;

          return (
            <Float key={skill.name} speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={[x, y, z]}>
              <mesh>
                <sphereGeometry args={[0.25, 16, 16]} />
                <meshBasicMaterial color={skill.color} />
              </mesh>

              {/* Connector beam to core */}
              <line>
                <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-x, -y, -z)])} />
                <lineBasicMaterial attach="material" color={skill.color} transparent opacity={0.2} />
              </line>

              {/* HTML Badge Overlay */}
              <Html distanceFactor={10} position={[0, 0.4, 0]} center>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-500/40 text-xs font-space font-semibold text-white whitespace-nowrap shadow-neonCyan hover:scale-110 transition-transform cursor-pointer">
                  <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: skill.color }} />
                  <span>{skill.name}</span>
                </div>
              </Html>
            </Float>
          );
        })}
      </group>
    </group>
  );
};
