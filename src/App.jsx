import './App.css'
import Employees from './component/Employees/Employees'
import Footer from './component/footer/Footer'
import Navbar from './component/navbar/Navbar'
import EmployeePopup from './component/employeePopup/employeePopup'
import DeletePopup from './component/deletePopup/DeletePopup'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getEmployees } from './store/features/employee/employee.thunk'

function App() {

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getEmployees());
  }, [])

  return (
    <div className='min-h-screen w-full flex flex-col'>
     
     <EmployeePopup />
     <DeletePopup />
     
      <Navbar />
      <div className='flex-1 py-10'>
        <Employees />
      </div>
      <Footer />
    </div>
  )
}

export default App
