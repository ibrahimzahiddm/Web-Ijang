// =====================================================================
// KONFIGURASI SEKOLAH  -- EDIT DI SINI
// =====================================================================

// >>> GANTI NOMOR WHATSAPP DI SINI <<<
// Format: kode negara tanpa "+" dan tanpa angka 0 di depan.
// Contoh: 0812-3456-7890  ->  "6281234567890"
export const WA_NUMBER = "628XXXXXXXXXX";

// >>> GANTI PESAN OTOMATIS WHATSAPP DI SINI <<<
export const WA_MESSAGE =
  "Halo A Thousand Dreams School, saya ingin bertanya tentang informasi sekolah.";

// Link final yang dipakai semua tombol CTA (jangan diubah)
export const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  WA_MESSAGE
)}`;

export const SCHOOL_NAME = "A Thousand Dreams School";

// >>> GANTI LOGO DI SINI <<<
// Taruh file logo di folder  public/  lalu sesuaikan nama file-nya.
// Contoh: public/logo.png  ->  "logo.png"
// Isi dengan "" (kosong) untuk menampilkan ikon placeholder.
// PUBLIC_URL dipakai agar logo tetap muncul di GitHub Pages (subfolder /Web-Ijang/).
const LOGO_FILE = "logo.png";
export const LOGO_SRC = LOGO_FILE ? `${process.env.PUBLIC_URL}/${LOGO_FILE}` : "";
