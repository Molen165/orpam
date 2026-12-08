// =====================================================
// DATA ORGANISASI (dummy, boleh diubah)
// struktur = [jabatan, nama, program studi]
// program  = [nama kegiatan, penjelasan]
// =====================================================
var organisasi = [
  {
    id: 1, kode: "BEM", nama: "Badan Eksekutif Mahasiswa", kategori: "Lembaga", buka: true,
    deskripsi: "BEM adalah lembaga kemahasiswaan tingkat universitas yang menjadi penghubung antara mahasiswa dan pimpinan kampus. Di sini mahasiswa belajar menyuarakan aspirasi, menyusun program kerja, dan memimpin kegiatan yang berdampak bagi lingkungan kampus maupun masyarakat sekitar.",
    visi: "Menjadi penyambung suara mahasiswa kepada kampus.",
    misi: ["Menampung dan menyalurkan aspirasi mahasiswa", "Mengadakan kegiatan sosial dan pelatihan kepemimpinan"],
    program: [
      ["Audiensi mahasiswa", "Pertemuan resmi dengan pimpinan kampus untuk membahas keluhan dan usulan mahasiswa."],
      ["Bakti sosial", "Kegiatan berbagi bantuan untuk masyarakat di sekitar kampus."],
      ["Pelatihan kepemimpinan", "Pelatihan dasar organisasi dan public speaking untuk mahasiswa baru."]
    ],
    struktur: [
      ["Ketua", "Rizky Pratama", "Manajemen"],
      ["Wakil Ketua", "Aulia Rahma", "Akuntansi"],
      ["Sekretaris", "Dewi Anggraini", "Hukum"],
      ["Bendahara", "Fajar Nugraha", "Teknik Industri"]
    ],
    jadwal: "Rapat pengurus setiap Senin, pukul 16.00",
    syarat: ["Mahasiswa aktif", "Mengisi formulir pendaftaran", "Wawancara singkat"],
    kontak: "@bem_dummy"
  },
  {
    id: 2, kode: "HMIF", nama: "Himpunan Mahasiswa Informatika", kategori: "Lembaga", buka: false,
    deskripsi: "HMIF adalah himpunan mahasiswa program studi Informatika. Organisasi ini mewadahi pengembangan keilmuan, mempererat hubungan antar angkatan, dan menjadi jembatan antara mahasiswa dengan program studi serta dunia industri teknologi.",
    visi: "Mengembangkan keilmuan dan jaringan mahasiswa Informatika.",
    misi: ["Mengadakan kegiatan keilmuan secara rutin", "Mempererat hubungan antar angkatan"],
    program: [
      ["Seminar teknologi", "Seminar dengan pembicara dari industri tentang perkembangan teknologi."],
      ["Studi banding", "Kunjungan ke perusahaan atau kampus lain untuk menambah wawasan."],
      ["Malam keakraban", "Acara kebersamaan untuk menyambut mahasiswa baru."]
    ],
    struktur: [
      ["Ketua", "Bagas Nugroho", "Informatika"],
      ["Wakil Ketua", "Sinta Maharani", "Informatika"],
      ["Sekretaris", "Yoga Prasetyo", "Informatika"],
      ["Bendahara", "Lina Marlina", "Informatika"]
    ],
    jadwal: "Rapat setiap Sabtu, pukul 10.00",
    syarat: ["Mahasiswa program studi Informatika", "Mengisi formulir pendaftaran"],
    kontak: "@hmif_dummy"
  },
  {
    id: 3, kode: "PADUS", nama: "UKM Paduan Suara", kategori: "Seni", buka: true,
    deskripsi: "UKM Paduan Suara adalah tempat belajar olah vokal, harmonisasi, dan kerja sama tim lewat bernyanyi. Anggota rutin berlatih dan tampil di berbagai acara kampus seperti wisuda, dies natalis, dan penyambutan mahasiswa baru. Pemula yang belum pernah bernyanyi juga diterima.",
    visi: "Mengharmoniskan suara mahasiswa.",
    misi: ["Melatih kemampuan vokal anggota", "Tampil di acara kampus dan luar kampus"],
    program: [
      ["Latihan rutin", "Latihan vokal, pernapasan, dan pembagian suara setiap minggu."],
      ["Tampil di acara kampus", "Mengisi acara wisuda, dies natalis, dan seminar."],
      ["Konser akhir tahun", "Pertunjukan penutup tahun yang dibuka untuk umum."]
    ],
    struktur: [
      ["Ketua", "Salsa Amelia", "Sastra Inggris"],
      ["Wakil Ketua", "Rendi Kurniawan", "Manajemen"],
      ["Sekretaris", "Putri Handayani", "Akuntansi"],
      ["Konduktor", "Dimas Aditya", "Informatika"]
    ],
    jadwal: "Latihan setiap Rabu, pukul 15.30",
    syarat: ["Mahasiswa aktif", "Lolos tes suara sederhana"],
    kontak: "@padus_dummy"
  },
  {
    id: 4, kode: "TEATER", nama: "UKM Teater", kategori: "Seni", buka: true,
    deskripsi: "UKM Teater adalah wadah bagi mahasiswa yang ingin belajar akting, olah tubuh, penulisan naskah, dan tata panggung. Setiap semester anggota menyiapkan satu pementasan penuh, mulai dari latihan, pembuatan properti, sampai tampil di depan penonton.",
    visi: "Berani tampil dan berani bercerita.",
    misi: ["Melatih kemampuan akting dan olah tubuh", "Mementaskan karya sendiri setiap semester"],
    program: [
      ["Latihan akting", "Latihan dasar akting, ekspresi, dan olah vokal."],
      ["Workshop naskah", "Belajar menulis naskah pendek untuk dipentaskan."],
      ["Pementasan akhir semester", "Pertunjukan hasil latihan satu semester."]
    ],
    struktur: [
      ["Ketua", "Citra Lestari", "Sastra Inggris"],
      ["Sutradara", "Bayu Setiawan", "Hukum"],
      ["Sekretaris", "Nurul Fadilah", "Manajemen"],
      ["Penata Panggung", "Hendra Wijaya", "Teknik Sipil"]
    ],
    jadwal: "Latihan setiap Senin dan Kamis, pukul 16.00",
    syarat: ["Mahasiswa aktif", "Mengikuti audisi sederhana"],
    kontak: "@teater_dummy"
  },
  {
    id: 5, kode: "FUTSAL", nama: "UKM Futsal", kategori: "Olahraga", buka: false,
    deskripsi: "UKM Futsal membina mahasiswa yang menyukai olahraga futsal, baik yang ingin bermain santai maupun yang ingin ikut kompetisi. Anggota berlatih mingguan, mengikuti turnamen antar kampus, dan belajar sportivitas serta disiplin sebagai tim.",
    visi: "Sportif di lapangan, solid di luar lapangan.",
    misi: ["Membina bakat olahraga mahasiswa", "Mengikuti turnamen antar kampus"],
    program: [
      ["Latihan rutin", "Latihan fisik, teknik dasar, dan strategi permainan."],
      ["Turnamen antar fakultas", "Kompetisi internal untuk menjaring pemain terbaik."],
      ["Sparing", "Pertandingan persahabatan dengan kampus lain."]
    ],
    struktur: [
      ["Ketua", "Dimas Saputra", "Teknik Industri"],
      ["Wakil Ketua", "Arif Rahman", "Manajemen"],
      ["Pelatih", "Eko Prabowo", "Pendidikan Olahraga"],
      ["Bendahara", "Mega Safitri", "Akuntansi"]
    ],
    jadwal: "Latihan setiap Jumat, pukul 16.00",
    syarat: ["Mahasiswa aktif", "Sehat jasmani"],
    kontak: "@futsal_dummy"
  },
  {
    id: 6, kode: "MAPALA", nama: "Mahasiswa Pecinta Alam", kategori: "Olahraga", buka: true,
    deskripsi: "Mapala adalah organisasi bagi mahasiswa yang suka kegiatan alam terbuka seperti mendaki gunung, susur gua, dan navigasi darat. Selain petualangan, anggota dibekali pelatihan keselamatan, pertolongan pertama, dan kegiatan peduli lingkungan.",
    visi: "Mencintai alam lewat tindakan nyata.",
    misi: ["Melatih keterampilan alam bebas dan keselamatan", "Menjaga kelestarian lingkungan"],
    program: [
      ["Pendakian bersama", "Pendakian terjadwal dengan pendampingan anggota senior."],
      ["Bersih gunung", "Kegiatan mengumpulkan sampah di jalur pendakian."],
      ["Pelatihan navigasi", "Belajar membaca peta, kompas, dan bertahan di alam."]
    ],
    struktur: [
      ["Ketua", "Galih Permana", "Teknik Sipil"],
      ["Wakil Ketua", "Rani Oktaviani", "Biologi"],
      ["Sekretaris", "Taufik Hidayat", "Hukum"],
      ["Divisi Perlengkapan", "Wahyu Ramadhan", "Teknik Mesin"]
    ],
    jadwal: "Latihan setiap Sabtu, pukul 07.00",
    syarat: ["Mahasiswa aktif", "Sehat jasmani", "Izin orang tua"],
    kontak: "@mapala_dummy"
  },
  {
    id: 7, kode: "KODE", nama: "Komunitas Pemrograman", kategori: "Akademik", buka: true,
    deskripsi: "Komunitas Pemrograman adalah tempat belajar ngoding bareng-bareng, dari web, mobile, sampai data. Suasananya santai: anggota saling bertukar ilmu, mengerjakan project kecil, dan menyiapkan diri untuk lomba atau magang. Pemula sangat diterima.",
    visi: "Belajar ngoding tanpa takut salah.",
    misi: ["Membuat suasana belajar yang santai dan saling membantu", "Menghasilkan project bersama"],
    program: [
      ["Workshop bulanan", "Belajar satu topik, misalnya HTML, CSS, JavaScript, atau Python."],
      ["Hackathon internal", "Lomba membuat aplikasi dalam waktu singkat."],
      ["Kelas tanya jawab kode", "Sesi membahas error dan kendala pemrograman anggota."]
    ],
    struktur: [
      ["Ketua", "Nadia Putri", "Informatika"],
      ["Wakil Ketua", "Reza Fahlevi", "Sistem Informasi"],
      ["Sekretaris", "Intan Permata", "Informatika"],
      ["Divisi Pembelajaran", "Kevin Alamsyah", "Sistem Informasi"]
    ],
    jadwal: "Belajar bareng setiap Kamis, pukul 15.00",
    syarat: ["Mahasiswa aktif", "Mau belajar dan berbagi ilmu"],
    kontak: "@kode_dummy"
  },
  {
    id: 8, kode: "ROHIS", nama: "Rohis Kampus", kategori: "Kerohanian", buka: false,
    deskripsi: "Rohis Kampus adalah organisasi kerohanian yang mengadakan kajian rutin dan kegiatan sosial keagamaan. Anggota belajar bersama, mempererat persaudaraan, dan mengisi kegiatan keagamaan di lingkungan kampus.",
    visi: "Mempererat kebersamaan lewat kajian.",
    misi: ["Mengadakan kajian rutin", "Menggerakkan kegiatan sosial"],
    program: [
      ["Kajian pekanan", "Kajian rutin dengan tema yang dekat dengan kehidupan mahasiswa."],
      ["Santunan", "Penggalangan dan penyaluran bantuan untuk yang membutuhkan."],
      ["Kajian akhir tahun", "Kajian besar penutup tahun dengan pemateri tamu."]
    ],
    struktur: [
      ["Ketua", "Fauzan Hakim", "Hukum"],
      ["Wakil Ketua", "Siti Aisyah", "Akuntansi"],
      ["Sekretaris", "Naufal Ghani", "Manajemen"],
      ["Bendahara", "Laila Zahra", "Sastra Inggris"]
    ],
    jadwal: "Kajian setiap Selasa, pukul 15.30",
    syarat: ["Mahasiswa aktif", "Mengisi formulir pendaftaran"],
    kontak: "@rohis_dummy"
  }
];

