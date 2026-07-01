import {
   DndContext,
   closestCenter,
   KeyboardSensor,
   PointerSensor,
   useSensor,
   useSensors,
   DragEndEvent,
} from '@dnd-kit/core'
import {
   arrayMove,
   SortableContext,
   sortableKeyboardCoordinates,
   verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { DragHandleDots2Icon } from '@radix-ui/react-icons'
import { cn } from '@/lib/utils'

interface SortableItemProps {
   id: string
   children: React.ReactNode
   className?: string
}

const SortableItem = ({ id, children, className }: SortableItemProps) => {
   const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
   } = useSortable({ id })

   const style = {
      transform: CSS.Transform.toString(transform),
      transition,
   }

   return (
      <div
         ref={setNodeRef}
         style={style}
         className={cn(
            'flex cursor-grab items-center gap-2 rounded-lg border border-gray-200 bg-white p-2 active:cursor-grabbing',
            isDragging && 'opacity-50 shadow-lg',
            className
         )}
         {...attributes}
         {...listeners}
      >
         <div className="flex h-6 w-6 items-center justify-center">
            <DragHandleDots2Icon className="h-4 w-4 text-gray-400" />
         </div>
         {children}
      </div>
   )
}

interface SortableListProps<T extends { order: number; id: number }> {
   items: T[]
   onReorder: (items: T[]) => void
   renderItem: (item: T, index: number) => React.ReactNode
   className?: string
   activationDistance?: number
}

export const SortableList = <T extends { order: number; id: number }>({
   items,
   onReorder,
   renderItem,
   className,
   activationDistance,
}: SortableListProps<T>) => {
   const sensors = useSensors(
      useSensor(
         PointerSensor,
         activationDistance != null
            ? { activationConstraint: { distance: activationDistance } }
            : undefined
      ),
      useSensor(KeyboardSensor, {
         coordinateGetter: sortableKeyboardCoordinates,
      })
   )

   const handleDragEnd = (event: DragEndEvent) => {
      const { active, over } = event

      if (!over || active.id === over.id) {
         return
      }

      const oldIndex = items.findIndex(
         (item) => item.id.toString() === active.id
      )
      const newIndex = items.findIndex((item) => item.id.toString() === over.id)

      if (oldIndex === -1 || newIndex === -1) {
         return
      }

      const newItems = arrayMove(items, oldIndex, newIndex)

      const updatedItems = newItems.map((item, index) => ({
         ...item,
         order: index + 1,
      }))

      onReorder(updatedItems)
   }

   return (
      <DndContext
         sensors={sensors}
         collisionDetection={closestCenter}
         onDragEnd={handleDragEnd}
      >
         <SortableContext
            items={items.map((item) => item.id.toString())}
            strategy={verticalListSortingStrategy}
         >
            <div className={cn('space-y-2', className)}>
               {items.map((item, index) => (
                  <SortableItem
                     key={item.id.toString()}
                     id={item.id.toString()}
                  >
                     {renderItem(item, index)}
                  </SortableItem>
               ))}
            </div>
         </SortableContext>
      </DndContext>
   )
}
