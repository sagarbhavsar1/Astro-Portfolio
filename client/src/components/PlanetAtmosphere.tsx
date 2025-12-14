import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlanetAtmosphereProps {
    radius: number;
    color?: string;
    intensity?: number;
    power?: number;
    animated?: boolean;
}

// Realistic fresnel-based atmospheric glow
export default function PlanetAtmosphere({
    radius,
    color = '#4aa6ff',
    intensity = 0.6,
    power = 4,
    animated = true
}: PlanetAtmosphereProps) {
    const meshRef = useRef<THREE.Mesh>(null!);

    const shaderMaterial = useMemo(() => {
        return new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uColor: { value: new THREE.Color(color) },
                uIntensity: { value: intensity },
                uPower: { value: power },
            },
            vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vWorldPosition;
        
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
            fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uPower;
        
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vWorldPosition;
        
        void main() {
          vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
          float fresnel = dot(viewDirection, vNormal);
          fresnel = clamp(1.0 - fresnel, 0.0, 1.0);
          fresnel = pow(fresnel, uPower);
          
          float pulse = 1.0 + sin(uTime * 0.5) * 0.05;
          vec3 finalColor = uColor * uIntensity * pulse;
          float alpha = fresnel * uIntensity;
          
          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
            transparent: true,
            side: THREE.FrontSide, // Switch to FrontSide for standard rim glow
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
    }, [color, intensity, power]);

    useFrame((state) => {
        if (animated && meshRef.current) {
            shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;
        }
    });

    return (
        <mesh ref={meshRef} scale={[1.2, 1.2, 1.2]}>
            <sphereGeometry args={[radius, 64, 64]} />
            <primitive object={shaderMaterial} attach="material" />
        </mesh>
    );
}

// Sun corona/glow effect - more intense version for the sun
export function SunCorona({ radius }: { radius: number }) {
    const meshRef = useRef<THREE.Mesh>(null!);

    const shaderMaterial = useMemo(() => {
        return new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
            },
            vertexShader: `
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPosition;
        
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vUv = uv;
          vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
            fragmentShader: `
        uniform float uTime;
        
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPosition;
        
        // Noise function for corona flares
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        
        void main() {
          vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
          
          // Base fresnel
          float fresnel = pow(1.0 - max(dot(viewDirection, vNormal), 0.0), 2.0);
          
          // Animated corona flares
          float angle = atan(vNormal.y, vNormal.x);
          float flareNoise = noise(vec2(angle * 8.0, uTime * 0.2));
          float flares = pow(flareNoise, 2.0) * fresnel;
          
          // Pulsing effect
          float pulse = 0.9 + 0.1 * sin(uTime * 0.8);
          
          // Corona colors (orange to yellow gradient)
          vec3 innerColor = vec3(1.0, 0.7, 0.2);
          vec3 outerColor = vec3(1.0, 0.3, 0.1);
          vec3 coronaColor = mix(innerColor, outerColor, fresnel);
          
          // Add some flare brightness
          coronaColor += vec3(1.0, 0.8, 0.4) * flares * 0.5;
          
          float alpha = fresnel * pulse * 0.8 + flares * 0.3;
          
          gl_FragColor = vec4(coronaColor, alpha);
        }
      `,
            transparent: true,
            side: THREE.BackSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
    }, []);

    useFrame((state) => {
        if (meshRef.current) {
            shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;
        }
    });

    return (
        <>
            {/* Inner glow */}
            <mesh ref={meshRef} scale={[1.3, 1.3, 1.3]}>
                <sphereGeometry args={[radius, 64, 64]} />
                <primitive object={shaderMaterial} attach="material" />
            </mesh>
        </>
    );
}
