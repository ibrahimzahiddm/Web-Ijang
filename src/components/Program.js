import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { WA_LINK } from "../config";

// Daftar program sekolah. Edit judul, deskripsi, ikon (Bootstrap Icons) dan gambar di sini.
const PROGRAMS = [
  {
    icon: "bi-translate",
    title: "Dream Language Program",
    text: "Program pengembangan bahasa Inggris dan bahasa asing melalui percakapan, debat, pidato, dan praktik komunikasi sehari-hari.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: "bi-cpu-fill",
    title: "Future Technology Program",
    text: "Pembelajaran teknologi, coding, robotika, literasi digital, dan kecerdasan buatan (AI).",
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: "bi-lightbulb-fill",
    title: "Young Innovators Program",
    text: "Melatih kreativitas dan kemampuan berpikir kritis melalui penelitian sederhana, eksperimen, dan proyek inovatif.",
    img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: "bi-heart-pulse-fill",
    title: "Healthy Body, Strong Mind",
    text: "Program olahraga, kesehatan, kebugaran, dan pembentukan mental yang kuat.",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: "bi-people-fill",
    title: "Dream of Kindness",
    text: "Program sosial untuk menumbuhkan empati, kepedulian, kepemimpinan, dan semangat membantu sesama.",
    img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Program() {
  return (
    <section id="program" className="section-pad bg-alt">
      <Container>
        <div className="text-center mb-5">
          <span className="section-eyebrow">Program Unggulan</span>
          <h2 className="section-title">Wadah Tumbuhnya Setiap Mimpi</h2>
          <div className="divider" />
          <p className="text-muted mx-auto" style={{ maxWidth: 560 }}>
            Program yang dirancang agar siswa tumbuh cerdas, berkarakter, dan percaya diri.
          </p>
        </div>

        {/* 1 kolom di HP, 2 di tablet, 3 di desktop; baris terakhir otomatis di tengah */}
        <Row className="g-4 justify-content-center">
          {PROGRAMS.map((p) => (
            <Col key={p.title} xs={12} md={6} lg={4}>
              <Card className="program-card h-100">
                <Card.Img variant="top" src={p.img} alt={p.title} loading="lazy" />
                <Card.Body className="px-4 pb-4">
                  <span className="icon-circle mb-3"><i className={`bi ${p.icon}`} /></span>
                  <Card.Title>{p.title}</Card.Title>
                  <Card.Text>{p.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="cta-band text-center mt-5">
          <h2 className="mb-2">Ingin tahu lebih banyak?</h2>
          <p className="mb-4 opacity-75">Hubungi kami dan konsultasikan kebutuhan pendidikan putra-putri Anda.</p>
          {/* CTA -> WhatsApp. Nomor & pesan diatur di src/config.js */}
          <Button
            as="a"
            size="lg"
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent px-5"
          >
            <i className="bi bi-whatsapp me-2" />
            Konsultasi via WA
          </Button>
        </div>
      </Container>
    </section>
  );
}
