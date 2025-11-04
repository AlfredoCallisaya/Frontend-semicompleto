import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const TreatmentsList: React.FC = () => {
  return (
    <Container fluid>
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h3>Gestión de Tratamientos</h3>
            </Card.Header>
            <Card.Body>
              <p>Aquí irá la gestión de tratamientos y servicios.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TreatmentsList;