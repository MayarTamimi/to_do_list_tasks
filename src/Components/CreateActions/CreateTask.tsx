import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import close from '../../assets/X.svg'
interface CreateTaskProps {
  id: number;
  title: string;
  discription: string;
  status: string;
}

interface CreateTaskComponentProps {
  onClose: () => void;
  onOpen: () => void;
  taskToEdit?: CreateTaskProps | null;
  setTasks: React.Dispatch<React.SetStateAction<CreateTaskProps[]>>;
}

const CreateTask: React.FC<CreateTaskComponentProps> = ({
  onClose,
  onOpen,
  taskToEdit,
  setTasks,
}) => {
  const [title, setTitle] = useState('');
  const [discription, setDiscription] = useState('');
  const [status, setStatus] = useState('');
  const [show, setShow] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDiscription(taskToEdit.discription);
      setStatus(taskToEdit.status);
    }
  }, [taskToEdit]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timeout = setTimeout(() => setShow(true), 10);
    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = '';
    };
  }, []);

  const handleSubmition = (e: React.FormEvent) => {
    e.preventDefault();

    const existingTasks = JSON.parse(localStorage.getItem('tasksList') || '[]');

    if (taskToEdit) {
      // Editing existing task
      const updatedTasks = existingTasks.map((task: CreateTaskProps) =>
        task.id === taskToEdit.id
          ? { ...task, title, discription, status }
          : task
      );
      localStorage.setItem('tasksList', JSON.stringify(updatedTasks));
      setTasks(updatedTasks);
    } else {
      const payload: CreateTaskProps = {
        id: Math.random(),
        title,
        discription,
        status,
      };

      const updatedTasks = [payload, ...existingTasks];
      localStorage.setItem('tasksList', JSON.stringify(updatedTasks));
      setTasks(updatedTasks);
    }

    onClose();
  };


  return (
    <div className=" fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-30">
      <div
        className={`dark:bg-[#1F0806] dark:text-white bg-white rounded-xl p-6 w-[90%] max-w-md shadow-lg transform transition-all duration-300 ease-out
        ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        <div className="dark:bg-[#1F0806] dark:text-white flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold">{t("createTask")}</h1>
          <button onClick={onClose} className="text-xl font-bold text-gray-600 hover:text-black">
            <img className='cursor-pointer' src={close} alt="" />
          </button>
        </div>

        <form className="dark:bg-[#1F0806] dark:text-white flex flex-col gap-5" onSubmit={handleSubmition}>
          <label className="flex flex-col font-medium">
            {t("taskTitle")}
            <input
              type="text"
              placeholder={t("taskTitle")}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none"
            />
          </label>

          <label className="flex flex-col font-medium">
            {t("description")}
            <textarea
              placeholder={t("descriptionPlaceholder")}
              value={discription}
              onChange={(e) => setDiscription(e.target.value)}
              className="mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm resize-y h-[136px]"
              required
            />
          </label>

          <label className="flex flex-col font-medium">
            {t("status")}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              required
              className="dark:bg-[#1F0806] dark:text-white mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="">{t("selectStatus")}</option>
              <option value="Do it">{t("doIt")}</option>
              <option value="In Progress">{t("inProgress")}</option>
              <option value="Done">{t("done")}</option>
            </select>
          </label>

          <button
            type="submit"
            className="w-full py-2 bg-[#D90429] hover:bg-black text-white rounded-md font-semibold transition"
          >
            {t("create")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