// =====================================================
// FUNGSI BANTU (dipakai di banyak halaman)
// =====================================================

// Navbar dan footer ditulis sekali di sini, diisi ke semua halaman
function buatNavbar() {
  var html = '<a class="logo" href="index.html">';
  html += '<img src="logo.png" alt="Logo Unpam">';
  html += '<span>ORPAM</span></a><nav>';
  html += '<a href="index.html">Beranda</a>';
  html += '<a href="organisasi.html">Organisasi</a>';
  html += '<a href="kegiatan.html">Kegiatan</a>';
  html += '<a href="bergabung.html">Bergabung</a>';
  html += '</nav>';
  document.getElementById("navbar").innerHTML = html;
}

function buatFooter() {
  var html = '<p><strong>ORPAM</strong> - Kumpulan Organisasi Unpam</p>';
  html += '<p>Project Akhir. Seluruh data pada website ini adalah data dummy.</p>';
  document.getElementById("footer").innerHTML = html;
}

buatNavbar();
buatFooter();

// Mencari organisasi berdasarkan id
function cariOrganisasi(id) {
  for (var i = 0; i < organisasi.length; i++) {
    if (organisasi[i].id == id) {
      return organisasi[i];
    }
  }
  return null;
}

// Membuat <ul> dari array
function buatDaftar(isi) {
  var html = "<ul>";
  for (var i = 0; i < isi.length; i++) {
    html += "<li>" + isi[i] + "</li>";
  }
  html += "</ul>";
  return html;
}

