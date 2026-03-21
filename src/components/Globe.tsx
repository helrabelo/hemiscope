import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Raycaster, Vector2 } from 'three'
import CameraMarker from './CameraMarker'
import { Camera } from '../lib/cameras'

interface GlobeProps {
  cameras: Camera[]
  selectedCamera: Camera | null
  onSelectCamera: (camera: Camera) => void
  autoRotate: boolean
  shouldReset?: boolean
}

export default function Globe({
  cameras,
  selectedCamera,
  onSelectCamera,
  autoRotate,
  shouldReset,
}: GlobeProps) {
  const globeRef = useRef(null)
  const raycasterRef = useRef(new Raycaster())
  const mouseRef = useRef(new Vector2())
  const isDraggingRef = useRef(false)
  const previousMousePositionRef = useRef({ x: 0, y: 0 })
  const lastInteractionRef = useRef(Date.now())
  const markerGroupRef = useRef(null)

  const { camera, size } = useThree()

  useEffect(() => {
    if (shouldReset && globeRef.current) {
      globeRef.current.rotation.x = 0
      globeRef.current.rotation.y = 0
      globeRef.current.rotation.z = 0
      camera.position.z = 5.5
    }
  }, [shouldReset, camera])

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / size.width) * 2 - 1
      mouseRef.current.y = -(event.clientY / size.height) * 2 + 1

      if (isDraggingRef.current && globeRef.current) {
        const deltaX = event.clientX - previousMousePositionRef.current.x
        const deltaY = event.clientY - previousMousePositionRef.current.y
        const dragDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

        if (dragDistance > 3) {
          globeRef.current.rotation.y += deltaX * 0.005
          globeRef.current.rotation.x += deltaY * 0.005

          globeRef.current.rotation.x = Math.max(
            -Math.PI / 2,
            Math.min(Math.PI / 2, globeRef.current.rotation.x)
          )

          lastInteractionRef.current = Date.now()
        }
      }

      previousMousePositionRef.current = { x: event.clientX, y: event.clientY }
    }

    const handleMouseDown = (event: MouseEvent) => {
      isDraggingRef.current = true
      previousMousePositionRef.current = { x: event.clientX, y: event.clientY }

      if (markerGroupRef.current) {
        raycasterRef.current.setFromCamera(mouseRef.current, camera)
        const intersects = raycasterRef.current.intersectObjects(
          markerGroupRef.current.children,
          true
        )

        if (intersects.length > 0) {
          const clickedObject = intersects[0].object
          let current = clickedObject

          while (current && !current.userData?.cameraId) {
            current = current.parent
          }

          if (current?.userData?.cameraId) {
            const cameraId = current.userData.cameraId
            const selectedCam = cameras.find((c) => c.id === cameraId)
            if (selectedCam) {
              onSelectCamera(selectedCam)
            }
          }
        }
      }
    }

    const handleMouseUp = () => {
      isDraggingRef.current = false
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const zoomSpeed = 0.1
      const direction = event.deltaY > 0 ? 1 : -1

      camera.position.z += direction * zoomSpeed
      camera.position.z = Math.max(1.5, Math.min(8, camera.position.z))

      lastInteractionRef.current = Date.now()
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('wheel', handleWheel)
    }
  }, [camera, size, cameras, onSelectCamera])

  useFrame(() => {
    if (globeRef.current) {
      const timeSinceLastInteraction = Date.now() - lastInteractionRef.current

      if (autoRotate && timeSinceLastInteraction > 2000) {
        globeRef.current.rotation.y += 0.0002
      }
    }
  })

  return (
    <group ref={globeRef}>
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshPhongMaterial
          color="#1e293b"
          emissive="#0f172a"
          wireframe={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.51, 32, 32]} />
        <meshBasicMaterial
          color="#475569"
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>

      <group ref={markerGroupRef}>
        {cameras.map((cam) => (
          <CameraMarker
            key={cam.id}
            camera={cam}
            isSelected={selectedCamera?.id === cam.id}
          />
        ))}
      </group>

      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
    </group>
  )
}
