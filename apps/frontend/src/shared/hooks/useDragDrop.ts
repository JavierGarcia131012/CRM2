import { useState } from 'react';

export function useDragDrop<T = any>() {
  const [draggedItem, setDraggedItem] = useState<T | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  return {
    draggedItem,
    setDraggedItem,
    dragOverColumn,
    setDragOverColumn,
  };
}
