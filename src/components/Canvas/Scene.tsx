import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Workspace3D } from './Workspace3D';
import { SkillsPlanet3D } from './SkillsPlanet3D';

interface SceneProps {
  scrollOffset: number;
  activeSection: string;
}

const CameraRig: React.FC<{ scrollOffset: number; activeSection: string }> = ({ scrollOffset, activeSection }) => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame((state) => {
    if (!cameraRef.current) return;

    let targetX = 0;
    let targetY = 2;
    let targetZ = 8;
    let targetRotX = -0.1;

    if (activeSection === 'hero') {
      targetX = state.pointer.x * 0.8;
      targetY = 2 + state.pointer.y * 0.5;
      targetZ = 8;
    } else if (activeSection === 'about') {
      // Zoom into monitor portal
      targetX = 0;
      targetY = 1.2;
      targetZ = 3.5;
    } else if (activeSection === 'skills') {
      // Move camera out into space for Skills Planet
      targetX = 0;
      targetY = 0;
      targetZ = 9;
    } else if (activeSection === 'services' || activeSection === 'projects') {
      targetX = state.pointer.x * 1.2;
      targetY = 1;
      targetZ = 7.5;
    } else if (activeSection === 'contact') {
      targetX = 0;
      targetY = 0.5;
      targetZ = 6;
    }

    cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, targetX, 0.05);
    cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, targetY, 0.05);
    cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, targetZ, 0.05);
    cameraRef.current.rotation.x = THREE.MathUtils.lerp(cameraRef.current.rotation.x, targetRotX, 0.05);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={50} position={[0, 2, 8]} />;
};

export const Scene: React.FC<SceneProps> = ({ scrollOffset, activeSection }) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <CameraRig scrollOffset={scrollOffset} activeSection={activeSection} />
        <ambientLight intensity={0.6} />

        {/* 3D Workspace for Hero and About */}
        {(activeSection === 'hero' || activeSection === 'about') && (
          <Workspace3D scrollOffset={scrollOffset} />
        )}

        {/* 3D Skills Planet for Skills section */}
        {activeSection === 'skills' && (
          <SkillsPlanet3D scrollProgress={scrollOffset} />
        )}
      </Canvas>
    </div>
  );
};
