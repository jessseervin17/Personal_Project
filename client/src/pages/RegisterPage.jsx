// import React from 'react';
import AuthForm from '../components/AuthForm';
import { ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router';
import { userAuth } from '../utilities';
import { useOutletContext } from 'react-router';

export default function RegisterPage() {
  const navigate = useNavigate();
  const {user, setUser, verified, setVerified} = useOutletContext();

    const handleSubmit=async(event, url)=>{
            event.preventDefault();
            // console.log(event)
            const email=event.target[0].value;
            const password=event.target[1].value;
            await userAuth(email, password, url=url)
              .then((response)=>{
                if (response){
                  console.log(response);
                  setVerified(true)
                  setUser(response)
                  navigate("/home")
                }
              })
    
    
        }
  return (
    <>
        <AuthForm title="Register" passwordAutoComplete="new-password" emailHint="We'll never share your email with anyone else." switchText="Already have an account?" switchLinkText="Login here!" switchTo="/login" onSubmit={(event=event, url="auth/register/")=>handleSubmit(event=event, url="auth/register/")}/>
        <ToastContainer />
    </>
  )
}
