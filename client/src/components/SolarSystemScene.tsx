import { useRef, useMemo, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';
import EnhancedStarfield from './EnhancedStarfield';
import Nebula from './Nebula';

// Import textures
const earthTexture = '/assets/seamless_earth_texture_map.png';
const sunTexture = '/assets/seamless_sun_surface_texture.png';
const marsTexture = '/assets/seamless_mars_texture_map.png';
const jupiterTexture = '/assets/seamless_jupiter_texture_map.png';
const saturnTexture = '/assets/seamless_saturn_texture_map.png';
const uranusTexture = '/assets/seamless_uranus_texture_map.png';
const neptuneTexture = '/assets/seamless_neptune_texture_map.png';

// Glow texture helper
function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (context) {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.5)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

// Sprite Glow Component - HMR Force Update
function PlanetGlow({ color, size }: { color: string, size: number }) {
  const glowTexture = useMemo(() => createGlowTexture(), []);
  return (
    <sprite scale={[size * 3.0, size * 3.0, 1]} position={[0, 0, -size * 1.2]}>
      <spriteMaterial
        map={glowTexture}
        color={color}
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </sprite>
  );
}

// Enhanced Planet Component with realistic materials
function Planet({
  position,
  textureUrl,
  size,
  rotationSpeed = 0.002,
  atmosphereColor,
  atmosphereIntensity = 0.5,
  label,
  emissive = false,
  emissiveIntensity = 0
}: {
  position: [number, number, number];
  textureUrl: string;
  size: number;
  rotationSpeed?: number;
  atmosphereColor: string;
  atmosphereIntensity?: number;
  label?: string;
  emissive?: boolean;
  emissiveIntensity?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  const texture = useTexture(textureUrl);

  const map = useMemo(() => {
    if (Array.isArray(texture)) return texture[0];
    if (texture instanceof THREE.Texture) return texture;
    return Object.values(texture)[0] as THREE.Texture;
  }, [texture]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} rotation={[0.4, 0, 0]}>
        <sphereGeometry args={[size, 64, 64]} />
        {emissive ? (
          <meshStandardMaterial
            map={map}
            emissive={new THREE.Color(atmosphereColor)}
            emissiveIntensity={emissiveIntensity}
            emissiveMap={map}
            toneMapped={false}
          />
        ) : (
          <meshStandardMaterial
            map={map}
            metalness={0.1}
            roughness={0.8}
          />
        )}
      </mesh>

      {/* Sprite based glow */}
      {!emissive && atmosphereColor && (
        <PlanetGlow color={atmosphereColor} size={size} />
      )}

      {/* Sun glow */}
      {emissive && (
        <PlanetGlow color={atmosphereColor} size={size * 1.5} />
      )}

      {/* Label */}
      {label && (
        <Text
          position={[0, size + 2, 0]}
          fontSize={1.2}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {label}
        </Text>
      )}
    </group>
  );
}

// Enhanced procedural planet for Venus and Mercury
function ProceduralPlanet({
  position,
  size,
  color,
  rotationSpeed = 0.002,
  ring,
  ringTexture,
  atmosphereColor,
  atmosphereIntensity = 0.4,
  label,
  roughness = 0.8,
  metalness = 0.1
}: {
  position: [number, number, number];
  size: number;
  color: string;
  rotationSpeed?: number;
  ring?: string;
  ringTexture?: string;
  atmosphereColor?: string;
  atmosphereIntensity?: number;
  label?: string;
  roughness?: number;
  metalness?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += rotationSpeed * 0.2;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} rotation={[0.4, 0, 0]}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={metalness}
          roughness={roughness}
        />
      </mesh>

      {/* Atmosphere Glow Sprite */}
      {atmosphereColor && (
        <PlanetGlow color={atmosphereColor} size={size} />
      )}

      {/* Enhanced rings for Saturn */}
      {ring && (
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.1, 0]}>
          <ringGeometry args={[size * 1.3, size * 2.4, 128]} />
          <meshStandardMaterial
            color={ring}
            side={THREE.DoubleSide}
            transparent
            opacity={0.7}
            metalness={0.3}
            roughness={0.8}
          />
        </mesh>
      )}

      {/* Label */}
      {label && (
        <Text
          position={[0, size + (ring ? 3.5 : 2), 0]}
          fontSize={1.2}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {label}
        </Text>
      )}
    </group>
  );
}

