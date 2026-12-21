import { useEffect, useState } from 'react'
// import axios from 'axios'
import './App.css'
// import { api } from './utilities'
import { ToastContainer, toast } from 'react-toastify';
import { Outlet, useLoaderData, useNavigate, useLocation } from 'react-router'
// import AuthForm from './components/AuthForm';
import NavBar from './components/NavBar';
import Spinner from 'react-bootstrap/Spinner';

function App() {
  const { userState, tripState } = useLoaderData();
  // const notify = () => toast('WOW so easy!!!');
  const [user, setUser] = useState(userState);
  // console.log(tripState, trips)
  const [trips, setTrips] = useState(tripState);
  // console.log("FROM COMPONENT", userState, tripState, trips);
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  // console.log(user, typeof(user))
  // console.log(userLoaderData())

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

  useEffect(()=>{
    setTrips(tripState);
  }, [tripState])

  if (!(trips)){
    return <Spinner animation="border" />
  }

  // console.log("App render", location.pathname, trips.length)

  // if (location.pathname === "/home" && trips.length===0){
  //   toast("Something went wrong with loading your trips!");
  // };



  let navComp = user ? <NavBar user={user} setUser={setUser}/> : null

  return (
    <>
    {navComp}
    <Outlet context={{user, setUser, verified, setVerified, trips, setTrips}}/>
    <ToastContainer />
    </>
  )
}

export default App
