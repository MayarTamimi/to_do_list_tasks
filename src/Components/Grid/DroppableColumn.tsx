import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { Status } from '../../Hooks/useLoadTasksAndStatuses';

interface DroppableColumnProps {
  status: Status;
  children: React.ReactNode;
  isMobile: boolean;
}

const DroppableColumn: React.FC<DroppableColumnProps> = ({ status, children, isMobile }) => {
  const { isOver, setNodeRef } = useDroppable({ id: status.name });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col gap-2 rounded-md p-3 bg-[#FBE6EA] ${
        isMobile ? 'w-full h-auto' : 'w-[400px] h-[840px]'
      } ${isOver ? 'border-4 border-blue-400' : ''}`}
    >
      <h3 className="text-lg font-semibold">{status.name}</h3>
      <div className={`flex-grow ${isMobile ? 'flex overflow-x-auto pb-4' : 'flex-col overflow-y-auto'}`}>
        {children}
      </div>
    </div>
  );
};

export default DroppableColumn;