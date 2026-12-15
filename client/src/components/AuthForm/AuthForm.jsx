// import React from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
// import userAuth from '../../utilities';


export default function AuthForm( { ...props } ) {
    // const handleSubmit=(event, url)=>{
    //     event.preventDefault()
    //     console.log(event)
    //     let email=event.target[0].value
    //     let password=event.target[1].value
    //     userAuth(email=email, password=password, url)


    // }

    /*
        Function taking in form event
        Within said function:
        - event.preventDefault()
        - send in url, email, and password to Auth function
        - eval response and respond appropriately

        Bootstrap form component to take care of business
        */
  return (
    <>
        <div>AuthForm</div>
        <Form {...props}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter email" />
            <Form.Text className="text-muted">
            We'll never share your email with anyone else.
            </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
        </Form.Group>
        {/* <Form.Group className="mb-3" controlId="formBasicCheckbox">
            <Form.Check type="checkbox" label="Check me out" />
        </Form.Group> */}
        <Button variant="primary" type="submit">
            Submit
        </Button>
        </Form>
    </>
  )
}
