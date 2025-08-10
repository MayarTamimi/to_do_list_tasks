import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import circle from '../../assets/CircleFadingPlus.svg';
import close from '../../assets/X.svg';

interface CreateStatusProps {
  onClose: () => void;
  onCreate: (updated: Status[]) => void;
}

const COLORS = [
  "#C40461",
  "#6A70EC",
  "#8CADE1",
  "#334D77",
  "#387C00",
  "#744CEE",
  "#BFA6A2",
  "#0079FF",
];

interface Status {
  id: number;
  name: string;
  color: string;
}

const CreateStatus: React.FC<CreateStatusProps> = ({ onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [color, setColor] = useState('');
  const { t } = useTranslation();
  const [openStatusModal, setOpenStatusModal] = useState(false);
  const [statuses, setStatuses] = useState([]);
   const handleCreate = (updatedStatuses : any) => {
    setStatuses(updatedStatuses);
    setOpenStatusModal(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !color) return;

    const payload: Status = {
      id: Date.now(),
      name: title,
      color: color
    };

    const current = JSON.parse(localStorage.getItem('statusList') || '[]');
    const updated = [...current, payload];
    localStorage.setItem('statusList', JSON.stringify(updated));

    onCreate(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-transparent bg-opacity-40 flex justify-center items-center z-50">
      <div className="dark:bg-[#1F0806] dark:text-white bg-white rounded-lg max-w-md w-full p-6 relative">
        <img
          src={close}
          alt="close"
          onClick={onClose}
          className="absolute top-4 right-4 w-4 h-4 cursor-pointer"
        />

        <h3 className="text-lg font-semibold mb-6">
          {t("createStatus")}
        </h3>

        <form onSubmit={handleSubmit}>
          <label className="block mb-4">
            <span className="block text-sm font-medium mb-1">{t("title")}</span>
            <input
              type="text"
              placeholder={t("enterStatusTitle")}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-indigo-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <div className="flex flex-wrap gap-3 mb-6">
            {COLORS.map((c) => (
              <div
                key={c}
                className={`p-0.5 rounded-md ${color === c ? 'border' : 'border-transparent'
                  }`}
                style={{ borderColor: c }}
              >
                <div
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                  className="w-8 h-8 rounded-md cursor-pointer"
                />
              </div>
            ))}
          </div>



          <button
            type="submit"
            className="bg-[#D90429] text-white w-full rounded px-4 py-2 hover:bg-black transition"
          >
            {t("createStatusBtn")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateStatus;
