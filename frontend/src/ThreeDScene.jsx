import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Icosahedron } from '@react-three/drei';

const ThreeDScene = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-gray-900 to-black">
            <Canvas>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
                    <Icosahedron args={[1, 0]} position={[0, 0, 0]} scale={2}>
                        <meshStandardMaterial color="#4338ca" wireframe />
                    </Icosahedron>
                </Float>
                <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
                    <Icosahedron args={[1, 0]} position={[-3, 2, -2]} scale={1}>
                        <meshStandardMaterial color="#ec4899" wireframe />
                    </Icosahedron>
                </Float>
                <Float speed={1} rotationIntensity={2} floatIntensity={2}>
                    <Icosahedron args={[1, 0]} position={[3, -2, -3]} scale={1.5}>
                        <meshStandardMaterial color="#10b981" wireframe />
                    </Icosahedron>
                </Float>
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
};

export default ThreeDScene;
