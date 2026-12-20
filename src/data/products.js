// =====================================================================
// DATA DUMMY untuk prototipe TanganKita.
// Ganti dengan data asli dari pengrajin / backend saat proyek berlanjut.
//
// Foto produk: isi field `images` dengan path foto asli, misalnya
//   images: ['/images/tas-rajut-1.jpg', '/images/tas-rajut-2.jpg']
// (simpan file fotonya di folder public/images). Selama `images` kosong,
// website memakai ilustrasi SVG otomatis sesuai kategori & warna produk.
// =====================================================================

export const categories = [
  { slug: 'crochet', name: 'Crochet', desc: 'Rajutan benang yang lembut dan hangat' },
  { slug: 'rotan', name: 'Anyaman Rotan', desc: 'Anyaman alami yang kuat dan tahan lama' },
  { slug: 'jahit', name: 'Hand Sewing', desc: 'Jahitan dan sulaman tangan yang rapi' },
  { slug: 'felting', name: 'Needle Felting', desc: 'Figur mungil dari wol yang ditusuk' },
  { slug: 'tenun', name: 'Tenun', desc: 'Kain tenun warisan budaya Nusantara' },
  { slug: 'macrame', name: 'Macrame', desc: 'Simpul tali untuk dekorasi rumah' },
  { slug: 'printmaking', name: 'Printmaking', desc: 'Cetak cukil kayu & linocut' },
  { slug: 'gerabah', name: 'Gerabah', desc: 'Tanah liat yang dibentuk dengan tangan' },
]

const C = {
  krem: { name: 'Krem', hex: '#E7D8BC' },
  sage: { name: 'Sage', hex: '#A3AE84' },
  bata: { name: 'Merah Bata', hex: '#C1633D' },
  coklat: { name: 'Coklat Kayu', hex: '#9A6B43' },
  natural: { name: 'Natural', hex: '#C9A574' },
  hitam: { name: 'Hitam Arang', hex: '#4A443C' },
  biru: { name: 'Biru Indigo', hex: '#45607A' },
  mustard: { name: 'Mustard', hex: '#D2A13D' },
  pink: { name: 'Dusty Pink', hex: '#D79A8E' },
  putih: { name: 'Putih Gading', hex: '#F1EAD8' },
  zaitun: { name: 'Hijau Zaitun', hex: '#6F7C47' },
  marun: { name: 'Marun', hex: '#7E3B32' },
}

