import React, { useEffect, useRef, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { useTranslation } from 'react-i18next';
import star from '../../assets/Star.svg';
import starFilled from '../../assets/Fav.svg';
import dots from '../../assets/Ellipsis.svg';
import Change from '../../assets/Zap.svg';
import trash from '../../assets/Trash.svg';
import edit from '../../assets/SquarePen.svg';
import type { Task, Status } from '../../Hooks/useLoadTasksAndStatuses';

interface DraggableTaskProps {
  task: Task;
  toggleStar: (taskId: number) => void;
  statusColor: string;
  statuses: Status[];
  onChangeStatus: (taskId: number, newStatus: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
  isMobile?: boolean;
}

const DraggableTask: React.FC<DraggableTaskProps> = ({
  task,
  toggleStar,
  statusColor,
  statuses,
  onChangeStatus,
  onEdit,
  onDelete,
  isMobile = false,
}) => {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id.toString(),
  });

  const [menuOpenTaskId, setMenuOpenTaskId] = useState<number | null>(null);
  const [showChangeStatus, setShowChangeStatus] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpenTaskId(null);
        setShowChangeStatus(false);
      }
    }
    if (menuOpenTaskId !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpenTaskId]);

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.5 : 1,
    cursor: 'grab',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`dark:bg-[#0B0B0B] dark:text-white m-2 flex flex-col gap-2 ${
        isMobile ? 'min-w-[280px] w-[280px]' : 'w-[368px]'
      } bg-white rounded-md p-3 relative`}
    >
      {/* Status + Menu */}
      <div className="flex justify-between items-start">
        <span
          className={`dark:text-white flex items-center justify-center ${
            isMobile ? 'w-[80px] text-xs' : 'w-[104px]'
          } rounded-md py-2 px-2 text-black`}
          style={{ backgroundColor: statusColor }}
        >
          {task.status}
        </span>

        <button
          onClick={() => setMenuOpenTaskId(menuOpenTaskId === task.id ? null : task.id)}
          className="focus:outline-none"
        >
          <img src={dots} alt="menu" className="w-5 h-5" />
        </button>

        {menuOpenTaskId === task.id && (
          <div
            ref={menuRef}
            className="absolute z-50 top-10 right-3 w-[210px] bg-white dark:bg-[#1F0806] rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-2"
          >
            <div className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <img src={Change} alt="" className="w-4 h-4" />
              <button
                className="w-full text-left"
                onClick={() => setShowChangeStatus((prev) => !prev)}
              >
                {t('taskSettings.changeTo')}
              </button>
            </div>

            {showChangeStatus && (
              <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2 space-y-1">
                {statuses.map((status) => (
                  <button
                    key={status.id}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded flex items-center gap-2"
                    onClick={() => {
                      onChangeStatus(task.id, status.name);
                      setMenuOpenTaskId(null);
                      setShowChangeStatus(false);
                    }}
                  >
                    <span
                      className="inline-block w-3 h-3 rounded-full"
                      style={{ backgroundColor: status.color }}
                    />
                    {status.name}
                  </button>
                ))}
              </div>
            )}

            <div className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <img src={edit} alt="" className="w-4 h-4" />
              <button
                className="w-full text-left"
                onClick={() => {
                  onEdit(task);
                  setMenuOpenTaskId(null);
                }}
              >
                {t('taskSettings.edit')}
              </button>
            </div>
            <div className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <img src={trash} alt="" className="w-4 h-4" />
              <button
                className="w-full text-left text-red-600 dark:text-red-400"
                onClick={() => {
                  onDelete(task.id);
                  setMenuOpenTaskId(null);
                }}
              >
                {t('taskSettings.delete')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Star + Title */}
      <div className="flex gap-2 items-center">
        <button
          onClick={() => toggleStar(task.id)}
          className="cursor-pointer relative w-5 h-5"
        >
          <img
            src={star}
            alt="not starred"
            className={`absolute top-0 left-0 w-5 h-5 transition-opacity duration-300 ${
              task.isStarred ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <img
            src={starFilled}
            alt="starred"
            className={`absolute top-0 left-0 w-5 h-5 transition-opacity duration-300 ${
              task.isStarred ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </button>
        <h4 className={`${isMobile ? 'text-sm' : 'text-base'} font-medium truncate`}>
          {task.title}
        </h4>
      </div>

      {/* Description */}
      <p className={`${isMobile ? 'text-xs' : 'text-sm'} dark:text-white text-gray-600 line-clamp-2`}>
        {task.description}
      </p>
    </div>
  );
};

export default DraggableTask;
