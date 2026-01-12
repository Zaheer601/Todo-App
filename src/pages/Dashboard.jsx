import userEvent from '@testing-library/user-event';
import React, { useContext } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';

import { useSelector,useDispatch } from 'react-redux';
import Tasks from '../components/Tasks';
import { TodoContext } from '../context/TodoContext';
import { logout } from '../redux/Slices.js/authSlice';

const Dashboard = () => {
    const element = useSelector((state)=>state.auth)
    const dispatch = useDispatch();
    const {tasks} = useContext(TodoContext);
    const navigate = useNavigate();


function handleLogout(){
  dispatch(logout());
  navigate('/');
  
}



  return (
    <>
      
        <div className={`wrapper bg-blue-950 h-full px-5 py-10 sm:p-10" `}>
          <div className='sm:w-4/5 sm:m-auto'>
            <h1 class="text-white text-4xl  font-extrabold sm:text-8xl ">
              Welcome {element?.user?.name} You Have {tasks.length} Tasks For
              Tomorrow.
            </h1>
            <Tasks />
            <button className='bg-blue-600 w-full rounded py-3 sm:mb-16 text-white font-sans text-lg font-semibold' onClick={handleLogout}>Logout</button>
          </div>
        </div>
      
    </>
  );
}

export default Dashboard
