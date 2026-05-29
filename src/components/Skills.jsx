import { Container, Row, Col, Card } from 'react-bootstrap';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills">
      <Container>
        <h2 className="section-title mb-5">Skills</h2>
        <Row className="g-4">
          {Object.entries(skills).map(([category, items]) => (
            <Col key={category} sm={6} md={4}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title className="text-accent fw-bold mb-3">{category}</Card.Title>
                  <div className="d-flex flex-wrap gap-2">
                    {items.map((skill, i) => (
                      <span
                        key={skill}
                        className="skill-badge"
                        style={{ animationDelay: `${i * 0.25}s` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
