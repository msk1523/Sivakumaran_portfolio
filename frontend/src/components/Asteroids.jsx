import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Asteroids = ({ count = 300 }) => {
    const mesh = useRef();

    const dummy = useMemo(() => new THREE.Object3D(), []);

    const asteroids = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const xFactor = -50 + Math.random() * 100;
            const yFactor = -50 + Math.random() * 100;
            const zFactor = -50 + Math.random() * 100;
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
        }
        return temp;
    }, [count]);

    useFrame((state, delta) => {
        asteroids.forEach((data, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = data;

            // Update time
            data.t += speed;

            // Calculate position (orbiting or floating)
            dummy.position.set(
                (data.xFactor + Math.cos(t) * factor) + (Math.sin(t * 1) * factor) / 10,
                (data.yFactor + Math.sin(t) * factor) + (Math.cos(t * 2) * factor) / 10,
                (data.zFactor + Math.cos(t) * factor) + (Math.sin(t * 3) * factor) / 10
            );

            // Rotate asteroid
            dummy.rotation.set(
                Math.sin(t),
                Math.cos(t),
                Math.cos(t + Math.PI / 2)
            );

            // Random scale
            const s = Math.cos(t);
            dummy.scale.set(s, s, s);

            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#555" roughness={0.8} metalness={0.2} />
        </instancedMesh>
    );
};
