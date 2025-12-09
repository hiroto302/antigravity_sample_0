import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RigidBody, RapierRigidBody } from '@react-three/rapier'
import { useGameStore } from '../../store/gameStore'

export const Umbrella = () => {
  const rigidBody = useRef<RapierRigidBody>(null)
  const { viewport } = useThree()
  const { status } = useGameStore()

  useFrame((state) => {
    if (!rigidBody.current) return

    // If not playing (e.g., Idle), reset position to start to cover the cat
    if (status === 'idle') {
      // Cat starts at Z = -10
      rigidBody.current.setNextKinematicTranslation({ x: 0, y: 1.5, z: -10 })
      return
    }

    // Convert 2D mouse coordinates to 3D world coordinates on the ground plane
    // We want the umbrella to hover slightly above ground
    const x = (state.mouse.x * viewport.width) / 2
    const z = -(state.mouse.y * viewport.height) / 2

    // Smoothly move the umbrella to the target
    // In a real game we might want strictly 1:1 mapped movement for responsiveness,
    // but using physics or kinematic position is decent.
    // For now, let's just set the translation directly or use kinematic

    // We limit the movement area if needed, but for now allow full viewport

    rigidBody.current.setNextKinematicTranslation({ x, y: 1.5, z })
  })

  return (
    <RigidBody ref={rigidBody} type="kinematicPosition" colliders="hull">
      {/* Umbrella Handle */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 8]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* Umbrella Canopy */}
      <mesh position={[0, 0.25, 0]}>
        <coneGeometry args={[1.2, 0.5, 32]} />
        <meshStandardMaterial color="#ff5555" />
      </mesh>
    </RigidBody>
  )
}
