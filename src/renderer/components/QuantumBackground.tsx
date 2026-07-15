import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function QuantumParticles() {
  const ref = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 40;
      positions[i3 + 2] = (Math.random() - 0.5) * 20;
      
      const color = new THREE.Color();
      const hue = Math.random() > 0.5 ? 0.4 : 0.15;
      color.setHSL(hue, 1, 0.6);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }
    
    return { positions, colors };
  }, []);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.03;
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });
  
  return (
    <Points ref={ref} positions={particles.positions} colors={particles.colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00ffaa"
        size={0.12}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function EnergyField() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      meshRef.current.rotation.x = Math.sin(time * 0.15) * 0.3;
      meshRef.current.rotation.y = time * 0.2;
      meshRef.current.scale.setScalar(1 + Math.sin(time * 0.4) * 0.15);
    }
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0, -8]}>
      <torusGeometry args={[4, 1, 16, 32]} />
      <meshStandardMaterial
        color="#00ffaa"
        emissive="#ffd700"
        emissiveIntensity={0.4}
        wireframe
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

export const QuantumBackground: React.FC = () => {
  const [particles, setParticles] = React.useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newParticles: Array<{ id: number; x: number; y: number; delay: number }> = [];
    for (let i = 0; i < 15; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 20
      });
    }
    setParticles(newParticles);
  }, []);
  
  return (
    <div className="quantum-bg">
      <div className="energy-wave"></div>
      <div className="energy-grid"></div>
      <div className="energy-scan"></div>
      
      {/* Quantum Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="quantum-particle"
          style={{
            top: `${particle.y}%`,
            left: `${particle.x}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${20 + Math.random() * 10}s`
          }}
        />
      ))}
      
      {/* Quantum Ripples */}
      {[20, 50, 80].map((top, i) => (
        [30, 60].map((left, j) => (
          <div
            key={`ripple-${i}-${j}`}
            className="quantum-ripple"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animationDelay: `${(i + j) * 1.3}s`
            }}
          />
        ))
      )).flat()}
      
      <Canvas
        camera={{ position: [0, 0, 12], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ffaa" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffd700" />
        <QuantumParticles />
        <EnergyField />
      </Canvas>
    </div>
  );
};

