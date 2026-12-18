import { Container, Row, Col } from "react-bootstrap";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80";

const POINTS = [
  { icon: "bi-stars", title: "Berani Bermimpi", text: "Setiap siswa didorong memiliki cita-cita yang besar." },
  { icon: "bi-shield-check", title: "Karakter Kuat", text: "Nilai kejujuran, tanggung jawab, dan empati ditanamkan setiap hari." },
  { icon: "bi-rocket-takeoff", title: "Gigih Berusaha", text: "Siswa dibimbing untuk berusaha nyata mewujudkan mimpinya." },
];

export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <img
              className="about-img"
              src={ABOUT_IMG}
              alt="Suasana belajar di ruang kelas"
              loading="lazy"
            />
          </Col>
          <Col lg={6}>
            <span className="section-eyebrow">Tentang Sekolah</span>
            <h2 className="section-title">A Thousand Dreams School</h2>
            <div className="divider" />
            <p className="fs-5">
              A Thousand Dreams School merupakan sekolah yang menjadi tempat
              lahirnya ribuan mimpi dan harapan generasi muda. Sekolah ini
              mendidik siswa agar berani bermimpi, memiliki karakter kuat, dan
              berusaha mewujudkan cita-citanya.
            </p>

            <div className="mt-4">
              {POINTS.map((p) => (
                <div className="about-point" key={p.title}>
                  <span className="icon-circle"><i className={`bi ${p.icon}`} /></span>
                  <div>
                    <h5 className="mb-1 fs-6 fw-bold">{p.title}</h5>
                    <p className="mb-0 text-muted">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
