import React from 'react'
import "./AdminDashboard.css"
import Sidebar from '../AdminDashboard/AdminDashbaordComponent/Sidebar/Sidebar'
import Main from './AdminDashbaordComponent/Mainarea/Main'
const AdminDashboard = () => {
  return (
    <div className='admin-layout'>
      <Sidebar/>
      <Main/>
    </div>
  )
}

export default AdminDashboard