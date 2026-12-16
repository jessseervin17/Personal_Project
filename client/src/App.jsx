import { useEffect, useState } from 'react'
// import axios from 'axios'
import './App.css'
import { api } from './utilities'
// import { ToastContainer, toast } from 'react-toastify';
import { Outlet, useLoaderData, useNavigate, useLocation } from 'react-router'
// import AuthForm from './components/AuthForm';
import NavBar from './components/NavBar';

function App() {

  // const notify = () => toast('WOW so easy!!!');

  const [user, setUser] = useState(useLoaderData());
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate()
  const location = useLocation()
  console.log(user, typeof(user))

  useEffect(()=>{
    let nullUserUrls = ["/login", "/register"];
    let isAllowed = nullUserUrls.includes(location.pathname);
    if (user && isAllowed){
      navigate("/home");
    }
    else if (!user && !isAllowed){
      navigate("/login");
    }
  }, [location.pathname, user]);



  let navComp = user ? <NavBar user={user} setUser={setUser}/> : null

  return (
    <>
    {navComp}
    <Outlet context={{user, setUser, verified, setVerified}}/>
    </>
  )
}

export default App
