import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { meta } from '../data/portfolio';

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert('Message sent! (wire up your backend or EmailJS here)');
  }

  return (
    <section id="contact">
      <Container>
        <h2 className="section-title mb-5">Contact</h2>
        <Row className="gy-5">
          <Col md={5}>
            <p className="text-muted mb-4">
              Have a question, an opportunity, or just want to say hi? Drop me a message.
            </p>
            <ul className="list-unstyled">
              <li className="mb-3">
                <span className="text-accent fw-semibold">Email</span>
                <br />
                <a href={`mailto:${meta.email}`} className="contact-link">
                  {meta.email}
                </a>
              </li>
              <li className="mb-3">
                <span className="text-accent fw-semibold">GitHub</span>
                <br />
                <a href={meta.github} target="_blank" rel="noreferrer" className="contact-link">
                  {meta.github.replace('https://', '')}
                </a>
              </li>
              <li className="mb-3">
                <span className="text-accent fw-semibold">LinkedIn</span>
                <br />
                <a href={meta.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                  {meta.linkedin.replace('https://', '')}
                </a>
              </li>
            </ul>
          </Col>
          <Col md={6} className="offset-md-1">
            <Card>
              <Card.Body className="p-4">
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Your name" required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" required />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="Your message..." required />
                  </Form.Group>
                  <Button type="submit" className="btn-accent btn w-100">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
