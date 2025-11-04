import React from 'react';
import { Navbar as BsNavbar, Container, Nav, Dropdown } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <BsNavbar bg="white" expand="lg" className="border-bottom shadow-sm">
      <Container fluid className="px-3">
        <BsNavbar.Brand href="#" className="fw-bold text-primary">
          🐾 Patitas
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="top-navbar" />
        <BsNavbar.Collapse id="top-navbar">
          <Nav className="ms-auto">
            <Dropdown align="end">
            <Dropdown.Toggle variant="light" id="dropdown-user">
              👤 {user?.nombres} {user?.apellidos}
            </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>📋 Perfil</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout}>
                  🚪 Cerrar sesión
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