// Membuat tabel. kepala = ["Kolom 1", ...], baris = [[...], [...]]
function buatTabel(kepala, baris) {
  var html = '<div class="tabel-bungkus"><table><thead><tr>';
  for (var i = 0; i < kepala.length; i++) {
    html += "<th>" + kepala[i] + "</th>";
  }
  html += "</tr></thead><tbody>";
  for (var j = 0; j < baris.length; j++) {
    html += "<tr>";
    for (var k = 0; k < baris[j].length; k++) {
      html += "<td>" + baris[j][k] + "</td>";
    }
    html += "</tr>";
  }
  html += "</tbody></table></div>";
  return html;
}

// Membuat satu brosur organisasi
function buatKartu(o) {
  var html = '<div class="flyer">';
  html += '<span class="kat">' + o.kategori + '</span>';
  html += '<h3>' + o.kode + '</h3>';
  html += '<p class="nama">' + o.nama + '</p>';
  html += '<p>' + o.deskripsi.substring(0, 90) + '...</p>';
  if (o.buka == true) {
    html += '<span class="buka">Pendaftaran dibuka</span>';
  }
  html += '<br><a class="tombol" href="detail.html?id=' + o.id + '">Lihat detail</a>';
  html += '</div>';
  return html;
}

// =====================================================
// HALAMAN BERANDA
// =====================================================
var tempatUnggulan = document.getElementById("unggulan");

