import { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Globe, { GlobeHandle } from './components/Globe'
import InfoPanel from './components/InfoPanel'
import Controls from './components/Controls'
import { Camera, cameras } from './lib/cameras'
import './App.css'

export default function App() {
  const globeRef = useRef<GlobeHandle>(null)
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [cameraFilter, setCameraFilter] = useState<string | null>(null)

  const filteredCameras = cameraFilter
    ? cameras.filter((c) => c.type === cameraFilter)
    : cameras

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        className="w-full h-full"
      >
        <Globe
          ref={globeRef}
          cameras={filteredCameras}
          selectedCamera={selectedCamera}
          onSelectCamera={setSelectedCamera}
          autoRotate={autoRotate}
        />
      </Canvas>

      <InfoPanel camera={selectedCamera} />

      <Controls
        onResetView={() => {
          setSelectedCamera(null)
          globeRef.current?.resetView()
        }}
        autoRotate={autoRotate}
        onAutoRotateToggle={setAutoRotate}
        selectedFilter={cameraFilter}
        onFilterChange={setCameraFilter}
      />
    </div>
  )
}
