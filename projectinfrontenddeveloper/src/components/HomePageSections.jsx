import React from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableSection({ id, title, description }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-200 shadow-sm cursor-grab active:cursor-grabbing mb-3"
    >
      <h3 className="font-semibold text-orange-800 text-lg">{title}</h3>
      <p className="text-sm text-orange-600 mt-1">{description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded">
          Drag to reorder
        </span>
      </div>
    </div>
  )
}

export default function HomePageSections({ sections, onSectionsReorder }) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      const oldIndex = sections.findIndex((item) => item.id === active.id)
      const newIndex = sections.findIndex((item) => item.id === over.id)

      const newSections = arrayMove(sections, oldIndex, newIndex)
      onSectionsReorder(newSections)
    }
  }

  return (
    <div className="h-full">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Home Page Sections
        </h2>
        <p className="text-gray-600">
          Drag and drop to reorder sections
        </p>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={sections} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {sections.map((section) => (
              <SortableSection
                key={section.id}
                id={section.id}
                title={section.title}
                description={section.description}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-blue-800 mb-2"> Instructions</h4>
        <ul className="text-sm text-blue-600 space-y-1">
          <li>• Click and drag sections to reorder</li>
          <li>• Order is automatically saved</li>
          <li>• Use Save button to persist changes</li>
        </ul>
      </div>
    </div>
  )
}