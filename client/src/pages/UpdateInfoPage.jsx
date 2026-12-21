// import React from 'react'
import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { updatePartialUser } from '../utilities';
import { useOutletContext } from 'react-router';
import { toast } from 'react-toastify';

export default function UpdateInfoPage() {

  // const userInfo = useLoaderData()
  const { user, setUser } = useOutletContext()
  const [email, setEmail] = useState(user)
  const [pswd, setPswd] = useState('')

  // useEffect(()=>{
  //   setUser(email)
  // }, [user])

  const handleSubmit = async (e)=>{
    e.preventDefault();
    let emailField = document.getElementById("emailField");
    let pswdField = document.getElementById("passwordField");
    let email = emailField.value;
    let pswd = pswdField.value;
    let userObj = {}
    if (pswd===""){
      userObj={
        "email": email
      }
    }
    else{
      userObj = {
      "email": email,
      "password": pswd
      }
    }
    await updatePartialUser(userObj)
      .then((response)=>{
        if (response){
          console.log("SUCCESSFULLY RETURNED", response.email)
          setUser(response.email)
          toast("Info updated successfully!")
        }
        else{
          console.log("FAILED TO RETURN", response)
          toast("Failed to update user info, ensure email has an @")
        }
      })
  }

  // const {user, setUser} = useOutletContext()
  // const [pswd, setPswd] = useState('')
  return (
    <>
      <Form onSubmit={(e)=>handleSubmit(e)}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label for="emailField">Email</Form.Label>
          <Form.Control type="email" id="emailField" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <Form.Text className="text-muted">
          We'll never share your email with anyone else.
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label for="passwordField">Password not displayed for security reasons, feel free to submit a new one to update password.</Form.Label>
          <Form.Control type="password" id="passwordField" placeholder="Password not displayed for security, feel free to submit a new one." value={pswd} onChange={(e)=>setPswd(e.target.value)}/>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formBasicCheckbox">
        {/* <Form.Check type="checkbox" label="Check me out" /> */}
        </Form.Group>
        <Button variant="primary" type="submit">
        Submit
        </Button>
      </Form>
    </>
  )
}