// Asteroid belt between Mars and Jupiter
function AsteroidBelt({ position, radius, count = 500 }: { position: [number, number, number]; radius: number; count?: number }) {
  const asteroidsRef = useRef<THREE.Points>(null!);

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = radius + (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 3;

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * r + position[2];

      sizes[i] = 0.1 + Math.random() * 0.3;
    }

    return { positions, sizes };
  }, [count, radius, position]);

  useFrame((state) => {
    if (asteroidsRef.current) {
      asteroidsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={asteroidsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#a0a0a0"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

export default function SolarSystemScene() {
  const scroll = useScroll();

  useFrame((state) => {
    const offset = scroll.offset;

    // Camera movement through the solar system
    const targetZ = -offset * 320;

    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ + 15, 0.08);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(offset * Math.PI * 6) * 3, 0.08);

    state.camera.lookAt(0, 0, targetZ - 50);
  });

  return (
    <group>
      {/* Background Elements */}
      <Nebula />
      <EnhancedStarfield />

      {/* 1. Earth - Home/About (Start) */}
      <Planet
        position={[0, 0, 0]}
        textureUrl={earthTexture}
        size={2.5}
        atmosphereColor="#4aa6ff"
        atmosphereIntensity={0.6}
        label="HOME"
      />

      {/* 2. Sun - Skills */}
      <Planet
        position={[0, 0, -40]}
        textureUrl={sunTexture}
        size={12}
        atmosphereColor="#ffaa00"
        emissive={true}
        emissiveIntensity={8}
        label="SKILLS"
      />

      {/* Point light from the sun */}
      <pointLight
        position={[0, 0, -40]}
        intensity={50}
        color="#ffaa00"
        distance={150}
        decay={2}
      />

      {/* 3. Jupiter - Experience */}
      <Planet
        position={[0, 0, -80]}
        textureUrl={jupiterTexture}
        size={7}
        atmosphereColor="#e3b984"
        atmosphereIntensity={0.3}
        label="EXPERIENCE"
      />

      {/* Asteroid belt between Jupiter and Saturn concept */}
      <AsteroidBelt position={[0, 0, -100]} radius={25} count={300} />

      {/* 4. Saturn - Reviews (Now with texture!) */}
      <Suspense fallback={
        <ProceduralPlanet
          position={[0, 0, -120]}
          size={3.5}
          color="#EAD6B8"
          ring="#C5A481"
          atmosphereColor="#e8d4b8"
          atmosphereIntensity={0.3}
          label="CERTIFICATIONS"
        />
      }>
        <Planet
          position={[0, 0, -120]}
          textureUrl={saturnTexture}
          size={6}
          atmosphereColor="#e8d4b8"
          atmosphereIntensity={0.3}
          label="CERTIFICATIONS"
        />
        {/* Saturn's rings */}
        <mesh position={[0, 0, -120]} rotation={[Math.PI / 2.2, 0.1, 0]}>
          <ringGeometry args={[7, 12, 128]} />
          <meshStandardMaterial
            color="#C5A481"
            side={THREE.DoubleSide}
            transparent
            opacity={0.7}
            metalness={0.2}
            roughness={0.9}
          />
        </mesh>
      </Suspense>

      {/* 5. Mars - Projects */}
      <Planet
        position={[0, 0, -160]}
        textureUrl={marsTexture}
        size={1.5}
        atmosphereColor="#ff6644"
        atmosphereIntensity={0.25}
        label="PROJECTS"
      />

      {/* 6. Uranus - Leadership (Now with texture!) */}
      <Suspense fallback={
        <ProceduralPlanet
          position={[0, 0, -200]}
          size={3}
          color="#add8e6"
          ring="#ffffff"
          atmosphereColor="#88ddff"
          atmosphereIntensity={0.4}
          label="LEADERSHIP"
        />
      }>
        <Planet
          position={[0, 0, -200]}
          textureUrl={uranusTexture}
          size={4}
          atmosphereColor="#88ddff"
          atmosphereIntensity={0.4}
          label="LEADERSHIP"
        />
        {/* Uranus's tilted rings */}
        <mesh position={[0, 0, -200]} rotation={[0.1, 0, Math.PI / 2]}>
          <ringGeometry args={[5, 7, 64]} />
          <meshStandardMaterial
            color="#aaccee"
            side={THREE.DoubleSide}
            transparent
            opacity={0.4}
          />
        </mesh>
      </Suspense>

      {/* 7. Neptune - Education (Now with texture!) */}
      <Suspense fallback={
        <ProceduralPlanet
          position={[0, 0, -240]}
          size={2.9}
          color="#3f51b5"
          atmosphereColor="#4466dd"
          atmosphereIntensity={0.5}
          label="EDUCATION"
        />
      }>
        <Planet
          position={[0, 0, -240]}
          textureUrl={neptuneTexture}
          size={4}
          atmosphereColor="#4466dd"
          atmosphereIntensity={0.5}
          label="EDUCATION"
        />
      </Suspense>

      {/* 8. Venus - Philosophy (Enhanced procedural) */}
      <ProceduralPlanet
        position={[0, 0, -280]}
        size={2.2}
        color="#e6c288"
        atmosphereColor="#ffddaa"
        atmosphereIntensity={0.6}
        roughness={0.9}
        label="ABOUT ME"
      />

      {/* 9. Mercury - Contact (Enhanced procedural) */}
      <ProceduralPlanet
        position={[0, 0, -320]}
        size={1.0}
        color="#8a8a8a"
        atmosphereColor="#aaaaaa"
        atmosphereIntensity={0.15}
        roughness={1}
        metalness={0.2}
        label="CONTACT"
      />

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[50, 30, 30]} intensity={0.5} color="#ffffff" />

      {/* Hemisphere light for better ambient */}
      <hemisphereLight
        color="#ffffff"
        groundColor="#222244"
        intensity={0.3}
      />
    </group>
  );
}
