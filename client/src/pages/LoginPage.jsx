import React from 'react'
import AuthForm from '../components/AuthForm';
import { ToastContainer } from 'react-toastify';
import { userAuth } from '../utilities';
import { useNavigate } from 'react-router';

export default function LoginPage() {

  const navigate = useNavigate()
    const handleSubmit=async(event, url)=>{
            event.preventDefault()
            console.log(event)
            const email=event.target[0].value
            const password=event.target[1].value
            let response = await userAuth(email, password, url=url)
            console.log(response)
            if (response){
              navigate('/home')
            }
    
    
        }
  return (
    <>
        <div>LoginPage</div>
        <AuthForm onSubmit={(event=event, url="auth/login/")=>handleSubmit(event=event, url="auth/login/")}/>
        {/* <ToastContainer /> */}
    </>
  )
}
