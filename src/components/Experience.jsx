import { Container, Card } from 'react-bootstrap';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience">
      <Container>
        <h2 className="section-title mb-5">Experience</h2>
        <div className="d-flex flex-column gap-4" style={{ maxWidth: 760 }}>
          {experience.map((exp, i) => (
            <Card key={exp.id} className="card-accent-top">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
                  <div>
                    <h5 className="fw-bold mb-0">{exp.role}</h5>
                    <span className="text-accent fw-semibold">{exp.company}</span>
                  </div>
                  <span className="text-muted small">{exp.period}</span>
                </div>
                <ul className="mb-0 ps-3">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="text-muted mb-1">
                      {b}
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
