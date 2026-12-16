import React from 'react';
import { NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

export function NavbarComponent() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={NavLink} to="/">Padma Lounge</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {isAuthenticated ? (
              <>
                <NavLink className="nav-link" to="/menu">Menu</NavLink>
                <NavLink className="nav-link" to="/cart">Cart</NavLink>
                <NavLink className="nav-link" to="/orders">My Orders</NavLink>
                <NavLink className="nav-link" to="/profile">Profile</NavLink>
              </>
            ) : (
              <>
                <NavLink className="nav-link" to="/menu">Menu</NavLink>
              </>
            )}
          </Nav>
          <Nav>
            {isAuthenticated ? (
              <>
                <NavLink className="nav-link" to="/admin-dashboard">Admin</NavLink>
                <Button onClick={logout} variant="link">
                  Logout ({user?.email})
                </Button>
              </>
            ) : (
              <>
                <NavLink className="nav-link" to="/login">Login</NavLink>
                <NavLink className="nav-link" to="/register">Register</NavLink>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
