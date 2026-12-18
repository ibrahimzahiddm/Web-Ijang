import { Container, Row, Col } from "react-bootstrap";
import Logo from "./Logo";
import { SCHOOL_NAME, WA_LINK } from "../config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4">
          <Col md={6}>
            <div className="footer-brand mb-3">
              <Logo large />
              <span>{SCHOOL_NAME}</span>
            </div>
            <p className="mb-0" style={{ maxWidth: 380 }}>
              Tempat lahirnya ribuan mimpi dan harapan generasi muda.
            </p>
          </Col>

          <Col xs={6} md={3}>
            <h6>Navigasi</h6>
            <ul className="list-unstyled mb-0">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#program">Program</a></li>
            </ul>
          </Col>

          <Col xs={6} md={3}>
            <h6>Kontak</h6>
            {/* Tautan cepat WhatsApp. Nomor & pesan diatur di src/config.js */}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <i className="bi bi-whatsapp me-2" />
              Chat via WhatsApp
            </a>
          </Col>
        </Row>

        <hr className="my-4" />
        <p className="text-center small mb-0">
          &copy; {new Date().getFullYear()} {SCHOOL_NAME}. Hak cipta dilindungi.
        </p>
      </Container>
    </footer>
  );
}
