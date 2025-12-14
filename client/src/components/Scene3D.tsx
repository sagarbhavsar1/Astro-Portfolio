import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

// Enhanced nebula particles
function NebulaParticles() {
  const groupRef = useRef<THREE.Group>(null!);

  const { positions, colors, sizes } = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const colorPalette = [
      new THREE.Color('#4a0080'), // Deep purple
      new THREE.Color('#1a0040'), // Dark purple
      new THREE.Color('#0a2050'), // Deep blue
      new THREE.Color('#300a40'), // Magenta-purple
    ];

    for (let i = 0; i < count; i++) {
      // Spherical cloud distribution
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);
      const r = 2 + Math.random() * 4;

      positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(theta);

      // Mixed colors
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = 0.01 + Math.random() * 0.03;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x -= delta / 20;
      groupRef.current.rotation.y -= delta / 25;
    }
  });

  return (
    <group ref={groupRef}>
      <Points positions={positions} stride={3} frustumCulled={false}>
        <bufferAttribute attach="geometry-attributes-color" args={[colors, 3]} />
        <PointMaterial
          transparent
          vertexColors
          size={0.02}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

// Warm-colored orbiting particles
function OrbitingParticles(props: any) {
  const ref = useRef<THREE.Points>(null!);

  const sphere = useMemo(() => {
    const temp = new Float32Array(6000 * 3);
    for (let i = 0; i < 6000; i++) {
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);
      const r = 1.5 + Math.random() * 2;

      const x = r * Math.sin(theta) * Math.cos(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(theta);

      temp[i * 3] = x;
      temp[i * 3 + 1] = y;
      temp[i * 3 + 2] = z;
    }
    return temp;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 12;
      ref.current.rotation.y -= delta / 18;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#F97316"
          size={0.004}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

// Enhanced floating crystal shapes
function CrystalShape({ position, color, size = 0.5 }: { position: [number, number, number], color: string, size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.cos(t / 4) / 2;
      meshRef.current.rotation.y = Math.sin(t / 4) / 2;
      meshRef.current.rotation.z = Math.sin(t / 1.5) / 2;
      meshRef.current.position.y = position[1] + Math.sin(t / 1.5) / 4;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[size, 0]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

// Star layer
function StarLayer({ count = 5000, radius = 100 }: { count?: number; radius?: number }) {
  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * (0.5 + Math.random() * 0.5);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Slight color variation
      const brightness = 0.7 + Math.random() * 0.3;
      colors[i * 3] = brightness;
      colors[i * 3 + 1] = brightness;
      colors[i * 3 + 2] = brightness + Math.random() * 0.1;

      sizes[i] = Math.random() * 2;
    }

    return { positions, colors, sizes };
  }, [count, radius]);

  return (
    <Points positions={positions} stride={3} frustumCulled={false}>
      <bufferAttribute attach="geometry-attributes-color" args={[colors, 3]} />
      <PointMaterial
        transparent
        vertexColors
        size={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10 bg-black">
      <Canvas camera={{ position: [0, 0, 3] }} dpr={[1, 2]}>
        <color attach="background" args={['#020206']} />
        <fog attach="fog" args={['#020206', 5, 15]} />

        <ambientLight intensity={0.15} />
        <pointLight position={[10, 10, 10]} intensity={3} color="#F97316" distance={25} decay={2} />
        <pointLight position={[-10, -10, -10]} intensity={2} color="#EF4444" distance={25} decay={2} />
        <pointLight position={[0, 0, 5]} intensity={1} color="#ffffff" distance={15} />

        {/* Nebula background */}
        <NebulaParticles />

        {/* Orbiting warm particles */}
        <OrbitingParticles />

        {/* Star field */}
        <StarLayer count={4000} radius={80} />

        {/* Crystal shapes */}
        <CrystalShape position={[1.5, 0.5, 0]} color="#F97316" size={0.4} />
        <CrystalShape position={[-1.5, -0.5, 0]} color="#EF4444" size={0.35} />
        <CrystalShape position={[0, -1.2, 0.5]} color="#F59E0B" size={0.3} />
        <CrystalShape position={[-0.8, 1, -0.5]} color="#8B5CF6" size={0.25} />

        <Environment preset="night" />

        {/* Post-processing */}
        <EffectComposer>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0.3}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <Vignette
            offset={0.3}
            darkness={0.8}
            blendFunction={BlendFunction.NORMAL}
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.001, 0.001)}
          />
        </EffectComposer>
      </Canvas>

      {/* Subtle overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none" />
    </div>
  );
}
