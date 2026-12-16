// import React from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router';
import '../../App.css';
// import userAuth from '../../utilities';

/*
    Presentational wrapper around the auth form.
    NOTE: the page submit handlers read event.target[0] (email) and
    event.target[1] (password), so those two inputs must stay first in the form.
    Extra props (e.g. onSubmit) are passed straight to the <Form>.
*/
export default function AuthForm( { title = 'Login', emailHint = '', switchText = '', switchLinkText = '', switchTo = '/login', passwordAutoComplete = 'current-password', ...props } ) {
  return (
    <main className="op-auth">
        <div className="op-auth__panel">
            <p className="op-auth__brand">Outdoor Planner</p>
            <h1 className="op-auth__title">{title}</h1>
            <Form {...props} className="op-auth__form">
                <Form.Group className="mb-3" controlId="authEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" autoComplete="email" required />
                    {emailHint && <Form.Text className="text-muted">{emailHint}</Form.Text>}
                </Form.Group>

                <Form.Group className="mb-4" controlId="authPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Enter password" autoComplete={passwordAutoComplete} required />
                </Form.Group>
                <Button variant="primary" type="submit" size="lg" className="w-100">
                    Start your adventure!
                </Button>
            </Form>
            <p className="op-auth__switch">
                {switchText} <Link to={switchTo}>{switchLinkText}</Link>
            </p>
        </div>
    </main>
  )
}
