import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, RapierRigidBody } from '@react-three/rapier'
import { useGameStore } from '../../store/gameStore'

export const Cat = () => {
  const rigidBody = useRef<RapierRigidBody>(null)
  const { status, endGame } = useGameStore()

  // Cat movement parameters
  const speed = 2
  const startZ = -10
  const endZ = 10

  useFrame((state, delta) => {
    if (status !== 'playing' || !rigidBody.current) return

    const currentPos = rigidBody.current.translation()

    // Move forward
    const newZ = currentPos.z + speed * delta
    rigidBody.current.setNextKinematicTranslation({ x: 0, y: 0.5, z: newZ })

    // Camera Follow
    state.camera.position.z = newZ + 10
    state.camera.position.y = 8
    state.camera.position.x = 8
    state.camera.lookAt(0, 0, newZ)

    // Check win condition
    if (newZ >= endZ) {
      endGame(true)
    }
  })

  // Reset position when game starts/restarts
  useFrame(() => {
    if (status === 'idle' && rigidBody.current) {
      rigidBody.current.setNextKinematicTranslation({ x: 0, y: 0.5, z: startZ })
    }
  })

  return (
    <RigidBody
      ref={rigidBody}
      type="kinematicPosition"
      colliders="cuboid"
      position={[0, 0.5, startZ]}
      userData={{ type: 'cat' }}
      onCollisionEnter={({ other }) => {
        if (other.rigidBodyObject?.userData?.type === 'rain') {
          useGameStore.getState().increaseWetness(5)
        }
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.5, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
      {/* Cat Head */}
      <mesh position={[0, 0.5, 0.4]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="orange" />
      </mesh>
      {/* Ears */}
      <mesh position={[0.15, 0.8, 0.4]}>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial color="orange" />
      </mesh>
      <mesh position={[-0.15, 0.8, 0.4]}>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </RigidBody>
  )
}
