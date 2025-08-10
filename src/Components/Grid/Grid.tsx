import React from 'react';
import { useLoadTaskAndStatuses } from '../../Hooks/useLoadTasksAndStatuses';
import { DndContext } from '@dnd-kit/core';
import DraggableTask from './DraggableTask';
import DroppableColumn from './DroppableColumn';
import create from '../../assets/CircleFadingPlus.svg';
import { useState } from 'react';
import CreateStatus from '../CreateActions/CreateStatus';
import useMobile from '../../Hooks/UseMobile'; 

const Grid: React.FC = () => {
  const { tasks, statuses, setTasks } = useLoadTaskAndStatuses();
  const [openStatusModal, setOpenStatusModal] = useState(false);
  const isMobile = useMobile(); 

  const toggleStar = (taskId: number) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, isStarred: !task.isStarred } : task
    );
    const sorted = updatedTasks.sort((a, b) => (b.isStarred ? 1 : 0) - (a.isStarred ? 1 : 0));
    setTasks(sorted);
    localStorage.setItem('tasksList', JSON.stringify(sorted));
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const taskId = Number(active.id);
      const newStatus = over.id;

      const updatedTasks = tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      );
      setTasks(updatedTasks);
      localStorage.setItem('tasksList', JSON.stringify(updatedTasks));
    }
  };

  return (
    <>
      <DndContext onDragEnd={handleDragEnd}>
        <div className={`flex ${isMobile ? 'flex-col gap-4' : 'gap-2'} ${isMobile ? 'flex-col-reverse' : ''}`}>
          <div className={`${isMobile ? 'w-full' : 'w-[1072px]'} overflow-x-auto flex ${isMobile ? 'flex-col gap-4' : 'gap-4'}`}>
            {statuses.map((status) => {
              const statusColor = status.color + '1A';
              return (
                <DroppableColumn key={status.id} status={status} isMobile={isMobile}>
                  {tasks
                    .filter((task) => task.status === status.name)
                    .sort((a, b) => (b.isStarred ? 1 : 0) - (a.isStarred ? 1 : 0))
                    .map((task) => (
                      <DraggableTask
                        key={task.id}
                        task={task}
                        toggleStar={toggleStar}
                        statusColor={statusColor}
                        isMobile={isMobile}
                      />
                    ))}
                </DroppableColumn>
              );
            })}
          </div>
          <div className={`${isMobile ? 'w-full  py-4' : 'w-[120px] h-[840px]'} flex flex-col justify-center items-center bg-[#FBE6EA] rounded-md`}>
            <button 
              className={`cursor-pointer flex ${isMobile ? 'flex-row items-center gap-2' : 'flex-col'}`}
              onClick={() => setOpenStatusModal(true)}
            >
              <img className={`${isMobile ? 'w-6 h-6' : 'h-12 w-12 items-center'}`} src={create} alt="" />
              {isMobile ? (
                <span>Create Status</span>
              ) : (
                <>
                  <h1>Create</h1>
                  <h1>Status</h1>
                </>
              )}
            </button>
          </div>
        </div>
      </DndContext>
      {openStatusModal && <CreateStatus onClose={() => setOpenStatusModal(false)} />}
    </>
  );
};

export default Grid;