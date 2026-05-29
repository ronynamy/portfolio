import { Container } from 'react-bootstrap';
import { about } from '../data/portfolio';

export default function About() {
  return (
    <section id="about">
      <Container>
        <h2 className="section-title mb-5">About Me</h2>
        <p className="fs-5" style={{ whiteSpace: 'pre-line', maxWidth: '680px', color: 'var(--text-primary)' }}>
          {about.trim()}
        </p>
      </Container>
    </section>
  );
}
