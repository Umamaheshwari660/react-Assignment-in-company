import { useState, useCallback } from 'react'
import { ReactFlowProvider } from 'reactflow'
import FlowDiagram from '../components/FlowDiagram'
import HomePageSections from '../components/HomePageSections'
import ControlPanel from '../components/ControlPanel'
import { initialHierarchy, initialHomeSections } from '../utils/hierarchyData'

export default function Home() {
  const [hierarchy] = useState(initialHierarchy)
  const [homeSections, setHomeSections] = useState(initialHomeSections)
  const [selectedNode, setSelectedNode] = useState(null)

  const handleNodeClick = useCallback((event, node) => {
    setSelectedNode(node)
  }, [])

  const handleSectionsReorder = useCallback((newSections) => {
    setHomeSections(newSections)
  }, [])

  const handleSave = useCallback(() => {
    const data = {
      hierarchy,
      homeSections,
      timestamp: new Date().toISOString()
    }
    localStorage.setItem('pageHierarchy', JSON.stringify(data))
    alert('Data saved to localStorage!')
  }, [hierarchy, homeSections])

  const handleLoad = useCallback(() => {
    const saved = localStorage.getItem('pageHierarchy')
    if (saved) {
      const data = JSON.parse(saved)
      setHomeSections(data.homeSections)
      alert('Data loaded from localStorage!')
    } else {
      alert('No saved data found!')
    }
  }, [])

  const handleExport = useCallback(() => {
    const data = {
      hierarchy,
      homeSections,
      exportedAt: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'page-hierarchy.json'
    a.click()
    URL.revokeObjectURL(url)
  }, [hierarchy, homeSections])

  const showHomeSections = selectedNode?.id === 'home'

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Visual Page Hierarchy Editor
          </h1>
          <p className="text-lg text-gray-600">
            Drag to reorder Home sections • Auto-layout hierarchy • Save/Load/Export data
          </p>
        </header>

        <ControlPanel 
          onSave={handleSave}
          onLoad={handleLoad}
          onExport={handleExport}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`lg:col-span-${showHomeSections ? '2' : '3'} bg-white rounded-lg shadow-lg p-4`}>
            <ReactFlowProvider>
              <FlowDiagram 
                hierarchy={hierarchy}
                onNodeClick={handleNodeClick}
                selectedNode={selectedNode}
              />
            </ReactFlowProvider>
          </div>

          {showHomeSections && (
            <div className="bg-white rounded-lg shadow-lg p-4">
              <HomePageSections 
                sections={homeSections}
                onSectionsReorder={handleSectionsReorder}
              />
            </div>
          )}
        </div>

        {selectedNode && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-800">
              Selected: {selectedNode.data.label}
            </h3>
            <p className="text-sm text-blue-600">
              Level: {selectedNode.data.level} • ID: {selectedNode.id}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}