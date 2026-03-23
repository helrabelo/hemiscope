import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, Vector3 } from 'three'
import { getMarkerPosition } from '../lib/utils'
import { Camera, cameraTypeColors } from '../lib/cameras'

interface CameraMarkerProps {
  camera: Camera
  isSelected: boolean
}

export default function CameraMarker({ camera, isSelected }: CameraMarkerProps) {
  const markerRef = useRef(null)
  const coreRef = useRef<Mesh>(null!)
  const glowRef = useRef<Mesh>(null!)
  const hoveredRef = useRef(false)
  const targetScale = useRef(new Vector3(1, 1, 1))

  const position = getMarkerPosition(camera.lat, camera.lng, 1.5)

  useFrame(() => {
    if (coreRef.current) {
      const s = isSelected ? 1.5 : hoveredRef.current ? 1.2 : 1
      targetScale.current.set(s, s, s)
      coreRef.current.scale.lerp(targetScale.current, 0.1)

      if ('emissiveIntensity' in coreRef.current.material) {
        coreRef.current.material.emissiveIntensity = isSelected ? 1 : hoveredRef.current ? 0.7 : 0.5
      }
    }

    if (glowRef.current) {
      glowRef.current.rotation.z += 0.02

      const opacity = isSelected ? 0.6 : hoveredRef.current ? 0.4 : 0.2
      if (glowRef.current.material && 'opacity' in glowRef.current.material) {
        glowRef.current.material.opacity = opacity
      }
    }
  })

  const color = cameraTypeColors[camera.type]
  const isOffline = camera.status === 'offline'
  const displayColor = isOffline ? '#6b7280' : color

  return (
    <group
      ref={markerRef}
      position={[position.x, position.y, position.z]}
      onPointerEnter={() => { hoveredRef.current = true }}
      onPointerLeave={() => { hoveredRef.current = false }}
      userData={{ cameraId: camera.id }}
    >
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.08, 2]} />
        <meshStandardMaterial
          color={displayColor}
          emissive={displayColor}
          emissiveIntensity={0.5}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>

      {!isOffline && (
        <mesh ref={glowRef}>
          <octahedronGeometry args={[0.15, 2]} />
          <meshBasicMaterial
            color={displayColor}
            transparent
            opacity={0.3}
          />
        </mesh>
      )}

      {camera.status === 'live' && (
        <mesh position={[0.15, 0, 0]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.8}
          />
        </mesh>
      )}
    </group>
  )
}
