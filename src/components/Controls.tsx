import { motion } from 'framer-motion'
import { cameraTypeLabels } from '../lib/cameras'

interface ControlsProps {
  onResetView: () => void
  autoRotate: boolean
  onAutoRotateToggle: (value: boolean) => void
  selectedFilter: string | null
  onFilterChange: (filter: string | null) => void
}

const filterOptions = ['wildlife', 'fire', 'ptz', 'safety', 'drone']

export default function Controls({
  onResetView,
  autoRotate,
  onAutoRotateToggle,
  selectedFilter,
  onFilterChange,
}: ControlsProps) {
  return (
    <div className="absolute bottom-8 left-8 z-10 space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-2"
      >
        <button
          onClick={() => onFilterChange(null)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            selectedFilter === null
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          All Cameras
        </button>

        {filterOptions.map((type) => (
          <button
            key={type}
            onClick={() => onFilterChange(selectedFilter === type ? null : type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedFilter === type
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {cameraTypeLabels[type as keyof typeof cameraTypeLabels]}
          </button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex gap-2"
      >
        <button
          onClick={onResetView}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-all"
        >
          Reset View
        </button>

        <button
          onClick={() => onAutoRotateToggle(!autoRotate)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            autoRotate
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          {autoRotate ? '⏸ Auto-Rotate' : '▶ Auto-Rotate'}
        </button>
      </motion.div>
    </div>
  )
}
