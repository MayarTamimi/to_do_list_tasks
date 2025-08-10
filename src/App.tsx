import React from 'react'
import TablePage from './Pages/TablePage'
import  {useTranslation} from "react-i18next";
import { useEffect } from 'react';

const App = () => {

  const {i18n} = useTranslation();
  
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <div className='dark:bg-[#1F0806]'>
        <TablePage/>
    </div>
  )
}

export default App