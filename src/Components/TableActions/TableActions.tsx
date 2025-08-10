import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import useMobile from '../../Hooks/UseMobile';

import tableIcon from '../../assets/Table2.svg';
import gridIcon from '../../assets/LayoutGrid.svg';
import whiteGrid from '../../assets/WhiteGrid.svg';
import blackTable from '../../assets/TableBlack.svg';
import searchIcon from '../../assets/Search.svg';
import createIcon from '../../assets/CircleFadingPlus.svg';

import CreateTask from '../CreateActions/CreateTask';
import CreateStatus from '../CreateActions/CreateStatus';
import Table from '../Table/Table';
import Grid from '../Grid/Grid';

interface Status {
  id: number;
  name: string;
  color: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  isStarred?: boolean;
}

const defaultStatuses: Status[] = [
  { id: 1, name: 'Do it', color: '#6A70EC' },
  { id: 2, name: 'In Progress', color: '#744CEE' },
  { id: 3, name: 'Done', color: '#D90429' },
];

const TasksPage: React.FC = () => {
  const { t } = useTranslation();

  const [view, setView] = useState<'table' | 'grid'>('table');

  const [openTaskModal, setOpenTaskModal] = useState(false);
  const [openStatusModal, setOpenStatusModal] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [statuses, setStatuses] = useState<Status[]>(defaultStatuses);

  // Load tasks from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('tasksList');
    if (stored) {
      try {
        const parsed: Task[] = JSON.parse(stored);
        setTasks(parsed);

        const counts: Record<string, number> = parsed.reduce((acc, task) => {
          acc[task.status] = (acc[task.status] || 0) + 1;
          return acc;
        }, {});
        setStatusCounts(counts);
      } catch (err) {
        console.error('Failed to load tasks:', err);
      }
    }
  }, []);

  // Load statuses and merge with defaults
  useEffect(() => {
    const storedStatuses = localStorage.getItem('statusList');
    if (storedStatuses) {
      try {
        const parsed: Status[] = JSON.parse(storedStatuses);
        const merged = [...defaultStatuses];
        parsed.forEach((storedStatus) => {
          if (!merged.find(s => s.id === storedStatus.id || s.name === storedStatus.name)) {
            merged.push(storedStatus);
          }
        });
        setStatuses(merged);
      } catch (err) {
        console.error('Failed to load statuses:', err);
      }
    }
  }, []);

  const handleSelectStatus = (status: Status) => {
    setSelectedStatus(status);
  };

  const filteredTasks = tasks.filter((task) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      task.title?.toLowerCase().includes(term) ||
      task.description?.toLowerCase().includes(term);
    const matchesStatus = selectedStatus ? task.status === selectedStatus.name : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      {/* Top bar */}
      <div className="dark:bg-[#1F0806] flex flex-col sm:flex-row items-center justify-between p-3 sm:p-4 gap-3 sm:gap-4 ">
        {/* View toggle */}
        <div className="flex gap-2 ">
          <button
            onClick={() => setView('table')}
            className={`flex items-center gap-2 p-1 w-[83px] rounded ${view === 'table' ? 'bg-[#D90429] text-white' : 'bg-white'}`}
          >
            <img
              src={view === 'table' ? tableIcon : blackTable}
              alt="Table view"
              className="w-5 h-5"
            />
            <span>{t('Table')}</span>
          </button>

          <button
            onClick={() => setView('grid')}
            className={`w-[83px] flex items-center gap-2 p-1 gap-2 rounded ${view === 'grid' ? 'bg-[#D90429] text-white' : 'bg-white text-black'}`}
          >
            <img
              src={view === 'grid' ?  whiteGrid : gridIcon}
              alt="Grid view"
              className="w-5 h-5"
            />
            <span>{t('Grid')}</span>
          </button>
        </div>

        {/* Create Task */}
        <button
          onClick={() => setOpenTaskModal(true)}
          className="w-full sm:w-auto h-9 px-4 rounded-md bg-red-700 text-white"
        >
          {t('Create New Task')}
        </button>
      </div>

      <div className={`${view === 'grid' ? 'hidden' : ''} dark:bg-[#1F0806] bg-white flex flex-col sm:flex-row items-stretch sm:items-center gap-2 m-4 rounded-md p-2`}>
        {/* Search */}
        <div className="flex items-center gap-1 p-[6.5px] rounded-md border border-gray-200 w-full bg-white dark:bg-[#2B1B1A]">
          <img src={searchIcon} alt={t('search')} className="w-4 h-4" />
          <input
            type="text"
            placeholder={t('search')}
            className="flex-grow border-none focus:outline-none dark:text-white bg-transparent"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
        </div>

        {/* Status dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              className="inline-flex items-center justify-between px-4 py-2 border border-gray-200 rounded-md w-full sm:w-[200px] dark:bg-[#2B1B1A] dark:text-white"
            >
              {t('status')}
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content asChild sideOffset={5}>
            <div className="mt-1 rounded-md border border-gray-200 bg-white shadow-lg p-1 z-50 dark:bg-[#2B1B1A]">
              {statuses.map((status) => {
                const translationKey = `statusList.${status.name}`;
                const translated = t(translationKey);
                const displayName = translated === translationKey ? status.name : translated;
                const isSelected = selectedStatus?.id === status.id;
                return (
                  <DropdownMenu.Item
                    key={status.id}
                    className={`flex items-center gap-2 px-4 py-2 cursor-pointer rounded-md text-sm ${isSelected ? 'bg-gray-100 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-600'}`}
                    onSelect={() => handleSelectStatus(status)}
                  >
                    <div style={{ backgroundColor: status.color }} className="w-4 h-4 rounded-sm" />
                    <span className="flex-grow truncate">{displayName}</span>
                    <span className="text-sm text-gray-500">{statusCounts[status.name] || 0}</span>
                  </DropdownMenu.Item>
                );
              })}
              <DropdownMenu.Item
                className="flex items-center gap-2 px-4 py-2 cursor-pointer rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
                onSelect={() => setOpenStatusModal(true)}
              >
                <img src={createIcon} alt="" />
                <span className="flex-grow">{t('createStatus')}</span>
              </DropdownMenu.Item>
            </div>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </div>

      {/* Main content */}
      <div className="px-4">
        {view === 'table' ? (
          <Table task={filteredTasks} searchTerm={searchTerm} />
        ) : (
          <Grid task={filteredTasks} />
        )}
      </div>

      {/* Modals */}
      {openTaskModal && <CreateTask onClose={() => setOpenTaskModal(false)} onOpen={() => setOpenTaskModal(true)} />}
      {openStatusModal && <CreateStatus onClose={() => setOpenStatusModal(false)} />}
    </>
  );
};

export default TasksPage;
