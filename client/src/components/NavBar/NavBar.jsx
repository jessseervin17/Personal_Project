// import React from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate, NavLink } from 'react-router';
import { userLogOut } from '../../utilities';
import '../../App.css';
import { ToastContainer } from 'react-toastify';

export default function NavBar({ user, setUser }) {
  const [expanded, setExpanded] = useState(false);
  const close = () => setExpanded(false);
  const navigate = useNavigate()

  // const loggingOut = async()=>{
  //   await userLogOut()
  //     .then((response)=>{
  //       setUser(response)
  //       navigate("/login")
  //     })
  // }

  return (
    <>
      <Navbar expand="lg" className="op-navbar" expanded={expanded} onToggle={setExpanded}>
        <Container>
          <Navbar.Brand as={Link} to="/home" className="op-navbar__brand d-lg-none" onClick={close}>
            Outdoor Planner
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="op-main-nav" aria-label="Toggle navigation menu" />
          <Navbar.Collapse id="op-main-nav">
            <Nav as="ul" className="op-navbar__links me-lg-auto" role="list">
              <li>
                <Nav.Link as={NavLink} to="/home" onClick={close}>Home</Nav.Link>
              </li>
              <li>
                <Nav.Link as={NavLink} to="/search" onClick={close}>Search</Nav.Link>
              </li>
              <li>
                <Nav.Link as={NavLink} to="/trips/new" onClick={close}>Add a Trip</Nav.Link>
              </li>
            </Nav>
            <div className="op-navbar__user">
              <span className="op-navbar__email" title={user}>{user}</span>
              <Button id="update-user-info" variant="outline-primary" size="sm" onClick={()=>navigate("/updateInfo")}>Update User Info</Button>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={async()=> setUser(await userLogOut())}
              >
                Logout
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}
