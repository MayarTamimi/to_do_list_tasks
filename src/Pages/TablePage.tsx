import React from 'react'
import Header from '../Components/Header/Header'
// import TasksToggleBar from '../Components/ToggleBar/ToggleBar'
import TaskActions from '../Components/TableActions/TableActions'
import Table from '../Components/Table/Table'

const TablePage = () => {
  return (
    <div className='dark:bg-[#1F0806]'>
        <Header/>
        {/* <TasksToggleBar/> */}
        <TaskActions/>
        {/* <Table/> */}
    </div>
  )
}

export default TablePage