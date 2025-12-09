import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Suspense } from 'react'
import { Cat } from './components/game/Cat'
import { Umbrella } from './components/game/Umbrella'
import { RainSystem } from './components/game/RainSystem'
import { UIOverlay } from './components/ui/UIOverlay'
import './index.css'

function App() {
  return (
    <div id="game-container">
      <Canvas shadows camera={{ position: [8, 8, 10], fov: 50 }}>
        <color attach="background" args={['#202030']} />
        <Suspense fallback={null}>
          <Physics>
            <ambientLight intensity={0.4} />
            <directionalLight
              position={[10, 20, 10]}
              intensity={1.2}
              castShadow
              shadow-mapSize={[1024, 1024]}
            />

            <group position={[0, 0, 0]}>
              <Cat />
              <Umbrella />
              <RainSystem />

              {/* Floor */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.5, 0]}>
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#333" />
              </mesh>
            </group>

          </Physics>
        </Suspense>
      </Canvas>
      <UIOverlay />
      <div className="ui-layer">
        {/* Mobile Orientation Warning could go here */}
      </div>
    </div>
  )
}

export default App
