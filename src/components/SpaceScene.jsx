import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// Custom component to tilt the camera based on mouse movement
function ParallaxHandler() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouse.current.y = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    // Smooth camera tilt
    camera.position.x += (mouse.current.x * 2 - camera.position.x) * 0.05;
    camera.position.y += (-mouse.current.y * 2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Stylized hologram Earth with grids and glowing shell
function HologramEarth() {
  const earthRef = useRef();
  const gridRef = useRef();
  
  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (earthRef.current) {
      earthRef.current.rotation.y = elapsed * 0.08;
    }
    if (gridRef.current) {
      gridRef.current.rotation.y = -elapsed * 0.05;
      gridRef.current.rotation.x = Math.sin(elapsed * 0.05) * 0.1;
    }
  });

  const markers = [
    { pos: [1.3, 1.1, 1.1], label: "Sri Eshwar College", color: "#00f0ff" },
    { pos: [-1.5, 0.7, 1.2], label: "Hackathon Arena", color: "#ff007f" },
    { pos: [0.6, -1.4, 1.2], label: "MERN Dev Lab", color: "#9d00ff" }
  ];

  const texture = React.useMemo(() => {
    return new THREE.TextureLoader().load('https://unpkg.com/three-globe/example/img/earth-dark.jpg');
  }, []);

  return (
    <group>
      {/* Primary Globe - Textured Earth */}
      <group ref={earthRef}>
        <mesh>
          <sphereGeometry args={[2.0, 64, 64]} />
          <meshBasicMaterial 
            map={texture}
            transparent 
            opacity={0.65} 
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Markers on Earth */}
        {markers.map((marker, i) => (
          <group key={i} position={marker.pos}>
            {/* Core Pin */}
            <mesh>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshBasicMaterial color={marker.color} />
            </mesh>
            
            {/* Glowing Aura Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.1, 0.16, 32]} />
              <meshBasicMaterial color={marker.color} transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>

            {/* Radar wave ping */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.18, 0.22, 32]} />
              <meshBasicMaterial color={marker.color} transparent opacity={0.2} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Outer Glow Shield */}
      <mesh>
        <sphereGeometry args={[2.08, 32, 32]} />
        <meshBasicMaterial 
          color="#9d00ff" 
          transparent 
          opacity={0.08} 
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Orbit Rings / Latitude-Longitude Grid lines */}
      <mesh ref={gridRef}>
        <sphereGeometry args={[2.02, 16, 16]} />
        <meshBasicMaterial 
          color="#0072ff" 
          wireframe 
          transparent 
          opacity={0.15} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Procedural satellites orbiting the globe
function Satellites() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Satellite 1 */}
      <group position={[3.8, 0.5, 0]}>
        <Float speed={2} floatIntensity={0.5}>
          {/* Main bus */}
          <mesh>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
          {/* Solar Panel Left */}
          <mesh position={[-0.25, 0, 0]}>
            <boxGeometry args={[0.3, 0.08, 0.02]} />
            <meshBasicMaterial color="#0072ff" wireframe />
          </mesh>
          {/* Solar Panel Right */}
          <mesh position={[0.25, 0, 0]}>
            <boxGeometry args={[0.3, 0.08, 0.02]} />
            <meshBasicMaterial color="#0072ff" wireframe />
          </mesh>
        </Float>
      </group>

      {/* Satellite 2 */}
      <group position={[-2.8, -1.2, 2.5]}>
        <Float speed={1.5} floatIntensity={0.4}>
          <mesh>
            <cylinderGeometry args={[0.1, 0.1, 0.3, 8]} />
            <meshBasicMaterial color="#ff007f" wireframe />
          </mesh>
        </Float>
      </group>
    </group>
  );
}

// Nebula Starfield
function ParticleField() {
  const particlesRef = useRef();

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  const count = 350;
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 5 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.05} 
        color="#00f0ff" 
        transparent 
        opacity={0.6} 
        sizeAttenuation 
      />
    </points>
  );
}

export default function SpaceScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#9d00ff" />
        
        <HologramEarth />
        <Satellites />
        <ParticleField />
        
        {/* Subtle standard stars layer */}
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0.5} fade speed={1.5} />
        
        <ParallaxHandler />
      </Canvas>
    </div>
  );
}