if (tempatUnggulan != null) {
  var hasilUnggulan = "";
  var jumlahUnggulan = 0;
  var jumlahBuka = 0;
  var jumlahProgram = 0;
  var daftarKategori = [];

  for (var i = 0; i < organisasi.length; i++) {
    jumlahProgram += organisasi[i].program.length;

    if (organisasi[i].buka == true) {
      jumlahBuka++;
      // tampilkan maksimal 3 organisasi yang pendaftarannya dibuka
      if (jumlahUnggulan < 3) {
        hasilUnggulan += buatKartu(organisasi[i]);
        jumlahUnggulan++;
      }
    }
    // hitung kategori yang berbeda
    if (daftarKategori.indexOf(organisasi[i].kategori) == -1) {
      daftarKategori.push(organisasi[i].kategori);
    }
  }
  tempatUnggulan.innerHTML = hasilUnggulan;

  // statistik
  document.getElementById("statTotal").innerHTML = organisasi.length;
  document.getElementById("statBuka").innerHTML = jumlahBuka;
  document.getElementById("statKategori").innerHTML = daftarKategori.length;
  document.getElementById("statProgram").innerHTML = jumlahProgram;
}

// =====================================================
// HALAMAN ORGANISASI: cari + filter kategori
// =====================================================
var kategoriAktif = "Semua";

