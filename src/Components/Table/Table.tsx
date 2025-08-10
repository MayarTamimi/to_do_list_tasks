import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import star from '../../assets/Star.svg';
import starFilled from '../../assets/Fav.svg';
import dots from '../../assets/Ellipsis.svg';
import arrowLeft from '../../assets/ArrowLeft.svg';
import arrowRight from '../../assets/ArrowRight.svg';
import CreateTask from '../CreateActions/CreateTask';
import Change from '../../assets/Zap.svg';
import edit from '../../assets/SquarePen.svg';
import trash from '../../assets/Trash.svg';
import useMobile from '../../Hooks/UseMobile';
import { useLoadTaskAndStatuses } from '../../Hooks/useLoadTasksAndStatuses';
import type { Task } from '../../Hooks/useLoadTasksAndStatuses';

const ROWS_PER_PAGE = 7;


const statusesList = [
  { id: 1, name: 'Do it', color: '#6A70EC' },
  { id: 2, name: 'In Progress', color: '#744CEE' },
  { id: 3, name: 'Done', color: '#D90429' },
];

const Table: React.FC<{ searchTerm: string; task: Task[] }> = ({ searchTerm, task }) => {
  const { t } = useTranslation();
  const isMobile = useMobile();
  // const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [menuOpenTaskId, setMenuOpenTaskId] = useState<number | null>(null);
  const [showChangeStatus, setShowChangeStatus] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  // const [statuses, setStatuses] = useState<{ id: number; name: string; color: string }[]>([]);

   const { tasks, setTasks, statuses } = useLoadTaskAndStatuses();

  const toggleStar = (taskId: number) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, isStarred: !task.isStarred } : task
    );
    const sorted = updatedTasks.sort((a, b) =>
      (b.isStarred ? 1 : 0) - (a.isStarred ? 1 : 0)
    );
    setTasks(sorted);
    localStorage.setItem('tasksList', JSON.stringify(sorted));
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight) return text;
    const regex = new RegExp(`(${highlight})`, 'gi');
    return text.split(regex).map((part, i) =>
      regex.test(part) ? <mark key={i}>{part}</mark> : part
    );
  };

  const openCreateModel = () => setOpen(true);
  const closeCreateModel = () => setOpen(false);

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

  const handleChangeTo = () => {
    setShowChangeStatus((prev) => !prev);
  };

  const handleDelete = () => {
    if (menuOpenTaskId !== null) {
      deleteTaskById(menuOpenTaskId);
      setMenuOpenTaskId(null);
      setShowChangeStatus(false);
    }
  };

  const handleEdit = (task: Task) => {
    setTaskToEdit(task);
    setOpen(true);
  };

  const changeTaskStatus = (taskId: number, newStatus: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem('tasksList', JSON.stringify(updatedTasks));
    setMenuOpenTaskId(null);
    setShowChangeStatus(false);
  };

  const deleteTaskById = (id: number) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
    localStorage.setItem('tasksList', JSON.stringify(updated));
  };

  const filteredTasks = tasks.filter((task) =>
    (task.title?.toLowerCase() || '').includes(searchTerm?.toLowerCase() || '') ||
    (task.description?.toLowerCase() || '').includes(searchTerm?.toLowerCase() || '')
  );

  const totalPages = Math.ceil(filteredTasks.length / ROWS_PER_PAGE);
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
  const endIndex = startIndex + ROWS_PER_PAGE;
  const currentTasks = filteredTasks.slice(startIndex, endIndex);

  if (isMobile) {
    return (
      <div className="overflow-x-auto">
        {/* Mobile Table View */}
        <table className="dark:text-white min-w-full bg-white dark:bg-[#1F0806] rounded-md border border-gray-200 dark:border-gray-700">
          <thead>
            <tr>
              <th className="py-3 px-4 font-semibold text-black-700 text-left w-3/4">
                {t('title')}
              </th>
              <th className="py-3 px-4 font-semibold text-black-700 text-right w-1/4">
                {t('status')}
              </th>
            </tr>
          </thead>
          <tbody>
            {currentTasks.map((task) => (
              <tr key={task.id} className="border-t border-gray-200 dark:border-gray-700">
                <td className="py-4 px-4">
                  <div className="flex gap-2 items-center">
                    <button
                      onClick={() => toggleStar(task.id)}
                      className="focus:outline-none"
                    >
                      <div className="relative w-5 h-5">
                        <img
                          src={star}
                          alt="not starred"
                          className={`absolute top-0 left-0 w-5 h-5 transition-opacity duration-300 ${task.isStarred ? 'opacity-0' : 'opacity-100'}`}
                        />
                        <img
                          src={starFilled}
                          alt="starred"
                          className={`absolute top-0 left-0 w-5 h-5 transition-opacity duration-300 ${task.isStarred ? 'opacity-100' : 'opacity-0'}`}
                        />
                      </div>
                    </button>
                    <span>{highlightText(task.title, searchTerm)}</span>
                  </div>
                </td>
                <td className="py-2 px-4 relative text-right">
                  <div className="flex justify-end items-center gap-2">
                    {(() => {
                      const statusObj = statuses.find((s) => s.name === task.status);
                      const statusColor = statusObj?.color || '#000000';


                      return (
                        <div className="flex items-center gap-2">
                          <div
                            className="flex items-center justify-center rounded py-3 px-3 text-sm"
                            style={{
                              backgroundColor: statusColor,

                            }}
                          >
                          </div>

                          <div className="relative">
                            <button
                              onClick={() => setMenuOpenTaskId(menuOpenTaskId === task.id ? null : task.id)}
                              className="focus:outline-none "
                              aria-haspopup="true"
                              aria-expanded={menuOpenTaskId === task.id}
                              type="button"
                            >
                              <img src={dots} alt="menu" className="w-4 h-4" />
                            </button>

                            {menuOpenTaskId === task.id && (
                              <div
                                ref={menuRef}
                                className="absolute z-50 mt-2 right-0 w-[210px] bg-white dark:bg-[#1F0806] rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-2"
                              >
                                <div
                                  className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded cursor-pointer"
                                  onClick={handleChangeTo}
                                >
                                  <img src={Change} alt="" className="w-4 h-4" />
                                  <span>{t('taskSettings.changeTo')}</span>
                                </div>
                                {showChangeStatus && (
                                  <div
                                    className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2 space-y-1 bg-gray-50 dark:bg-gray-900 max-h-36 overflow-y-auto"
                                  >
                                    {statuses.map((status) => (
                                      <button
                                        key={status.id}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded flex items-center gap-2"
                                        onClick={() => changeTaskStatus(task.id, status.name)}
                                        type="button"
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
                                <div
                                  className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded cursor-pointer"
                                  onClick={() => handleEdit(task)}
                                >
                                  <img src={edit} alt="" className="w-4 h-4" />
                                  <span>{t('taskSettings.edit')}</span>
                                </div>

                                <div
                                  className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded cursor-pointer"
                                >
                                  <img src={trash} alt="" className="w-4 h-4" />
                                  <button
                                    className="w-full text-left text-red-600 dark:text-red-400"
                                    onClick={handleDelete}
                                    type="button"
                                  >
                                    {t('taskSettings.delete')}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="dark:text-white dark:bg-[#1F0806] dark:text-white pagination flex items-center justify-between gap-6 mt-4 m-4 py-4">
          <button
            className="flex items-center gap-2 disabled:opacity-50 p-2"
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
          >
            <img src={arrowLeft} alt="Previous" className="w-5 h-5" />
            <span className="hidden sm:inline">{t('previous')}</span>
          </button>

          <span className="text-sm sm:text-base">
            {startIndex + 1}-{Math.min(endIndex, filteredTasks.length)} of {filteredTasks.length}
          </span>

          <button
            className="flex items-center gap-2 disabled:opacity-50 p-2"
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <span className="hidden sm:inline">{t('next')}</span>
            <img src={arrowRight} alt="Next" className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // Desktop view render
  return (
    <div className="overflow-x-auto">
      <table className="dark:text-white min-w-full bg-white dark:bg-[#1F0806] rounded-md border border-gray-200 dark:border-gray-700">
        <thead>
          <tr>
            <th className="py-3 px-4 font-semibold text-black-700 w-[304px] text-left">
              {t('title')}
            </th>
            <th className="py-3 px-4 font-semibold text-black-700 w-[704px] text-center">
              {t('description')}
            </th>
            <th className="py-3 px-4 font-semibold text-black-700 w-[300px] text-center">
              {t('status')}
            </th>
          </tr>
        </thead>
        <tbody>
          {currentTasks.map((task) => (
            <tr key={task.id} className="border-t border-gray-200 dark:border-gray-700">
              <td className="py-4 px-4 w-[304px]">
                <div className="flex gap-2 items-center">
                  <button
                    onClick={() => toggleStar(task.id)}
                    className="focus:outline-none"
                  >
                    <div className="relative w-5 h-5">
                      <img
                        src={star}
                        alt="not starred"
                        className={`absolute top-0 left-0 w-5 h-5 transition-opacity duration-300 ${task.isStarred ? 'opacity-0' : 'opacity-100'}`}
                      />
                      <img
                        src={starFilled}
                        alt="starred"
                        className={`absolute top-0 left-0 w-5 h-5 transition-opacity duration-300 ${task.isStarred ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </div>
                  </button>
                  <span>{highlightText(task.title, searchTerm)}</span>
                </div>
              </td>
              <td className="py-2 px-4 text-center w-[704px]">
                {highlightText(task.description, searchTerm)}
              </td>
              <td className="py-2 px-4 relative">
                <div className="flex justify-center items-center gap-2">
                  {(() => {
                    const statusObj = statuses.find(s => s.name === task.status);
                    const textColor = statusObj?.color || '#000000';
                    const bgColor = textColor + '1A';

                    return (
                      <span
                        className="flex items-center justify-center w-[104px] rounded-md py-2 px-2"
                        style={{
                          backgroundColor: bgColor,
                          color: textColor
                        }}
                      >
                        {t(task.status)}
                      </span>
                    );
                  })()}

                  <button
                    onClick={() => setMenuOpenTaskId(menuOpenTaskId === task.id ? null : task.id)}
                    className="focus:outline-none"
                  >
                    <img src={dots} alt="menu" className="w-5 h-5" />
                  </button>

                  {menuOpenTaskId === task.id && (
                    <div
                      ref={menuRef}
                      className="absolute z-50 top-10 right-10 w-[210px] bg-white dark:bg-[#1F0806] rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-2"
                    >
                      <div className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                        <img src={Change} alt="" className="w-4 h-4" />
                        <button
                          className="w-full text-left"
                          onClick={handleChangeTo}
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
                              onClick={() => changeTaskStatus(task.id, status.name)}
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
                          onClick={() => handleEdit(task)}
                        >
                          {t('taskSettings.edit')}
                        </button>
                      </div>
                      <div className="flex p-2 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                        <img src={trash} alt="" className="w-4 h-4" />
                        <button
                          className="w-full text-left text-red-600 dark:text-red-400"
                          onClick={handleDelete}
                        >
                          {t('taskSettings.delete')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="dark:bg-[#1F0806] dark:text-white pagination flex items-center justify-between gap-6 mt-4 m-4 py-4">
        <button
          className="flex items-center gap-2 disabled:opacity-50 p-2"
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          <img src={arrowLeft} alt="Previous" className="w-5 h-5" />
          <span className="hidden sm:inline">{t('previous')}</span>
        </button>

        <span className="text-sm sm:text-base">
          {startIndex + 1}-{Math.min(endIndex, filteredTasks.length)} of {filteredTasks.length}
        </span>

        <button
          className="flex items-center gap-2 disabled:opacity-50 p-2"
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          <span className="hidden sm:inline">{t('next')}</span>
          <img src={arrowRight} alt="Next" className="w-5 h-5" />
        </button>
      </div>

      {open && (
        <CreateTask
          onClose={() => {
            setOpen(false);
            setTaskToEdit(null);
          }}
          onOpen={openCreateModel}
          taskToEdit={taskToEdit}
          setTasks={setTasks}
        />
      )}
    </div>
  );
};

export default Table;