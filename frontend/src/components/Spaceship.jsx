import { useScroll, Stars, Float, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Asteroids } from './Asteroids';

const TechPanel = ({ position, rotation }) => (
    <group position={position} rotation={rotation}>
        {/* Main Panel Base */}
        <mesh>
            <boxGeometry args={[1.8, 3.8, 0.1]} />
            <meshStandardMaterial color="#e0e0e0" roughness={0.4} metalness={0.5} />
        </mesh>

        {/* Screen/Monitor */}
        <mesh position={[0, 0.5, 0.06]}>
            <planeGeometry args={[1.4, 1]} />
            <meshStandardMaterial color="#000" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Buttons/Controls */}
        {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} position={[-0.5 + (i % 3) * 0.5, -0.5 - Math.floor(i / 3) * 0.4, 0.06]}>
                <boxGeometry args={[0.3, 0.2, 0.05]} />
                <meshStandardMaterial color="#888" />
            </mesh>
        ))}

        {/* Handrail */}
        <mesh position={[0, -1.5, 0.2]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 1.6]} />
            <meshStandardMaterial color="#silver" metalness={1} roughness={0.2} />
        </mesh>
    </group>
);

const CupolaWindow = ({ position }) => (
    <group position={position}>
        {/* Hexagonal Frame */}
        <mesh rotation={[0, 0, Math.PI / 6]}>
            <ringGeometry args={[1.5, 2.5, 6]} />
            <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Glass */}
        <mesh>
            <circleGeometry args={[1.5, 32]} />
            <meshPhysicalMaterial
                color="#aaddff"
                transmission={0.5}
                opacity={0.3}
                transparent
                roughness={0}
                ior={1.5}
                thickness={0.5}
            />
        </mesh>
        {/* Side Windows */}
        {Array.from({ length: 6 }).map((_, i) => (
            <group key={i} rotation={[0, 0, i * Math.PI / 3]}>
                <mesh position={[0, 2.2, 0]} rotation={[0.5, 0, 0]}>
                    <boxGeometry args={[1.5, 1.5, 0.1]} />
                    <meshStandardMaterial color="#333" metalness={0.8} />
                </mesh>
                <mesh position={[0, 2.2, 0]} rotation={[0.5, 0, 0]}>
                    <planeGeometry args={[1.3, 1.3]} />
                    <meshPhysicalMaterial
                        color="#aaddff"
                        transmission={0.5}
                        opacity={0.3}
                        transparent
                        roughness={0}
                    />
                </mesh>
            </group>
        ))}
    </group>
);

const ISSModule = ({ z }) => {
    return (
        <group position={[0, 0, z]}>
            {/* Octagonal Hull Structure */}
            {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * Math.PI) / 4;
                return (
                    <group key={i} rotation={[0, 0, angle]}>
                        {/* Wall Segment */}
                        <mesh position={[0, 3, 0]} rotation={[Math.PI / 2, 0, 0]}>
                            <planeGeometry args={[2.5, 6]} />
                            <meshStandardMaterial color="#f0f0f0" side={THREE.DoubleSide} roughness={0.5} />
                        </mesh>
                        {/* Tech Panels on some walls */}
                        {i % 2 === 0 && (
                            <TechPanel position={[0, 2.9, 0]} rotation={[Math.PI / 2, Math.PI, 0]} />
                        )}
                        {/* Lights */}
                        {i % 4 === 0 && (
                            <mesh position={[0, 2.8, 2]}>
                                <boxGeometry args={[2, 0.1, 0.1]} />
                                <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
                            </mesh>
                        )}
                    </group>
                );
            })}
        </group>
    );
};

export const Spaceship = ({ sectionCount = 4 }) => {
    const scroll = useScroll();

    // Calculate total length based on sections
    // Each module is 6 units long. We need enough modules for all sections + some buffer
    // Let's say 1 section = 2 modules (12 units) to give space
    const moduleCount = Math.max(8, sectionCount * 2);
    const tunnelLength = moduleCount * 6;
    const cupolaPosition = -tunnelLength + 6; // Position Cupola at the end

    useFrame((state, delta) => {
        // Movement transition: Move from start to near the Cupola
        // We want to scroll from z=5 to z = cupolaPosition + some offset
        const maxScrollDistance = Math.abs(cupolaPosition) + 5;
        const targetZ = 5 - (scroll.offset * maxScrollDistance);

        state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);

        // Floating sensation
        const t = state.clock.elapsedTime;
        state.camera.position.y = Math.sin(t * 0.5) * 0.1;
        state.camera.rotation.z = Math.sin(t * 0.2) * 0.05;
    });

    return (
        <group>
            <ambientLight intensity={0.5} />
            <pointLight position={[0, 0, 5]} intensity={0.5} color="white" />

            {/* Background Stars & Asteroids seen through windows */}
            <group position={[0, 0, cupolaPosition - 10]}>
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Asteroids count={100} />
                <directionalLight position={[5, 5, 5]} intensity={2} color="#ffddee" />
            </group>

            {/* ISS Modules (Corridor) */}
            {Array.from({ length: moduleCount }).map((_, i) => (
                <ISSModule key={i} z={-i * 6} />
            ))}

            {/* The Cupola (End Window) */}
            <group position={[0, 0, cupolaPosition]}>
                <CupolaWindow position={[0, 0, 0]} />
            </group>

            <fog attach="fog" args={['#e0e0e0', 10, 50]} />
        </group>
    );
};
