import React from 'react';
import { useTranslation } from 'react-i18next';
import user from '../../assets/User.svg';
import exit from '../../assets/LogOut.svg';
import { useState , useContext } from 'react';

const DropDownList: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className=" dark:bg-[#1F0806]  absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-lg shadow-lg">
      <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-t-lg">
        <img src={user} alt={t('profile')} className="w-5 h-5" />
        <span className="dark:text-white text-sm text-gray-800">{t('profile')}</span>
      </div>
      <div className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-b-lg">
        <img src={exit} alt={t('exit')} className="w-5 h-5" />
        <span className="dark:text-white text-sm text-gray-800">{t('exit')}</span>
      </div>
    </div>
  );
};

export default DropDownList;
