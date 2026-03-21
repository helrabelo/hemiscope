import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Globe from './components/Globe'
import InfoPanel from './components/InfoPanel'
import Controls from './components/Controls'
import { Camera, cameras } from './lib/cameras'
import './App.css'

export default function App() {
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [cameraFilter, setCameraFilter] = useState<string | null>(null)
  const [shouldReset, setShouldReset] = useState(false)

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
          cameras={filteredCameras}
          selectedCamera={selectedCamera}
          onSelectCamera={setSelectedCamera}
          autoRotate={autoRotate}
          shouldReset={shouldReset}
        />
      </Canvas>

      <InfoPanel camera={selectedCamera} />

      <Controls
        onResetView={() => {
          setSelectedCamera(null)
          setShouldReset(true)
          setTimeout(() => setShouldReset(false), 0)
        }}
        autoRotate={autoRotate}
        onAutoRotateToggle={setAutoRotate}
        selectedFilter={cameraFilter}
        onFilterChange={setCameraFilter}
      />
    </div>
  )
}