// Foto produk dari Pexels (https://www.pexels.com/license/) — bebas dipakai, tanpa atribusi wajib.
// Kunci = slug produk, nilai = ID foto Pexels (lihat di https://www.pexels.com/photo/<ID>/).
// Untuk memakai foto sendiri, isi field `images` di produk, mis. images: ['/images/tas-rajut-1.jpg'].
const PHOTOS = {
  'tas-rajut-granny-square': 33853684,
  'boneka-amigurumi-kelinci': 17357483,
  'tatakan-gelas-rajut': 10257247,
  'keranjang-rotan-serbaguna': 9695849,
  'tas-rotan-bulat-bali': 5211546,
  'lampu-gantung-anyaman-rotan': 3554241,
  'pouch-patchwork-jahit-tangan': 3850493,
  'bantal-sulam-bunga': 34220311,
  'tote-bag-kanvas-sulam': 9587440,
  'gantungan-kunci-felting-kucing': 40987769,
  'bros-felting-jamur': 40233232,
  'mobile-bayi-felting-awan': 234137,
  'syal-tenun-ikat-sumba': 34134364,
  'taplak-meja-tenun-lurik': 6634704,
  'selendang-songket-palembang': 37838554,
  'wall-hanging-macrame-boho': 16820437,
  'gantungan-pot-macrame': 6471700,
  'tirai-macrame-mini': 15527033,
  'poster-cukil-kayu-sawah': 5641904,
  'kartu-ucapan-linocut': 3838322,
  'tote-bag-sablon-manual': 1509308,
  'vas-gerabah-kasongan': 27584197,
  'set-cangkir-keramik-glasir': 18702612,
  'pot-tanah-liat-mini': 2478231,
}
const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop`

const p = (o) => ({ ...o, images: o.images ?? (PHOTOS[o.slug] ? [pexels(PHOTOS[o.slug])] : []) })

export const products = [
  // ---------------- Crochet ----------------
  p({
    id: 1, slug: 'tas-rajut-granny-square', name: 'Tas Rajut Granny Square', category: 'crochet', art: 'bag',
    price: 185000, rating: 4.9, reviews: 128, sold: 340, featured: true,
    colors: [C.krem, C.sage, C.bata],
    short: 'Tas jinjing dari motif granny square klasik, dirajut satu per satu dengan benang katun susu yang lembut.',
    description: 'Setiap kotak granny square dirajut terpisah lalu disambung dengan tangan sehingga tidak ada dua tas yang benar-benar sama. Bagian dalam dilapisi kain furing katun agar barang kecil tidak terselip, dan tali tas diperkuat dengan rajutan ganda supaya awet dipakai sehari-hari.',
    details: { ukuran: '32 x 30 x 8 cm', bahan: 'Benang katun susu, furing katun', waktu: '3–4 hari kerja' },
    artisan: 'Rumah Rajut Bu Sari, Bandung',
  }),
  p({
    id: 2, slug: 'boneka-amigurumi-kelinci', name: 'Boneka Amigurumi Kelinci', category: 'crochet', art: 'toy',
    price: 95000, rating: 4.8, reviews: 86, sold: 210,
    colors: [C.putih, C.pink, C.mustard],
    short: 'Boneka kelinci mungil teknik amigurumi, cocok untuk kado bayi atau hiasan meja.',
    description: 'Dirajut rapat dengan benang katun hypoallergenic dan diisi dakron premium. Mata dibordir (bukan kancing plastik) sehingga aman untuk si kecil. Bisa request inisial nama pada syal boneka.',
    details: { ukuran: 'Tinggi 18 cm', bahan: 'Benang katun, dakron', waktu: '2–3 hari kerja' },
    artisan: 'Rumah Rajut Bu Sari, Bandung',
  }),
  p({
    id: 3, slug: 'tatakan-gelas-rajut', name: 'Tatakan Gelas Rajut (Set 4)', category: 'crochet', art: 'round',
    price: 45000, rating: 4.7, reviews: 54, sold: 190,
    colors: [C.sage, C.krem, C.mustard],
    short: 'Set 4 tatakan gelas bulat bermotif mandala, menyerap air dan melindungi meja.',
    description: 'Motif mandala dirajut dari tengah ke luar dengan benang katun tebal. Bisa dicuci tangan dan tetap rapi setelah dijemur.',
    details: { ukuran: 'Diameter 11 cm', bahan: 'Benang katun tebal', waktu: '1–2 hari kerja' },
    artisan: 'Kriya Simpul, Yogyakarta',
  }),

  // ---------------- Anyaman Rotan ----------------
  p({
    id: 4, slug: 'keranjang-rotan-serbaguna', name: 'Keranjang Rotan Serbaguna', category: 'rotan', art: 'basket',
    price: 165000, rating: 4.8, reviews: 97, sold: 260,
    colors: [C.natural, C.coklat],
    short: 'Keranjang anyaman rotan asli untuk menyimpan selimut, mainan, atau tanaman hias.',
    description: 'Dianyam oleh pengrajin di Cirebon dengan rotan pilihan yang sudah dikeringkan sempurna agar tidak berjamur. Pegangan samping kokoh untuk diangkat.',
    details: { ukuran: 'Ø 35 cm, tinggi 30 cm', bahan: 'Rotan alami, finishing natural', waktu: 'Ready stock' },
    artisan: 'Sentra Rotan Tegalwangi, Cirebon',
  }),
  p({
    id: 5, slug: 'tas-rotan-bulat-bali', name: 'Tas Rotan Bulat Bali', category: 'rotan', art: 'round',
    price: 245000, rating: 4.9, reviews: 143, sold: 410, featured: true,
    colors: [C.natural, C.coklat, C.hitam],
    short: 'Tas selempang rotan bulat dengan tali kulit sintetis, ikon gaya liburan tropis.',
    description: 'Anyaman rotan ate yang rapat dan ringan, dilengkapi kancing kayu serta furing kain batik di bagian dalam. Tali bisa disesuaikan panjangnya.',
    details: { ukuran: 'Ø 20 cm', bahan: 'Rotan ate, kulit sintetis, furing batik', waktu: 'Ready stock' },
    artisan: 'Ate Craft, Karangasem Bali',
  }),
  p({
    id: 6, slug: 'lampu-gantung-anyaman-rotan', name: 'Lampu Gantung Anyaman Rotan', category: 'rotan', art: 'lamp',
    price: 375000, rating: 4.6, reviews: 31, sold: 75,
    colors: [C.natural, C.coklat],
    short: 'Kap lampu gantung rotan yang menghasilkan bayangan cahaya hangat di ruangan.',
    description: 'Anyaman renggang sengaja dibuat agar cahaya membentuk pola di dinding. Sudah termasuk fitting lampu dan kabel 1 meter.',
    details: { ukuran: 'Ø 40 cm, tinggi 28 cm', bahan: 'Rotan alami, fitting E27', waktu: '5–7 hari kerja' },
    artisan: 'Sentra Rotan Tegalwangi, Cirebon',
  }),

  // ---------------- Hand Sewing ----------------
  p({
    id: 7, slug: 'pouch-patchwork-jahit-tangan', name: 'Pouch Patchwork Jahit Tangan', category: 'jahit', art: 'pouch',
    price: 75000, rating: 4.7, reviews: 62, sold: 180,
    colors: [C.biru, C.bata, C.sage],
    short: 'Pouch serbaguna dari potongan kain perca yang dijahit tangan dengan tusuk jelujur.',
    description: 'Memanfaatkan sisa kain tenun dan batik sehingga setiap pouch punya kombinasi motif unik. Ritsleting YKK dan lapisan dalam anti air.',
    details: { ukuran: '20 x 13 cm', bahan: 'Kain perca katun, ritsleting YKK', waktu: '2 hari kerja' },
    artisan: 'Perca Lestari, Solo',
  }),
  p({
    id: 8, slug: 'bantal-sulam-bunga', name: 'Bantal Sulam Bunga', category: 'jahit', art: 'cushion',
    price: 155000, rating: 4.8, reviews: 45, sold: 98,
    colors: [C.krem, C.pink, C.sage],
    short: 'Sarung bantal linen dengan sulaman bunga liar yang dikerjakan sepenuhnya dengan tangan.',
    description: 'Satu sarung bantal membutuhkan sekitar 12 jam menyulam. Ritsleting tersembunyi di sisi bawah, isi bantal dijual terpisah.',
    details: { ukuran: '40 x 40 cm', bahan: 'Linen, benang sulam katun', waktu: '4–5 hari kerja' },
    artisan: 'Perca Lestari, Solo',
  }),
  p({
    id: 9, slug: 'tote-bag-kanvas-sulam', name: 'Tote Bag Kanvas Sulam', category: 'jahit', art: 'bag',
    price: 125000, rating: 4.6, reviews: 70, sold: 150,
    colors: [C.putih, C.hitam],
    short: 'Tote bag kanvas tebal dengan sulaman nama atau inisial sesuai permintaan.',
    description: 'Kanvas 12 oz yang kuat untuk laptop dan buku kuliah. Kamu bisa menuliskan inisial di catatan pesanan untuk disulam secara personal.',
    details: { ukuran: '38 x 40 cm', bahan: 'Kanvas 12 oz, benang sulam', waktu: '3 hari kerja' },
    artisan: 'Jahit Rasa, Malang',
  }),

  // ---------------- Needle Felting ----------------
  p({
    id: 10, slug: 'gantungan-kunci-felting-kucing', name: 'Gantungan Kunci Felting Kucing', category: 'felting', art: 'toy',
    price: 55000, rating: 4.9, reviews: 112, sold: 380,
    colors: [C.mustard, C.hitam, C.putih],
    short: 'Kucing gemoy dari wol yang ditusuk ribuan kali hingga padat, lengkap dengan ring kunci.',
    description: 'Bisa request warna bulu menyerupai kucing peliharaanmu — cukup kirim foto lewat halaman Request Design.',
    details: { ukuran: 'Tinggi 6 cm', bahan: 'Wol merino, ring stainless', waktu: '2–3 hari kerja' },
    artisan: 'Wol Mungil Studio, Jakarta',
  }),
  p({
    id: 11, slug: 'bros-felting-jamur', name: 'Bros Felting Jamur', category: 'felting', art: 'round',
    price: 35000, rating: 4.7, reviews: 48, sold: 160,
    colors: [C.bata, C.mustard],
    short: 'Bros jamur mungil yang manis dipasang di tas, topi, atau jaket denim.',
    description: 'Ringan dan tidak merusak kain berkat peniti bros berkualitas. Setiap jamur punya titik-titik yang sedikit berbeda.',
    details: { ukuran: '4 x 4 cm', bahan: 'Wol merino, peniti bros', waktu: 'Ready stock' },
    artisan: 'Wol Mungil Studio, Jakarta',
  }),
  p({
    id: 12, slug: 'mobile-bayi-felting-awan', name: 'Mobile Bayi Felting Awan', category: 'felting', art: 'hanging',
    price: 225000, rating: 4.8, reviews: 22, sold: 40,
    colors: [C.putih, C.sage, C.pink],
    short: 'Gantungan boks bayi berbentuk awan, bulan, dan bintang dari wol lembut.',
    description: 'Warna kalem yang menenangkan untuk kamar bayi. Rangka dari kayu pinus yang diamplas halus.',
    details: { ukuran: 'Panjang 55 cm', bahan: 'Wol merino, kayu pinus', waktu: '5 hari kerja' },
    artisan: 'Wol Mungil Studio, Jakarta',
  }),

  // ---------------- Tenun ----------------
  p({
    id: 13, slug: 'syal-tenun-ikat-sumba', name: 'Syal Tenun Ikat Sumba', category: 'tenun', art: 'cloth',
    price: 295000, rating: 4.9, reviews: 39, sold: 85, featured: true,
    colors: [C.biru, C.marun, C.coklat],
    short: 'Syal tenun ikat dengan pewarna alami dari akar mengkudu dan daun tarum.',
    description: 'Ditenun dengan alat tenun gedogan oleh mama-mama penenun di Sumba Timur. Motif kuda dan ayam melambangkan kehormatan dan keberanian.',
    details: { ukuran: '180 x 45 cm', bahan: 'Benang katun, pewarna alami', waktu: 'Ready stock' },
    artisan: 'Kelompok Tenun Lambanapu, Sumba Timur',
  }),
  p({
    id: 14, slug: 'taplak-meja-tenun-lurik', name: 'Taplak Meja Tenun Lurik', category: 'tenun', art: 'cloth',
    price: 185000, rating: 4.6, reviews: 27, sold: 60,
    colors: [C.zaitun, C.coklat, C.hitam],
    short: 'Runner meja dari kain lurik ATBM bermotif garis khas Klaten.',
    description: 'Kain lurik ditenun dengan alat tenun bukan mesin (ATBM) dan dijahit tepi dengan rumbai pendek.',
    details: { ukuran: '150 x 35 cm', bahan: 'Katun lurik ATBM', waktu: 'Ready stock' },
    artisan: 'Lurik Pedan, Klaten',
  }),
  p({
    id: 15, slug: 'selendang-songket-palembang', name: 'Selendang Songket Palembang', category: 'tenun', art: 'cloth',
    price: 850000, rating: 5.0, reviews: 14, sold: 21,
    colors: [C.marun, C.zaitun],
    short: 'Selendang songket dengan benang emas, cocok untuk acara adat maupun kado istimewa.',
    description: 'Motif bunga cempaka ditenun dengan teknik sungkit benang emas. Satu selendang dikerjakan sekitar tiga minggu.',
    details: { ukuran: '200 x 60 cm', bahan: 'Sutra, benang emas', waktu: 'Pre-order 3 minggu' },
    artisan: 'Songket Cek Ipah, Palembang',
  }),

  // ---------------- Macrame ----------------
  p({
    id: 16, slug: 'wall-hanging-macrame-boho', name: 'Wall Hanging Macrame Boho', category: 'macrame', art: 'hanging',
    price: 215000, rating: 4.8, reviews: 76, sold: 190, featured: true,
    colors: [C.krem, C.sage, C.bata],
    short: 'Hiasan dinding macrame bergaya boho dengan simpul square knot dan rumbai panjang.',
    description: 'Tali katun 4 mm disimpul pada batang kayu jati bekas. Memberi kesan hangat dan natural di kamar kos maupun ruang tamu.',
    details: { ukuran: '60 x 90 cm', bahan: 'Tali katun 4 mm, kayu jati', waktu: '3–4 hari kerja' },
    artisan: 'Kriya Simpul, Yogyakarta',
  }),
  p({
    id: 17, slug: 'gantungan-pot-macrame', name: 'Gantungan Pot Macrame', category: 'macrame', art: 'planter',
    price: 85000, rating: 4.7, reviews: 91, sold: 300,
    colors: [C.krem, C.zaitun],
    short: 'Plant hanger macrame untuk pot diameter 12–18 cm, bikin sudut ruangan lebih hijau.',
    description: 'Kuat menahan pot hingga 3 kg. Ring kayu di bagian atas memudahkan digantung di paku atau hook plafon.',
    details: { ukuran: 'Panjang 100 cm', bahan: 'Tali katun, ring kayu', waktu: 'Ready stock' },
    artisan: 'Kriya Simpul, Yogyakarta',
  }),
  p({
    id: 18, slug: 'tirai-macrame-mini', name: 'Tirai Macrame Mini', category: 'macrame', art: 'hanging',
    price: 320000, rating: 4.5, reviews: 18, sold: 32,
    colors: [C.putih, C.krem],
    short: 'Tirai pintu macrame motif berlian, menyaring cahaya tanpa membuat ruangan gelap.',
    description: 'Cocok untuk pintu kamar, jendela kecil, atau backdrop foto. Bisa request ukuran custom.',
    details: { ukuran: '80 x 150 cm', bahan: 'Tali katun 3 mm, kayu', waktu: '7 hari kerja' },
    artisan: 'Simpul Kita, Bogor',
  }),

  // ---------------- Printmaking ----------------
  p({
    id: 19, slug: 'poster-cukil-kayu-sawah', name: 'Poster Cukil Kayu "Sawah"', category: 'printmaking', art: 'frame',
    price: 150000, rating: 4.8, reviews: 25, sold: 55,
    colors: [C.zaitun, C.hitam, C.bata],
    short: 'Cetak cukil kayu edisi terbatas bertema sawah dan petani, dicetak manual di kertas daur ulang.',
    description: 'Edisi terbatas 30 lembar, masing-masing bernomor dan bertanda tangan seniman. Bingkai kayu tersedia sebagai opsi.',
    details: { ukuran: 'A3 (29,7 x 42 cm)', bahan: 'Tinta cetak, kertas daur ulang', waktu: 'Ready stock' },
    artisan: 'Studio Cukil Cepit, Yogyakarta',
  }),
  p({
    id: 20, slug: 'kartu-ucapan-linocut', name: 'Kartu Ucapan Linocut (Set 5)', category: 'printmaking', art: 'cards',
    price: 60000, rating: 4.9, reviews: 58, sold: 220,
    colors: [C.bata, C.biru],
    short: 'Lima kartu ucapan bermotif flora Nusantara hasil cetak linocut, lengkap dengan amplop.',
    description: 'Pas untuk ulang tahun, wisuda, atau ucapan terima kasih. Bagian dalam kosong supaya kamu bisa menulis pesan sendiri.',
    details: { ukuran: '10 x 15 cm', bahan: 'Kertas art 250 gsm', waktu: 'Ready stock' },
    artisan: 'Studio Cukil Cepit, Yogyakarta',
  }),
  p({
    id: 21, slug: 'tote-bag-sablon-manual', name: 'Tote Bag Sablon Manual', category: 'printmaking', art: 'bag',
    price: 110000, rating: 4.6, reviews: 40, sold: 120,
    colors: [C.krem, C.zaitun],
    short: 'Tote bag dengan sablon manual motif daun pakis, setiap cetakan punya tekstur unik.',
    description: 'Disablon satu per satu dengan tinta water-based yang ramah lingkungan dan tidak mudah luntur.',
    details: { ukuran: '36 x 40 cm', bahan: 'Kanvas, tinta water-based', waktu: 'Ready stock' },
    artisan: 'Jahit Rasa, Malang',
  }),

  // ---------------- Gerabah ----------------
  p({
    id: 22, slug: 'vas-gerabah-kasongan', name: 'Vas Gerabah Kasongan', category: 'gerabah', art: 'vase',
    price: 135000, rating: 4.7, reviews: 33, sold: 70,
    colors: [C.bata, C.natural],
    short: 'Vas tanah liat bakar dari sentra gerabah Kasongan dengan ukiran garis sederhana.',
    description: 'Dibentuk dengan teknik putar dan dibakar tradisional. Cocok untuk bunga kering atau sebagai dekorasi tunggal.',
    details: { ukuran: 'Tinggi 25 cm', bahan: 'Tanah liat bakar', waktu: 'Ready stock' },
    artisan: 'Gerabah Mbah Rejo, Kasongan Bantul',
  }),
  p({
    id: 23, slug: 'set-cangkir-keramik-glasir', name: 'Set Cangkir Keramik Glasir', category: 'gerabah', art: 'cups',
    price: 195000, rating: 4.8, reviews: 51, sold: 95,
    colors: [C.sage, C.putih, C.biru],
    short: 'Dua cangkir keramik dengan glasir food-grade, nyaman digenggam untuk kopi pagi.',
    description: 'Glasir meleleh alami sehingga gradasi warna setiap cangkir berbeda. Aman untuk microwave dan mesin cuci piring.',
    details: { ukuran: '250 ml per cangkir', bahan: 'Stoneware, glasir food-grade', waktu: '3 hari kerja' },
    artisan: 'Tanah Rupa Ceramics, Bandung',
  }),
  p({
    id: 24, slug: 'pot-tanah-liat-mini', name: 'Pot Tanah Liat Mini (Set 3)', category: 'gerabah', art: 'pot',
    price: 70000, rating: 4.6, reviews: 64, sold: 230,
    colors: [C.bata, C.krem],
    short: 'Tiga pot mungil untuk sukulen dan kaktus, dengan lubang drainase di bagian bawah.',
    description: 'Tanah liat berpori membantu sirkulasi udara akar tanaman. Bisa dilukis sendiri sebagai kegiatan DIY.',
    details: { ukuran: 'Ø 7, 9, 11 cm', bahan: 'Tanah liat bakar', waktu: 'Ready stock' },
    artisan: 'Gerabah Mbah Rejo, Kasongan Bantul',
  }),
]


export const getProduct = (slug) => products.find((x) => x.slug === slug)
export const getCategory = (slug) => categories.find((c) => c.slug === slug)
export const featuredProducts = products.filter((x) => x.featured)
