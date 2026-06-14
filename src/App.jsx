import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float, MeshDistortMaterial } from '@react-three/drei';

// Dito natin bubuuin ang ating 3D Abstract Object gamit ang purong code
function Cool3DShape() {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Ang Pangunahing Hugis sa Gitna: Isang Animated Liquid Sphere */}
      <mesh castShadow>
        <sphereGeometry args={[1.2, 64, 64]} />
        {/* Ang MeshDistortMaterial ay gumagalaw na parang tubig/liquid! Walang download na kailangan */}
        <MeshDistortMaterial 
          color="#6366f1" 
          envMapIntensity={1} 
          clearcoat={1} 
          clearcoatRoughness={0.1}
          distort={0.4} 
          speed={2} 
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>

      {/* 2. Pangalawang Hugis: Isang Floating Neon Ring sa paligid ng Sphere */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2, 0.04, 16, 100]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
      </mesh>

      {/* 3. Pangatlong Hugis: Isang Maliit na Floating Diamond/Cone sa Itaas */}
      <mesh position={[0, 2, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.3, 0.6, 4]} />
        <meshStandardMaterial color="#f43f5e" roughness={0.1} />
      </mesh>
    </group>
  );
}

function BackgroundScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }} style={{ position: 'fixed', top: 0, left: 0, zIndex: 1, width: '100vw', height: '100vh' }}>
      <ambientLight intensity={0.6} />
      
      {/* Naglagay tayo ng dalawang magkaibang kulay ng ilaw para maging cinematic ang look */}
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#6366f1" />
      <pointLight position={[10, -10, 5]} intensity={1.5} color="#38bdf8" />
      
      {/* Background Stars */}
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1.5} />

      {/* Pinaglutang natin ang buong group ng shapes */}
      <Float speed={3} rotationIntensity={0.6} floatIntensity={0.6}>
        <Cool3DShape /> 
      </Float>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}

export default function App() {
  return (
    <div style={{ backgroundColor: '#090d16', color: '#ffffff', fontFamily: 'sans-serif', minHeight: '100vh' }}>
      
      <BackgroundScene />

      <main style={{ position: 'relative', zIndex: 2, pointerEvents: 'box-none' }}>
        
        {/* HERO SECTION */}
        <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#38bdf8', fontWeight: '800' }}>Hi, I'm Sophia</h1>
          <p style={{ fontSize: '1.5rem', color: '#9ca3af', maxWidth: '600px', lineHeight: '1.6' }}>
            I am an IT Developer crafting interactive digital experiences. Scroll down to explore my world.
          </p>
        </section>

        {/* ABOUT & SKILLS SECTION */}
        <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%', backgroundColor: 'rgba(9, 13, 22, 0.7)' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem', color: '#6366f1' }}>My Tech Stack</h2>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            {['React', 'Three.js', 'JavaScript', 'HTML/CSS', 'Git', 'Tailwind'].map((skill) => (
              <span key={skill} style={{ padding: '12px 28px', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid #334155', borderRadius: '30px', fontSize: '1.1rem', backdropFilter: 'blur(5px)' }}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem', color: '#f43f5e' }}>Featured Works</h2>
          <p style={{ color: '#9ca3af', fontSize: '1.2rem' }}>Dito mo naman pwedeng ilagay ang mga nagawa mong website o apps!</p>
        </section>

      </main>
    </div>
  );
}