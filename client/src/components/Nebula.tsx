import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NebulaCloudProps {
  position: [number, number, number];
  scale?: number;
  color1?: string;
  color2?: string;
  opacity?: number;
  rotationSpeed?: number;
}

// Individual nebula cloud mesh
function NebulaCloud({ 
  position, 
  scale = 1, 
  color1 = '#4a1a7a', 
  color2 = '#1a4a7a',
  opacity = 0.15,
  rotationSpeed = 0.0001
}: NebulaCloudProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(color1) },
        uColor2: { value: new THREE.Color(color2) },
        uOpacity: { value: opacity },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform float uOpacity;
        
        varying vec2 vUv;
        varying vec3 vPosition;
        
        // Simplex noise functions
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
        vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
        
        float snoise(vec3 v) {
          const vec2 C = vec2(1.0/6.0, 1.0/3.0);
          const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
          
          vec3 i = floor(v + dot(v, C.yyy));
          vec3 x0 = v - i + dot(i, C.xxx);
          
          vec3 g = step(x0.yzx, x0.xyz);
          vec3 l = 1.0 - g;
          vec3 i1 = min(g.xyz, l.zxy);
          vec3 i2 = max(g.xyz, l.zxy);
          
          vec3 x1 = x0 - i1 + C.xxx;
          vec3 x2 = x0 - i2 + C.yyy;
          vec3 x3 = x0 - D.yyy;
          
          i = mod289(i);
          vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
          
          float n_ = 0.142857142857;
          vec3 ns = n_ * D.wyz - D.xzx;
          
          vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
          
          vec4 x_ = floor(j * ns.z);
          vec4 y_ = floor(j - 7.0 * x_);
          
          vec4 x = x_ *ns.x + ns.yyyy;
          vec4 y = y_ *ns.x + ns.yyyy;
          vec4 h = 1.0 - abs(x) - abs(y);
          
          vec4 b0 = vec4(x.xy, y.xy);
          vec4 b1 = vec4(x.zw, y.zw);
          
          vec4 s0 = floor(b0)*2.0 + 1.0;
          vec4 s1 = floor(b1)*2.0 + 1.0;
          vec4 sh = -step(h, vec4(0.0));
          
          vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
          vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
          
          vec3 p0 = vec3(a0.xy, h.x);
          vec3 p1 = vec3(a0.zw, h.y);
          vec3 p2 = vec3(a1.xy, h.z);
          vec3 p3 = vec3(a1.zw, h.w);
          
          vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
          p0 *= norm.x;
          p1 *= norm.y;
          p2 *= norm.z;
          p3 *= norm.w;
          
          vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
          m = m * m;
          return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
        }
        
        float fbm(vec3 p) {
          float value = 0.0;
          float amplitude = 0.5;
          float frequency = 1.0;
          
          for (int i = 0; i < 6; i++) {
            value += amplitude * snoise(p * frequency);
            amplitude *= 0.5;
            frequency *= 2.0;
          }
          return value;
        }
        
        void main() {
          vec3 pos = vPosition * 0.01 + vec3(uTime * 0.02);
          
          float noise1 = fbm(pos);
          float noise2 = fbm(pos + vec3(5.2, 1.3, 2.8));
          float noise3 = fbm(pos + vec3(noise1, noise2, noise1 + noise2) * 0.5);
          
          float finalNoise = (noise1 + noise2 + noise3) / 3.0;
          finalNoise = smoothstep(-0.3, 0.8, finalNoise);
          
          vec3 color = mix(uColor1, uColor2, finalNoise);
          
          // Add some variation
          color += vec3(snoise(pos * 2.0)) * 0.1;
          
          // Edge fade based on UV position (for spherical fade)
          float edgeFade = 1.0 - smoothstep(0.3, 0.5, length(vUv - 0.5));
          
          float alpha = finalNoise * uOpacity * edgeFade;
          
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [color1, color2, opacity]);
  
  useFrame((state) => {
    if (meshRef.current) {
      shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;
      meshRef.current.rotation.z += rotationSpeed;
      meshRef.current.rotation.x += rotationSpeed * 0.5;
    }
  });
  
  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <planeGeometry args={[200, 200, 1, 1]} />
      <primitive object={shaderMaterial} attach="material" />
    </mesh>
  );
}

// Main Nebula component with multiple cloud layers
export default function Nebula() {
  return (
    <group>
      {/* Purple/blue nebula - distant background */}
      <NebulaCloud 
        position={[0, 50, -400]} 
        scale={4}
        color1="#1a0a3a"
        color2="#0a1a4a"
        opacity={0.12}
        rotationSpeed={0.00005}
      />
      
      {/* Warm orange/red nebula - mid distance */}
      <NebulaCloud 
        position={[-100, -30, -300]} 
        scale={3}
        color1="#3a1a0a"
        color2="#4a2a1a"
        opacity={0.08}
        rotationSpeed={0.00008}
      />
      
      {/* Cool cyan nebula - accent */}
      <NebulaCloud 
        position={[80, -60, -350]} 
        scale={2.5}
        color1="#0a2a3a"
        color2="#1a3a4a"
        opacity={0.1}
        rotationSpeed={0.00006}
      />
      
      {/* Deep purple nebula - far background */}
      <NebulaCloud 
        position={[0, 0, -500]} 
        scale={6}
        color1="#2a0a4a"
        color2="#0a1a2a"
        opacity={0.06}
        rotationSpeed={0.00003}
      />
      
      {/* Magenta accent nebula */}
      <NebulaCloud 
        position={[150, 100, -450]} 
        scale={2}
        color1="#4a0a3a"
        color2="#3a0a2a"
        opacity={0.07}
        rotationSpeed={0.00007}
      />
    </group>
  );
}
