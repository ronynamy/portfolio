import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects">
      <Container>
        <h2 className="section-title mb-5">Projects</h2>
        <Row className="g-4">
          {projects.map((p) => (
            <Col key={p.id} sm={6} lg={4}>
              <Card className="h-100 card-accent-top">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold mb-2">{p.title}</Card.Title>
                  <Card.Text className="text-muted flex-grow-1">{p.description}</Card.Text>
                  <div className="mb-3 d-flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <Badge key={tag} bg="success" style={{ background: 'var(--accent)' }}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="d-flex gap-2">
                    <Button size="sm" className="btn-accent btn" href={p.github} target="_blank">
                      GitHub
                    </Button>
                    {p.live && (
                      <Button size="sm" variant="outline-secondary" href={p.live} target="_blank">
                        Live
                      </Button>
                    )}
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
