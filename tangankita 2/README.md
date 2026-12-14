# TanganKita — E-commerce Kerajinan Tangan

Project Web Design Essentials — Kelompok 10 (LB11).
Dibangun dengan **React + Vite + Tailwind CSS v4 + React Router**.

## Menjalankan

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil build di folder dist/
```

Butuh Node.js 20 atau lebih baru.

## Halaman

| Halaman | URL | Sumber |
|---|---|---|
| Homepage | `/` | Wireframe hal. 1 |
| Shop / All Products | `/shop` | Wireframe hal. 2 |
| Product Detail | `/produk/:slug` | Wireframe hal. 3 |
| Login | `/login` | Wireframe hal. 4 |
| Register | `/daftar` | Wireframe hal. 5 |
| Shopping Cart | `/keranjang` | Wireframe hal. 6 |
| Payment Form (Checkout) | `/checkout` | Baru (wajib login) |
| Request Design | `/request-design` | Baru |
| Profil (profil, pesanan, request) | `/profil` | Baru (wajib login) |
| Delivery | `/pengiriman` | Baru |
| 404 | lainnya | Baru |

Navbar dan Footer tampil di semua halaman (`src/App.jsx` → `Layout`).

## Keputusan desain yang diterapkan

- **Warna 60-30-10** (token di `src/index.css`):
  krem `cream-*` untuk latar, konten, dan form (60%), hijau zaitun `olive-*` untuk banner, footer, dan identitas merek (30%), terakota `terracotta-*` hanya untuk tombol aksi utama (10%).
- **Tipografi**: heading memakai serif *Fraunces*, body/harga/form memakai sans-serif *Plus Jakarta Sans*.
  Urutan ukuran: Judul > Sub judul > Harga (tebal) > Deskripsi.
- **Komponen konsisten**: ikon outline tipis (stroke 1.5), tombol & card rounded, dan shadow/padding yang sama (`btn-*`, `card`, `input`).
- **Layout**: hierarki visual yang jelas, F-pattern di Shop (pencarian di kiri atas), grid 4 kolom di Homepage & Shop, banyak whitespace, tombol konversi selalu terlihat.
- **Tanpa animasi hover**: kartu, tombol, dan ikon tidak bergerak/membesar saat di-hover.

## Struktur folder

```
src/
  components/   Navbar, Footer, ProductCard, ProductArt (ilustrasi), Icons, ui, AuthShell
  context/      CartContext, AuthContext, ToastContext
  data/         products.js (data dummy), shop.js (promo & ongkir)
  pages/        semua halaman
  utils/        format rupiah, validasi, localStorage
```

## Catatan prototipe

- **Data & login masih tiruan (mock).** Keranjang, akun, pesanan, dan request disimpan di `localStorage` browser, belum ada backend.
- **Gambar produk** saat ini memakai ilustrasi SVG otomatis. Untuk memakai foto asli, simpan fotonya di `public/images/` lalu isi field `images` di `src/data/products.js`, misalnya `images: ['/images/tas-rajut-1.jpg']`.
  Foto hero diatur lewat `HERO_IMAGE` di `src/pages/Home.jsx`.
- **Kode promo contoh**: `TANGANKITA10` (diskon 10%) dan `KADOUNIK` (potongan Rp25.000, minimal belanja Rp150.000).
- **Gratis ongkir** untuk belanja minimal Rp300.000.
- **Hosting statis** tanpa pengaturan rewrite (mis. GitHub Pages): build dengan `VITE_HASH_ROUTER=true npm run build`.
