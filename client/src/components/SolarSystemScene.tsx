import { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, Stars, useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';

// Import textures
import earthTexture from '@assets/generated_images/seamless_earth_texture_map.png';
import sunTexture from '@assets/generated_images/seamless_sun_surface_texture.png';
import marsTexture from '@assets/generated_images/seamless_mars_texture_map.png';
import jupiterTexture from '@assets/generated_images/seamless_jupiter_texture_map.png';

// Planet Component
function Planet({ position, textureUrl, size, rotationSpeed = 0.002, glowColor, label }: any) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const texture = useTexture(textureUrl);
  
  // Handle potentially different texture return types
  const map = useMemo(() => {
    if (Array.isArray(texture)) return texture[0];
    if (texture instanceof THREE.Texture) return texture;
    // Fallback for object map (though useTexture(string) usually returns Texture)
    return Object.values(texture)[0] as THREE.Texture;
  }, [texture]);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial map={map} metalness={0.4} roughness={0.7} />
      </mesh>
      
      {/* Atmosphere Glow */}
      <mesh scale={[1.1, 1.1, 1.1]}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>
      
      {/* Label */}
      {label && (
        <Text
          position={[0, size + 1.5, 0]}
          fontSize={1}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/spacegrotesk/v13/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-gOoraIAEj49.woff"
        >
          {label}
        </Text>
      )}
    </group>
  );
}

// Procedural Planet for those without textures
function ProceduralPlanet({ position, size, color, rotationSpeed = 0.002, ring, label }: any) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.8} />
      </mesh>
      
      {/* Rings for Saturn/Uranus */}
      {ring && (
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[size * 1.4, size * 2.2, 64]} />
          <meshStandardMaterial color={ring} side={THREE.DoubleSide} transparent opacity={0.6} />
        </mesh>
      )}

       {/* Label */}
       {label && (
        <Text
          position={[0, size + (ring ? 3 : 1.5), 0]}
          fontSize={1}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/spacegrotesk/v13/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-gOoraIAEj49.woff"
        >
          {label}
        </Text>
      )}
    </group>
  );
}

export default function SolarSystemScene() {
  const scroll = useScroll();
  
  // Ref to animate camera based on scroll
  useFrame((state) => {
    // Calculate current scroll position (0 to 1)
    const offset = scroll.offset;
    
    // Move camera along Z axis (zooming through space)
    // Mapping:
    // 0.0 - Earth (0, 0, 0)
    // 0.12 - Sun (0, 0, -40)
    // 0.25 - Jupiter (0, 0, -80)
    // 0.37 - Saturn (0, 0, -120)
    // 0.50 - Mars (0, 0, -160)
    // 0.62 - Uranus (0, 0, -200)
    // 0.75 - Neptune (0, 0, -240)
    // 0.87 - Venus (0, 0, -280)
    // 1.00 - Mercury (0, 0, -320)
    
    // Distance multiplier needs to match the spacing of planets
    const targetZ = -offset * 320; 
    
    // Smooth camera movement
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ + 15, 0.08);
    // Add some parallax/sway on X
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(offset * Math.PI * 6) * 3, 0.08); 
    
    // Look ahead slightly to keep focus
    state.camera.lookAt(0, 0, targetZ - 50);
  });

  return (
    <group>
      {/* 1. Earth - Home/About (Start) */}
      <Planet 
        position={[0, 0, 0]} 
        textureUrl={earthTexture} 
        size={2.5} 
        glowColor="#4aa6ff"
        label="HOME"
      />

      {/* 2. Sun - Skills */}
      <Planet 
        position={[0, 0, -40]} 
        textureUrl={sunTexture} 
        size={5} 
        glowColor="#ffaa00"
        label="SKILLS"
      />

      {/* 3. Jupiter - Experience */}
      <Planet 
        position={[0, 0, -80]} 
        textureUrl={jupiterTexture} 
        size={4} 
        glowColor="#e3b984"
        label="EXPERIENCE"
      />

      {/* 4. Saturn - Reviews */}
      <ProceduralPlanet 
        position={[0, 0, -120]} 
        size={3.5} 
        color="#EAD6B8" 
        ring="#C5A481"
        label="REVIEWS"
      />

      {/* 5. Mars - Projects */}
      <Planet 
        position={[0, 0, -160]} 
        textureUrl={marsTexture} 
        size={2.2} 
        glowColor="#ff4400"
        label="PROJECTS"
      />

      {/* 6. Uranus - Leadership */}
      <ProceduralPlanet 
        position={[0, 0, -200]} 
        size={3} 
        color="#add8e6" 
        ring="#ffffff"
        label="LEADERSHIP"
      />

      {/* 7. Neptune - Education */}
      <ProceduralPlanet 
        position={[0, 0, -240]} 
        size={2.9} 
        color="#3f51b5" 
        label="EDUCATION"
      />
      
      {/* 8. Venus - Philosophy */}
      <ProceduralPlanet 
        position={[0, 0, -280]} 
        size={2.4} 
        color="#e6c288" 
        label="PHILOSOPHY"
      />

       {/* 9. Mercury - Contact */}
       <ProceduralPlanet 
        position={[0, 0, -320]} 
        size={1.5} 
        color="#a9a9a9" 
        label="CONTACT"
      />

      <Stars radius={200} depth={50} count={10000} factor={4} saturation={1} fade speed={2} />
      
      {/* Ambient Lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
      <pointLight position={[0, 0, -40]} intensity={2} color="#ffaa00" distance={100} /> {/* Sun Light */}
    </group>
  );
}
