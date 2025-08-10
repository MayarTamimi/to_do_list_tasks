import { useState, useEffect } from 'react';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  isStarred?: boolean;
}

export interface Status {
  id: number;
  name: string;
  color: string;
}

const defaultStatuses: Status[] = [
  { id: 1, name: 'Do it', color: '#6A70EC' },
  { id: 2, name: 'In Progress', color: '#744CEE' },
  { id: 3, name: 'Done', color: '#D90429' },
];

export const useLoadTaskAndStatuses = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statuses, setStatuses] = useState<Status[]>(defaultStatuses);

  useEffect(() => {
    // Load tasks
    const storedTasks = localStorage.getItem('tasksList');
    if (storedTasks) {
      try {
        const parsedTasks: Task[] = JSON.parse(storedTasks);
        // Sort starred tasks first
        const sorted = parsedTasks.sort((a, b) =>
          (b.isStarred ? 1 : 0) - (a.isStarred ? 1 : 0)
        );
        setTasks(sorted);
      } catch (err) {
        console.error('Error loading tasks from localStorage:', err);
      }
    }

    // Load statuses
    const storedStatuses = localStorage.getItem('statusList');
    if (storedStatuses) {
      try {
        const parsedStatuses = JSON.parse(storedStatuses);
        if (Array.isArray(parsedStatuses)) {
          setStatuses([...defaultStatuses, ...parsedStatuses]);
        } else {
          setStatuses(defaultStatuses);
        }
      } catch (err) {
        console.error('Error loading statuses from localStorage:', err);
        setStatuses(defaultStatuses);
      }
    }
  }, []);

  return { tasks, setTasks, statuses };
}
