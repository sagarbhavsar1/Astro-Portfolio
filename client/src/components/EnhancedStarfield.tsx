import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface StarfieldProps {
    count?: number;
    radius?: number;
    depth?: number;
}

// Multi-colored varied starfield with twinkling
function TwinklingStars({ count = 8000, radius = 300, depth = 100 }: StarfieldProps) {
    const pointsRef = useRef<THREE.Points>(null!);

    const { positions, colors, sizes, twinklePhases } = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const twinklePhases = new Float32Array(count);

        // Star color palette (realistic astronomical colors)
        const starColors = [
            new THREE.Color('#ffffff'), // White
            new THREE.Color('#ffe4b3'), // Yellow (Sun-like)
            new THREE.Color('#b3d4ff'), // Blue-white
            new THREE.Color('#ffd4aa'), // Orange
            new THREE.Color('#ffaaaa'), // Red
            new THREE.Color('#aaddff'), // Bright blue
        ];

        for (let i = 0; i < count; i++) {
            // Spherical distribution
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = radius + (Math.random() - 0.5) * depth;

            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi) - 200; // Offset for camera journey

            // Random star color (weighted towards white/yellow)
            const colorIndex = Math.random() < 0.6 ? 0 : Math.floor(Math.random() * starColors.length);
            const color = starColors[colorIndex];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;

            // Size variation (mostly small, some bright stars)
            sizes[i] = Math.random() < 0.95
                ? 0.5 + Math.random() * 1.5
                : 2 + Math.random() * 3;

            // Random phase for twinkling
            twinklePhases[i] = Math.random() * Math.PI * 2;
        }

        return { positions, colors, sizes, twinklePhases };
    }, [count, radius, depth]);

    useFrame((state) => {
        if (pointsRef.current) {
            const time = state.clock.elapsedTime;
            const geometry = pointsRef.current.geometry;
            const sizeAttr = geometry.getAttribute('size') as THREE.BufferAttribute;

            // Animate twinkling for some stars
            for (let i = 0; i < count; i++) {
                if (i % 10 === 0) { // Only animate every 10th star for performance
                    const phase = twinklePhases[i];
                    const twinkle = 0.7 + 0.3 * Math.sin(time * 2 + phase);
                    sizeAttr.setX(i, sizes[i] * twinkle);
                }
            }
            sizeAttr.needsUpdate = true;

            // Slow rotation
            pointsRef.current.rotation.y += 0.00002;
        }
    });

    return (
        <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
            <bufferAttribute attach="geometry-attributes-color" args={[colors, 3]} />
            <bufferAttribute attach="geometry-attributes-size" args={[sizes, 1]} />
            <PointMaterial
                transparent
                vertexColors
                size={1}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    );
}

// Distant galaxy clusters
function GalaxyClusters() {
    const galaxies = useMemo(() => {
        const clusters: Array<{ position: [number, number, number]; scale: number; rotation: number }> = [];

        for (let i = 0; i < 15; i++) {
            clusters.push({
                position: [
                    (Math.random() - 0.5) * 600,
                    (Math.random() - 0.5) * 400,
                    -400 - Math.random() * 200
                ],
                scale: 5 + Math.random() * 15,
                rotation: Math.random() * Math.PI
            });
        }

        return clusters;
    }, []);

    return (
        <group>
            {galaxies.map((galaxy, i) => (
                <GalaxySpiral key={i} {...galaxy} />
            ))}
        </group>
    );
}

function GalaxySpiral({ position, scale, rotation }: { position: [number, number, number]; scale: number; rotation: number }) {
    const pointsRef = useRef<THREE.Points>(null!);

    const { positions, colors } = useMemo(() => {
        const count = 200;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            // Spiral galaxy pattern
            const arm = Math.floor(Math.random() * 2);
            const angle = (i / count) * Math.PI * 4 + arm * Math.PI;
            const radius = (i / count) * scale + Math.random() * 2;

            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = Math.sin(angle) * radius;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 2;

            // Galaxy colors (more white in center, bluish in arms)
            const brightness = 1 - (radius / scale) * 0.5;
            colors[i * 3] = brightness * 0.9;
            colors[i * 3 + 1] = brightness * 0.9;
            colors[i * 3 + 2] = brightness;
        }

        return { positions, colors };
    }, [scale]);

    useFrame(() => {
        if (pointsRef.current) {
            pointsRef.current.rotation.z += 0.0001;
        }
    });

    return (
        <group position={position} rotation={[Math.PI / 6, 0, rotation]}>
            <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
                <bufferAttribute attach="geometry-attributes-color" args={[colors, 3]} />
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.5}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                    opacity={0.6}
                />
            </Points>
        </group>
    );
}

// Shooting stars / meteors
function ShootingStars() {
    const starsRef = useRef<THREE.Group>(null!);
    const shootingStars = useRef<Array<{
        mesh: THREE.Mesh;
        velocity: THREE.Vector3;
        life: number;
        maxLife: number;
    }>>([]);

    const geometry = useMemo(() => new THREE.SphereGeometry(0.3, 8, 8), []);
    const material = useMemo(() => new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.8,
    }), []);

    useFrame((state, delta) => {
        // Spawn new shooting stars occasionally
        if (Math.random() < 0.005 && shootingStars.current.length < 3 && starsRef.current) {
            const mesh = new THREE.Mesh(geometry, material.clone());
            mesh.position.set(
                (Math.random() - 0.5) * 200,
                50 + Math.random() * 50,
                -100 - Math.random() * 200
            );

            shootingStars.current.push({
                mesh,
                velocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 2,
                    -2 - Math.random() * 2,
                    (Math.random() - 0.5)
                ),
                life: 0,
                maxLife: 1 + Math.random() * 2
            });

            starsRef.current.add(mesh);
        }

        // Update shooting stars
        shootingStars.current = shootingStars.current.filter((star) => {
            star.life += delta;

            star.mesh.position.add(star.velocity.clone().multiplyScalar(delta * 30));

            // Fade out
            const progress = star.life / star.maxLife;
            (star.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - progress;

            // Scale down tail effect
            star.mesh.scale.setScalar(1 - progress * 0.5);

            if (star.life >= star.maxLife) {
                starsRef.current?.remove(star.mesh);
                star.mesh.geometry.dispose();
                (star.mesh.material as THREE.Material).dispose();
                return false;
            }

            return true;
        });
    });

    return <group ref={starsRef} />;
}

// Main enhanced starfield component
export default function EnhancedStarfield() {
    return (
        <group>
            <TwinklingStars count={12000} radius={350} depth={150} />
            <GalaxyClusters />
            <ShootingStars />
        </group>
    );
}
