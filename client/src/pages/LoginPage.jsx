// import React from 'react';
import AuthForm from '../components/AuthForm';
import { userAuth } from '../utilities';
import { useNavigate } from 'react-router';
import { useOutletContext } from 'react-router';

export default function LoginPage() {

  const navigate = useNavigate();
  const { setUser, setVerified } = useOutletContext();

    const handleSubmit=async(event, url)=>{
            event.preventDefault();
            // console.log(event)
            const email=event.target[0].value;
            const password=event.target[1].value;
            await userAuth(email, password, url=url)
              .then((response)=>{
                if (response){
                  // console.log(response);
                  setVerified(true);
                  setUser(response);
                  //need to set trips somewhere in here...possibly
                  // setTrips(tripState)
                  navigate("/home");
                }
              })
    
    
        }
  return (
    <>
        <AuthForm title="Login" switchText="Don't have an account?" switchLinkText="Register here!" switchTo="/register" onSubmit={(event=event, url="auth/login/")=>handleSubmit(event=event, url="auth/login/")}/>
    </>
  )
}
