import { useEffect, useState } from 'react'
import axios from 'axios'
// import './App.css'
import { api } from './utilities'
import { ToastContainer, toast } from 'react-toastify';
import { Outlet } from 'react-router'
import AuthForm from './components/AuthForm';

function App() {

  // const notify = () => toast('WOW so easy!!!');

  const [user, setUser] = useState(null);
  const [create, setCreate] = useState(false);

  const test_connection = async() =>{
    let response = await api.get("test/");
    console.log(response);
  }

  useEffect(()=>{
      test_connection()
    },[])

  return (
    <>
    <h1>Loaded!</h1>
    {/* <ToastContainer /> */}
    <Outlet context={{user, setUser, create, setCreate}}/>
    </>
  )
}

export default App
