// import React from 'react';
import AuthForm from '../components/AuthForm';
import { ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router';
import { userAuth } from '../utilities';
import { useOutletContext } from 'react-router';

export default function RegisterPage() {
  const navigate = useNavigate();
  const {user, setUser, create} = useOutletContext();

    const handleSubmit=async(event, url)=>{
            event.preventDefault();
            // console.log(event)
            const email=event.target[0].value;
            const password=event.target[1].value;
            let response = await userAuth(email, password, url=url);
            console.log(response);
            // console.log(Boolean(response))
            setUser(response);
            if (create){
              navigate('/home');
            }
    
    
        }
  return (
    <>
        <div>RegisterPage</div>
        <AuthForm onSubmit={(event=event, url="auth/register/")=>handleSubmit(event=event, url="auth/register/")}/>
        <ToastContainer />
    </>
  )
}
