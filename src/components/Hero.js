import { Container, Row, Col, Button } from "react-bootstrap";
import { WA_LINK } from "../config";

// Ganti gambar hero di sini (URL Unsplash atau file di public/images/)
const HERO_IMG =
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <span className="section-eyebrow">Selamat Datang</span>
            <h1>
              Tempat Lahirnya <span>Ribuan Mimpi</span> Generasi Muda
            </h1>
            <p className="lead mt-3 mb-4">
              Kami mendampingi setiap siswa untuk berani bermimpi, membangun
              karakter yang kuat, dan berusaha mewujudkan cita-citanya.
            </p>
            <div className="d-flex flex-wrap gap-3">
              {/* CTA -> WhatsApp. Nomor & pesan diatur di src/config.js */}
              <Button
                as="a"
                size="lg"
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent px-4"
              >
                <i className="bi bi-whatsapp me-2" />
                Konsultasi via WA
              </Button>
              <Button
                as="a"
                size="lg"
                href="#about"
                variant="outline-primary"
                className="btn-outline-primary-custom px-4"
              >
                Kenali Kami
              </Button>
            </div>
          </Col>

          <Col lg={6}>
            <div className="hero-visual">
              <img
                className="hero-img"
                src={HERO_IMG}
                alt="Siswa belajar bersama di sekolah"
                loading="eager"
              />
              <div className="hero-badge">
                <i className="bi bi-stars" />
                <span>Berani Bermimpi,<br />Berani Berusaha</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
