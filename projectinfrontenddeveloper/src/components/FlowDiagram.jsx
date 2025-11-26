import { useMemo } from 'react'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from 'reactflow'
import dagre from 'dagre'

const dagreGraph = new dagre.graphlib.Graph()
dagreGraph.setDefaultEdgeLabel(() => ({}))

const nodeWidth = 172
const nodeHeight = 80

const getLayoutedElements = (nodes, edges, direction = 'TB') => {
  dagreGraph.setGraph({ rankdir: direction })

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight })
  })

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target)
  })

  dagre.layout(dagreGraph)

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id)
    node.targetPosition = 'top'
    node.sourcePosition = 'bottom'
    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    }
    return node
  })

  return { nodes, edges }
}

const CustomNode = ({ data, selected }) => {
  const levelColors = {
    1: 'bg-gradient-to-r from-purple-500 to-purple-600',
    2: 'bg-gradient-to-r from-blue-500 to-blue-600',
    3: 'bg-gradient-to-r from-green-500 to-green-600'
  }

  return (
    <div className={`px-4 py-3 shadow-lg rounded-lg border-2 ${
      selected ? 'border-yellow-400' : 'border-white'
    } ${levelColors[data.level]} text-white font-semibold text-center min-w-[150px]`}>
      <div className="text-sm">{data.label}</div>
      <div className="text-xs opacity-80 mt-1">Level {data.level}</div>
    </div>
  )
}

const nodeTypes = {
  custom: CustomNode,
}

export default function FlowDiagram({ hierarchy, onNodeClick, selectedNode }) {
  const { nodes: initialNodes, edges: initialEdges } = hierarchy

  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getLayoutedElements(initialNodes, initialEdges),
    [initialNodes, initialEdges]
  )

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges)

  return (
    <div className="w-full h-[600px]">
      <ReactFlow
        nodes={nodes.map(node => ({
          ...node,
          type: 'custom',
          selected: selectedNode?.id === node.id
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <MiniMap />
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
    </div>
  )
}