import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function Cup() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={group} dispose={null} scale={1.2}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Cup Body */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1, 0.7, 2.5, 32]} />
          <meshStandardMaterial color="#FFFDF8" roughness={0.2} metalness={0.1} />
        </mesh>
        
        {/* Cup Lid */}
        <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.05, 1.05, 0.2, 32]} />
          <meshStandardMaterial color="#21140E" roughness={0.8} />
        </mesh>

        {/* Cup Sleeve */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.01, 0.82, 1, 32]} />
          <meshStandardMaterial color="#C98A4A" roughness={0.9} />
        </mesh>

        {/* Logo Mark on Sleeve */}
        <mesh position={[0, 0, 1.02]} rotation={[0, 0, 0]}>
          <circleGeometry args={[0.3, 32]} />
          <meshStandardMaterial color="#E8793A" roughness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

export default function CoffeeCup3D() {
  return (
    <div className="w-full h-full min-h-[300px] pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <Environment preset="city" />
        <Cup />
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2 + 0.2} minPolarAngle={Math.PI / 2 - 0.4} />
      </Canvas>
    </div>
  );
}
