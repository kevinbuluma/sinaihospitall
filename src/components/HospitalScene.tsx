import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial, Sphere, Box, Torus } from "@react-three/drei";
import { Suspense } from "react";

const HospitalBuilding = () => (
  <group position={[0, -0.5, 0]}>
    {/* Main building */}
    <Box args={[3, 2, 2]} position={[0, 1, 0]}>
      <meshStandardMaterial color="#1a2744" metalness={0.8} roughness={0.2} />
    </Box>
    {/* Cross symbol */}
    <Box args={[0.6, 0.15, 0.1]} position={[0, 2.2, 1.01]}>
      <meshStandardMaterial color="#06d6a0" emissive="#06d6a0" emissiveIntensity={2} />
    </Box>
    <Box args={[0.15, 0.6, 0.1]} position={[0, 2.2, 1.01]}>
      <meshStandardMaterial color="#06d6a0" emissive="#06d6a0" emissiveIntensity={2} />
    </Box>
    {/* Wing left */}
    <Box args={[1.5, 1.5, 1.5]} position={[-2, 0.75, 0]}>
      <meshStandardMaterial color="#152238" metalness={0.7} roughness={0.3} />
    </Box>
    {/* Wing right */}
    <Box args={[1.5, 1.5, 1.5]} position={[2, 0.75, 0]}>
      <meshStandardMaterial color="#152238" metalness={0.7} roughness={0.3} />
    </Box>
    {/* Ground */}
    <Box args={[8, 0.1, 5]} position={[0, 0, 0]}>
      <meshStandardMaterial color="#0d1b2a" metalness={0.5} roughness={0.5} />
    </Box>
  </group>
);

const FloatingOrbs = () => (
  <>
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere args={[0.3, 32, 32]} position={[3.5, 2.5, -1]}>
        <MeshDistortMaterial color="#06d6a0" emissive="#06d6a0" emissiveIntensity={0.5} distort={0.3} speed={2} transparent opacity={0.7} />
      </Sphere>
    </Float>
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={2}>
      <Sphere args={[0.2, 32, 32]} position={[-3.5, 3, 0]}>
        <MeshDistortMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.5} distort={0.4} speed={3} transparent opacity={0.6} />
      </Sphere>
    </Float>
    <Float speed={3} rotationIntensity={1} floatIntensity={1}>
      <Torus args={[0.5, 0.1, 16, 32]} position={[-2.5, 3.5, 1]} rotation={[Math.PI / 3, 0, 0]}>
        <meshStandardMaterial color="#06d6a0" emissive="#06d6a0" emissiveIntensity={0.3} transparent opacity={0.4} />
      </Torus>
    </Float>
  </>
);

const HospitalScene = () => (
  <div className="w-full h-full">
    <Canvas camera={{ position: [5, 3, 5], fov: 50 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 5, 5]} intensity={1} color="#06d6a0" />
        <pointLight position={[-5, 3, -2]} intensity={0.5} color="#38bdf8" />
        <spotLight position={[5, 8, 5]} angle={0.3} intensity={0.8} color="#ffffff" />
        <HospitalBuilding />
        <FloatingOrbs />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 4}
        />
      </Suspense>
    </Canvas>
  </div>
);

export default HospitalScene;
