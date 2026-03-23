import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Group, Raycaster, Vector2 } from 'three'
import CameraMarker from './CameraMarker'
import { Camera } from '../lib/cameras'

interface GlobeProps {
  cameras: Camera[]
  selectedCamera: Camera | null
  onSelectCamera: (camera: Camera) => void
  autoRotate: boolean
  resetKey: number
}

const CLICK_THRESHOLD = 5
const ZOOM_MIN = 1.5
const ZOOM_MAX = 8
const DRAG_SENSITIVITY = 0.005
const ZOOM_SPEED = 0.1
const PINCH_SENSITIVITY = 0.01
const AUTO_ROTATE_DELAY = 2000
const AUTO_ROTATE_SPEED = 0.0002

export default function Globe({
  cameras,
  selectedCamera,
  onSelectCamera,
  autoRotate,
  resetKey,
}: GlobeProps) {
  const globeRef = useRef<Group>(null!)
  const raycasterRef = useRef(new Raycaster())
  const pointerRef = useRef(new Vector2())
  const isDraggingRef = useRef(false)
  const pointerDownPosRef = useRef({ x: 0, y: 0 })
  const previousPointerPosRef = useRef({ x: 0, y: 0 })
  const lastInteractionRef = useRef(0)
  const markerGroupRef = useRef<Group>(null!)
  const pinchDistRef = useRef(0)

  const { camera, size, gl } = useThree()

  useEffect(() => {
    if (resetKey > 0) {
      globeRef.current.rotation.x = 0
      globeRef.current.rotation.y = 0
      globeRef.current.rotation.z = 0
      camera.position.z = 5.5
    }
  }, [resetKey, camera])

  useEffect(() => {
    const canvas = gl.domElement
    canvas.style.touchAction = 'none'

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / size.width) * 2 - 1
      pointerRef.current.y = -(event.clientY / size.height) * 2 + 1

      if (isDraggingRef.current) {
        const deltaX = event.clientX - previousPointerPosRef.current.x
        const deltaY = event.clientY - previousPointerPosRef.current.y

        globeRef.current.rotation.y += deltaX * DRAG_SENSITIVITY
        globeRef.current.rotation.x += deltaY * DRAG_SENSITIVITY
        globeRef.current.rotation.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, globeRef.current.rotation.x)
        )

        lastInteractionRef.current = Date.now()
      }

      previousPointerPosRef.current = { x: event.clientX, y: event.clientY }
    }

    const handlePointerDown = (event: PointerEvent) => {
      isDraggingRef.current = true
      pointerDownPosRef.current = { x: event.clientX, y: event.clientY }
      previousPointerPosRef.current = { x: event.clientX, y: event.clientY }
    }

    const handlePointerUp = (event: PointerEvent) => {
      const dx = event.clientX - pointerDownPosRef.current.x
      const dy = event.clientY - pointerDownPosRef.current.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < CLICK_THRESHOLD && markerGroupRef.current) {
        pointerRef.current.x = (event.clientX / size.width) * 2 - 1
        pointerRef.current.y = -(event.clientY / size.height) * 2 + 1
        raycasterRef.current.setFromCamera(pointerRef.current, camera)

        const intersects = raycasterRef.current.intersectObjects(
          markerGroupRef.current.children,
          true
        )

        if (intersects.length > 0) {
          let current = intersects[0].object
          while (current && !current.userData?.cameraId) {
            current = current.parent!
          }
          if (current?.userData?.cameraId) {
            const cam = cameras.find((c) => c.id === current.userData.cameraId)
            if (cam) onSelectCamera(cam)
          }
        }
      }

      isDraggingRef.current = false
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const direction = event.deltaY > 0 ? 1 : -1
      camera.position.z = Math.max(
        ZOOM_MIN,
        Math.min(ZOOM_MAX, camera.position.z + direction * ZOOM_SPEED)
      )
      lastInteractionRef.current = Date.now()
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 2) {
        event.preventDefault()
        const dx = event.touches[0].clientX - event.touches[1].clientX
        const dy = event.touches[0].clientY - event.touches[1].clientY
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (pinchDistRef.current > 0) {
          const delta = pinchDistRef.current - dist
          camera.position.z = Math.max(
            ZOOM_MIN,
            Math.min(ZOOM_MAX, camera.position.z + delta * PINCH_SENSITIVITY)
          )
          lastInteractionRef.current = Date.now()
        }
        pinchDistRef.current = dist
      }
    }

    const handleTouchEnd = () => {
      pinchDistRef.current = 0
    }

    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointerup', handlePointerUp)
    canvas.addEventListener('wheel', handleWheel, { passive: false })
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
    canvas.addEventListener('touchend', handleTouchEnd)

    return () => {
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointerup', handlePointerUp)
      canvas.removeEventListener('wheel', handleWheel)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('touchend', handleTouchEnd)
    }
  }, [camera, size, gl, cameras, onSelectCamera])

  useFrame(() => {
    if (autoRotate) {
      const timeSince = Date.now() - lastInteractionRef.current
      if (timeSince > AUTO_ROTATE_DELAY) {
        globeRef.current.rotation.y += AUTO_ROTATE_SPEED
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