function pilihKategori(nama, tombol) {
  kategoriAktif = nama;

  var semuaChip = document.getElementsByClassName("chip");
  for (var i = 0; i < semuaChip.length; i++) {
    semuaChip[i].classList.remove("aktif");
  }
  tombol.classList.add("aktif");

  filterData();
}

function filterData() {
  var kataKunci = document.getElementById("cari").value.toLowerCase();
  var hasil = "";
  var jumlah = 0;

  for (var i = 0; i < organisasi.length; i++) {
    var o = organisasi[i];
    var cocokKategori = (kategoriAktif == "Semua" || o.kategori == kategoriAktif);
    var cocokKata = (o.nama.toLowerCase().indexOf(kataKunci) != -1);

    if (cocokKategori && cocokKata) {
      hasil += buatKartu(o);
      jumlah++;
    }
  }

  if (hasil == "") {
    hasil = '<p class="kosong">Tidak ada organisasi yang cocok. Coba kata kunci lain.</p>';
  }
  document.getElementById("daftar").innerHTML = hasil;
  document.getElementById("jumlah").innerHTML = "Menampilkan " + jumlah + " dari " + organisasi.length + " organisasi";
}

if (document.getElementById("daftar") != null) {
  filterData();
}

// =====================================================
// HALAMAN DETAIL
// =====================================================
var tempatDetail = document.getElementById("isiDetail");

if (tempatDetail != null) {
  // Alamat contoh: detail.html?id=3 -> search = "?id=3" -> dipecah di "="
  var idDipilih = window.location.search.split("=")[1];
  var o = cariOrganisasi(idDipilih);

  if (o == null) {
    tempatDetail.innerHTML = '<p class="kosong">Organisasi tidak ditemukan.</p>';
  } else {
    document.title = o.nama + " - ORPAM";

    var status = "Pendaftaran ditutup";
    if (o.buka == true) {
      status = "Pendaftaran dibuka";
    }

    var html = '<div class="detail-judul">';
    html += '<span class="kat">' + o.kategori + '</span> ';
    html += '<span class="buka">' + status + '</span>';
    html += '<h1>' + o.nama + '</h1></div>';

    html += '<div class="detail-isi">';

    // --- Kertas putih ---
    html += '<div class="teks">';
    html += '<h3>Tentang</h3><p>' + o.deskripsi + '</p>';
    html += '<h3>Visi</h3><p>' + o.visi + '</p>';
    html += '<h3>Misi</h3>' + buatDaftar(o.misi);

    // kegiatan: "Nama. Penjelasan"
    var daftarProgram = [];
    for (var i = 0; i < o.program.length; i++) {
      daftarProgram.push("<strong>" + o.program[i][0] + ".</strong> " + o.program[i][1]);
    }
    html += '<h3>Kegiatan yang dilakukan</h3>' + buatDaftar(daftarProgram);

    // tabel struktur pengurus harian
    html += '<h3>Struktur Pengurus Harian</h3>';
    html += buatTabel(["Jabatan", "Nama", "Program Studi"], o.struktur);
    html += '</div>';

    // --- Kertas kuning ---
    html += '<div class="info">';
    html += '<h3>Jadwal</h3><p>' + o.jadwal + '</p>';
    html += '<h3>Syarat bergabung</h3>' + buatDaftar(o.syarat);
    html += '<h3>Kontak</h3><p>' + o.kontak + '</p>';
    if (o.buka == true) {
      html += '<a class="tombol" href="bergabung.html?id=' + o.id + '">Daftar sekarang</a>';
    }
    html += '</div>';

    html += '</div>';
    tempatDetail.innerHTML = html;

    // organisasi lain di kategori yang sama (maksimal 3)
    var lain = "";
    var jumlahLain = 0;
    for (var m = 0; m < organisasi.length; m++) {
      if (organisasi[m].kategori == o.kategori && organisasi[m].id != o.id && jumlahLain < 3) {
        lain += buatKartu(organisasi[m]);
        jumlahLain++;
      }
    }
    if (lain == "") {
      lain = '<p class="kosong">Belum ada organisasi lain di kategori ini.</p>';
    }
    document.getElementById("lainnya").innerHTML = lain;
  }
}

