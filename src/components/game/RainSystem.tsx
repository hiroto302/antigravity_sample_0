import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { InstancedRigidBodies, type InstancedRigidBodyProps } from '@react-three/rapier'
import { useGameStore } from '../../store/gameStore'
import { Vector3 } from 'three'

export const RainSystem = () => {
  const count = 300
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const api = useRef<any>(null)
  const { status } = useGameStore()

  // Initial positions
  const instances = useMemo(() => {
    const instancesData: InstancedRigidBodyProps[] = []
    for (let i = 0; i < count; i++) {
      instancesData.push({
        key: 'rain_' + i,
        position: [
          (Math.random() - 0.5) * 20, // X: -10 to 10
          10 + Math.random() * 20,    // Y: 10 to 30
          (Math.random() - 0.5) * 40  // Z: -20 to 20
        ],
        rotation: [0, 0, 0]
      })
    }
    return instancesData
  }, [])

  useFrame(() => {
    if (!api.current || status !== 'playing') return

    for (let i = 0; i < count; i++) {
      // api.current.at(i) returns the distinct API for that instance
      const instance = api.current.at(i)
      const pos = instance.translation() as Vector3

      if (pos.y < -2) {
        instance.setTranslation(
          {
            x: (Math.random() - 0.5) * 20,
            y: 10 + Math.random() * 10,
            z: (Math.random() - 0.5) * 40
          },
          true
        )
        instance.setLinvel({ x: 0, y: -5, z: 0 }, true)
      }
    }
  })

  // Start/Reset logic could also go here to despawn all rain.

  return (
    <InstancedRigidBodies
      ref={api}
      instances={instances}
      colliders="ball"
      userData={{ type: 'rain' }}
      friction={0}
      restitution={0.2}
    >
      <instancedMesh args={[undefined, undefined, count]} castShadow>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#aaf" emissive="#55a" emissiveIntensity={0.5} />
      </instancedMesh>
    </InstancedRigidBodies>
  )
}
