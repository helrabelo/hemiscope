import { motion, AnimatePresence } from 'framer-motion'
import { Camera, cameraTypeLabels } from '../lib/cameras'

interface InfoPanelProps {
  camera: Camera | null
}

export default function InfoPanel({ camera }: InfoPanelProps) {
  return (
    <AnimatePresence>
      {camera && (
        <motion.div
          initial={{ opacity: 0, x: 400 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 400 }}
          transition={{ duration: 0.3 }}
          className="absolute right-0 top-0 h-full w-full max-w-sm bg-gradient-to-l from-slate-900 to-slate-900/80 backdrop-blur border-l border-slate-700 p-6 overflow-y-auto"
        >
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                {camera.name}
              </h1>
              <p className="text-slate-300 text-sm">{camera.location}</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">
                {cameraTypeLabels[camera.type].split(' ')[0]}
              </span>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wide">
                  Type
                </p>
                <p className="text-lg font-semibold text-white">
                  {cameraTypeLabels[camera.type].split(' ').slice(1).join(' ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  camera.status === 'live'
                    ? 'bg-green-500 animate-pulse'
                    : 'bg-gray-500'
                }`}
              />
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wide">
                  Status
                </p>
                <p
                  className={`text-lg font-semibold ${
                    camera.status === 'live'
                      ? 'text-green-400'
                      : 'text-gray-400'
                  }`}
                >
                  {camera.status === 'live' ? 'Live' : 'Offline'}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">
                Last Seen
              </p>
              <p className="text-white text-sm">{camera.lastSeen}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded p-3">
                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">
                  Latitude
                </p>
                <p className="text-white font-mono text-sm">
                  {camera.lat.toFixed(2)}°
                </p>
              </div>
              <div className="bg-slate-800/50 rounded p-3">
                <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">
                  Longitude
                </p>
                <p className="text-white font-mono text-sm">
                  {camera.lng.toFixed(2)}°
                </p>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded aspect-video flex items-center justify-center">
              <p className="text-slate-400 text-sm">Feed preview</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
