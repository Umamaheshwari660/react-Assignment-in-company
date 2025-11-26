import React from 'react'

export default function ControlPanel({ onSave, onLoad, onExport }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={onSave}
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
           Save to LocalStorage
        </button>
        
        <button
          onClick={onLoad}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
           Load from LocalStorage
        </button>
        
        <button
          onClick={onExport}
          className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
           Export as JSON
        </button>
      </div>
      
      <div className="mt-4 text-center text-sm text-gray-600">
        <p>Your changes are automatically preserved during the session. Use Save to persist across browser sessions.</p>
      </div>
    </div>
  )
}