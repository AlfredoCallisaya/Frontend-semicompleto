import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <Container fluid>
      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white">
              <h3 className="mb-0">🏠 Panel Principal</h3>
            </Card.Header>
            <Card.Body>
              <h4>
                Bienvenido {user?.nombre} {user?.apellido}!
              </h4>
              <p className="text-muted">Rol: {user?.rol_nombre}</p>

              <Row className="mt-4">
                <Col md={6}>
                  <Card className="h-100">
                    <Card.Body>
                      <h5>📊 Resumen del Sistema</h5>
                      <p>
                        Gestiona todas las operaciones de tu veterinaria desde
                        aquí.
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card className="h-100">
                    <Card.Body>
                      <h5>🚀 Acciones Rápidas</h5>
                      <ul>
                        <li>Agendar nueva cita</li>
                        <li>Registrar nuevo cliente</li>
                        <li>Agregar mascota</li>
                      </ul>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
