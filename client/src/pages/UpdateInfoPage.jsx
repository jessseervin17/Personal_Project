// import React from 'react'
import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { updateWholeUser, updatePartialUser } from '../utilities';
import { useLoaderData, useOutletContext } from 'react-router';

export default function UpdateInfoPage() {

  const userInfo = useLoaderData()
  const { user, setUser } = useOutletContext()
  const [email, setEmail] = useState(userInfo.email)
  const [pswd, setPswd] = useState(userInfo.password)

  useEffect(()=>{
    setUser(email)
  }, [user])

  const handleSubmit = async (e)=>{
    e.preventDefault();
    let emailField = document.getElementById("emailField");
    let pswdField = document.getElementById("passwordField");
    let email = emailField.value;
    let pswd = pswdField.value;
    const userObj = {
      email: email,
      password: pswd
    }
    if (userInfo.email === email && userInfo.password===password){
      await updateWholeUser(userObj)
        .then((response)=>{
          setUser(response.data.email)
        })
    }
    else{
      await updatePartialUser(userObj)
        .then((response)=>{
          setUser(response.data.email)
        })
    }
  }

  // const {user, setUser} = useOutletContext()
  // const [pswd, setPswd] = useState('')
  return (
    <>
      <div>UpdateInfoPage</div>
      <Form onSubmit={(e)=>handleSubmit(e)}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" id="emailField" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <Form.Text className="text-muted">
          We'll never share your email with anyone else.
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password: Won't display password but submit one to change it to that.</Form.Label>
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
