import { Navbar as BsNavbar, Nav, Container, Button } from "react-bootstrap";
import Logo from "./Logo";
import { SCHOOL_NAME, WA_LINK } from "../config";

export default function Navbar() {
  return (
    <BsNavbar expand="lg" fixed="top" className="site-navbar">
      <Container>
        <BsNavbar.Brand href="#home">
          <Logo />
          <span>{SCHOOL_NAME}</span>
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-nav" />
        <BsNavbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#program">Program</Nav.Link>
            {/* CTA -> WhatsApp. Nomor & pesan diatur di src/config.js */}
            <Button
              as="a"
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent ms-lg-3 mt-2 mt-lg-0 px-4"
            >
              <i className="bi bi-whatsapp me-2" />
              Hubungi Kami
            </Button>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
