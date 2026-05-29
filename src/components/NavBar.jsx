import { Navbar, Nav, Container } from 'react-bootstrap';
import { meta } from '../data/portfolio';

const links = ['Hero', 'About', 'Projects', 'Skills', 'Experience', 'Contact'];

export default function NavBar() {
  return (
    <Navbar expand="md" sticky="top" className="site-navbar">
      <Container>
        <Navbar.Brand href="#hero">{meta.name}</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto gap-1">
            {links.map((link) => (
              <Nav.Link key={link} href={`#${link.toLowerCase()}`}>
                {link}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
