import { useState } from "react";
import { LOGO_SRC, SCHOOL_NAME } from "../config";

// Menampilkan logo dari config.js. Jika file logo kosong / tidak ditemukan,
// otomatis tampil ikon placeholder (topi wisuda).
export default function Logo({ large = false }) {
  const [failed, setFailed] = useState(false);
  const showImage = LOGO_SRC && !failed;

  return (
    <span className={`logo-box ${large ? "logo-lg" : ""}`} aria-hidden={!showImage}>
      {showImage ? (
        <img src={LOGO_SRC} alt={`Logo ${SCHOOL_NAME}`} onError={() => setFailed(true)} />
      ) : (
        <i className="bi bi-mortarboard-fill" />
      )}
    </span>
  );
}