// =====================================================
// HALAMAN KEGIATAN: daftar kegiatan semua organisasi
// =====================================================
var pilihOrg = document.getElementById("pilihOrg");

function tampilProgram() {
  var idPilihan = pilihOrg.value;
  var baris = [];

  for (var i = 0; i < organisasi.length; i++) {
    var o = organisasi[i];
    if (idPilihan == 0 || o.id == idPilihan) {
      var link = '<a href="detail.html?id=' + o.id + '">' + o.nama + '</a>';
      for (var j = 0; j < o.program.length; j++) {
        baris.push([o.program[j][0], o.program[j][1], link]);
      }
    }
  }

  document.getElementById("tabelProgram").innerHTML =
    buatTabel(["Kegiatan", "Penjelasan", "Organisasi"], baris);
}

if (pilihOrg != null) {
  var opsi = '<option value="0">Semua organisasi</option>';
  for (var i = 0; i < organisasi.length; i++) {
    opsi += '<option value="' + organisasi[i].id + '">' + organisasi[i].nama + '</option>';
  }
  pilihOrg.innerHTML = opsi;
  tampilProgram();
}

// =====================================================
// HALAMAN BERGABUNG: FAQ + formulir
// =====================================================
function bukaFaq(tombol) {
  // jawaban ada tepat setelah tombol
  tombol.nextElementSibling.classList.toggle("tampil");
}

var pilihanOrg = document.getElementById("pilihanOrg");

if (pilihanOrg != null) {
  // hanya organisasi yang pendaftarannya dibuka
  var opsiDaftar = '<option value="">-- Pilih organisasi --</option>';
  for (var i = 0; i < organisasi.length; i++) {
    if (organisasi[i].buka == true) {
      opsiDaftar += '<option value="' + organisasi[i].id + '">' + organisasi[i].nama + '</option>';
    }
  }
  pilihanOrg.innerHTML = opsiDaftar;

  // kalau datang dari tombol "Daftar sekarang" (bergabung.html?id=3), langsung terpilih
  var alamat = window.location.search;
  if (alamat != "") {
    pilihanOrg.value = alamat.split("=")[1];
  }
}

function kirimForm() {
  var nama = document.getElementById("nama").value;
  var nim = document.getElementById("nim").value;
  var email = document.getElementById("email").value;
  var pilihan = document.getElementById("pilihanOrg").value;
  var alasan = document.getElementById("alasan").value;
  var pesan = document.getElementById("pesan");

  pesan.className = "pesan galat";

  if (nama == "") {
    pesan.innerHTML = "Nama tidak boleh kosong.";
    return false;
  }
  if (nim == "" || isNaN(nim) || nim.length < 8) {
    pesan.innerHTML = "NIM harus berupa angka, minimal 8 digit.";
    return false;
  }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    pesan.innerHTML = "Format email tidak valid.";
    return false;
  }
  if (pilihan == "") {
    pesan.innerHTML = "Pilih organisasi yang dituju.";
    return false;
  }
  if (alasan.length < 20) {
    pesan.innerHTML = "Alasan bergabung minimal 20 karakter.";
    return false;
  }

  // semua benar
  pesan.className = "pesan sukses";
  pesan.innerHTML = "Terima kasih, " + nama + "! Pendaftaran ke " + cariOrganisasi(pilihan).nama + " sudah tercatat.";
  document.getElementById("formDaftar").reset();
  return false; // false = halaman tidak dimuat ulang
}