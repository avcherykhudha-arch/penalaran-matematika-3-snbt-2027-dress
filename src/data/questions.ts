import type { QuestionItem, StimulusGroup } from '../types/cbt';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    code: 'TEKS 1',
    title: 'Penukaran Valuta Multi-Tahap & Biaya Provisi',
    topic: 'Fungsi Komposisi & Aritmetika Finansial',
    questionIds: [1, 2, 3, 4],
    stimulusType: 'Teks Narasi',
    paragraphs: [
      'Seorang pengusaha asal Eropa melakukan kunjungan konferensi ke Singapura, lalu melanjutkan perjalanan wisata ke Indonesia dengan membawa dana tunai sebesar 1.000 EUR.',
      'Pada tahap pertama (penukaran EUR ke SGD di Bandara Changi), setiap kali transaksi penukaran x EUR terlebih dahulu dipotong biaya provisi sebesar 4% dari x dan biaya administrasi tetap sebesar 6 EUR. Sisa EUR setelah kedua potongan tersebut barulah dikonversi ke SGD dengan kurs 1 EUR = 1,5 SGD.',
      'Pada tahap kedua (penukaran SGD ke IDR di Jakarta), setiap kali transaksi penukaran y SGD terlebih dahulu dipotong biaya tetap sebesar 8 SGD. Sisa SGD dikonversi dengan kurs 1 SGD = Rp12.500,00, kemudian hasil rupiah yang diperoleh dikenai pajak transaksi sebesar 2% sehingga jumlah rupiah bersih yang diterima adalah 98% dari hasil konversi.',
    ],
    stimulusSpeechDescription:
      'Teks satu berupa narasi masalah finansial penukaran mata uang dua tahap. Dana awal 1.000 Euro. Tahap pertama dari Euro ke Dolar Singapura dikenai biaya provisi 4 persen dan biaya tetap 6 Euro sebelum dikonversi dengan kurs 1 Euro sama dengan 1,5 Dolar Singapura. Tahap kedua dari Dolar Singapura ke Rupiah dikenai biaya tetap 8 Dolar Singapura sebelum dikonversi dengan kurs 1 Dolar Singapura sama dengan 12.500 Rupiah, lalu dipotong pajak transaksi 2 persen.',
    headerMotivation: 'Jangan takut soal sulit, takutlah kalau belum membaca syarat potongannya.',
    footerMotivation: 'Rumus boleh lupa, urutan potongan biaya jangan sampai tertukar!',
  },
  {
    id: 'teks-2',
    code: 'TEKS 2',
    title: 'Proyeksi Bayangan Lampu Sorot & Transformasi Posisi',
    topic: 'Kesebangunan, Geometri Optik & Pythagoras',
    questionIds: [5, 6, 7, 8],
    stimulusType: 'Teks Narasi + Diagram Geometri',
    diagramId: 'optics-shadow',
    diagramCaption:
      'Gambar 1. Skema lampu sorot L pada tiang vertikal g, panel buram vertikal AB sepanjang 3 m, dan bayangan A\'B\' di permukaan lantai datar.',
    paragraphs: [
      'Sebuah panggung pameran menggunakan lampu sorot L yang terpasang pada tiang vertikal g (tegak lurus terhadap lantai datar di titik pangkal O). Sebuah panel buram vertikal AB sepanjang 3 meter digantung sejajar dengan tiang g pada jarak mendatar t = 2 meter dari tiang g.',
      'Cahaya dari lampu L membentuk bayangan ruas AB pada lantai datar di ruas A\'B\'. Pada posisi awal, jarak pangkal tiang O ke titik bayangan B\' adalah x = 4 meter, sedangkan jarak pangkal tiang O ke titik bayangan A\' adalah 8 meter. Tinggi lampu L terhadap lantai belum diketahui.',
    ],
    stimulusSpeechDescription:
      'Teks dua memuat narasi dan diagram geometri proyeksi bayangan. Tiang vertikal g berdiri tegak lurus lantai datar di titik O dengan lampu sorot L di puncaknya. Panel vertikal AB sepanjang 3 meter sejajar tiang g berada sejauh t sama dengan 2 meter dari tiang g. Sinar dari L melalui ujung bawah B jatuh di lantai pada titik B aksen berjarak x sama dengan 4 meter dari O, sedangkan sinar melalui ujung atas A jatuh di titik A aksen berjarak 8 meter dari O.',
    headerMotivation: 'Kalau sudut pandangmu sudah benar, bayangan jawaban juga pasti jelas.',
    footerMotivation: 'Jangan cuma yakin dengan intuisi, buktikan lewat kesebangunan segitiga!',
  },
  {
    id: 'teks-3',
    code: 'TEKS 3',
    title: 'Peta Grid Kota, Jalan Tol Melingkar & Optimasi Rute',
    topic: 'Geometri Koordinat, Peta Grid & Optimasi',
    questionIds: [9, 10, 11, 12],
    stimulusType: 'Teks Narasi + Peta Grid Koordinat',
    diagramId: 'city-grid-map',
    diagramCaption:
      'Gambar 2. Peta jaringan jalan pada grid persegi 7×7 (skala seragam). Lengkungan P–Q dan P–S adalah jalan tol berbentuk setengah lingkaran dengan diameter masing-masing ruas P–Q dan P–S.',
    paragraphs: [
      'Gambar di bawah merupakan peta suatu wilayah pada grid persegi berukuran 7 × 7 petak (koordinat 0 hingga 7 pada sumbu mendatar dan tegak) yang memuat enam kota: P(4,6), Q(2,2), R(3,0), S(5,3), T(7,5), dan U(7,0). Jarak lurus mendatar antara kota R dan kota U adalah 80 km.',
      'Jalur penghubung langsung kota P–Q dan kota P–S hanya berupa jalan tol berbentuk setengah lingkaran (tidak terdapat ruas jalan lurus P–Q maupun P–S). Sementara itu, jaringan jalan arteri lurus hanya menghubungkan pasangan kota Q–R, R–U, R–S, S–T, S–U, dan T–U sesuai garis pada peta.',
    ],
    stimulusSpeechDescription:
      'Teks tiga menampilkan peta jaringan jalan pada grid persegi 7 kali 7. Terdapat enam kota: P di (4,6), Q di (2,2), R di (3,0), S di (5,3), T di (7,5), dan U di (7,0). Jarak kota R ke U adalah 80 kilometer sehingga setiap 1 petak mewakili 20 kilometer. Jalan tol setengah lingkaran hanya menghubungkan P ke Q dan P ke S. Jalan arteri lurus menghubungkan Q ke R, R ke U, R ke S, S ke T, S ke U, dan T ke U.',
    headerMotivation: 'Jalan pintas tidak selalu lurus, apalagi kalau jalannya cuma tol setengah lingkaran.',
    footerMotivation: 'PTN impian tidak menerima alasan, tetapi menerima rute perhitungan paling presisi!',
  },
  {
    id: 'teks-4',
    code: 'TEKS 4',
    title: 'Sinkronisasi Putaran Roda Lokomotif Riset',
    topic: 'Rasio, KPK & Mekanisme Rotasi',
    questionIds: [13, 14, 15, 16],
    stimulusType: 'Teks Narasi + Diagram Lokomotif (+ Sub-diagram Roda pada Soal 16)',
    diagramId: 'locomotive-wheels',
    diagramCaption:
      'Gambar 3. Skema empat pasang roda lokomotif riset (R₁ = R₂, R₃, R₄) yang bergerak ke arah kanan tanpa selip dengan tanda awal titik A, B, dan C pada titik kontak terbawah.',
    paragraphs: [
      'Suatu lokomotif riset memiliki 4 pasang roda yang selalu menggelinding tanpa selip di atas rel datar ke arah kanan. Pasangan roda I dan roda II memiliki jari-jari yang sama, yaitu R₁ = R₂. Pasangan roda III memiliki jari-jari R₃, dan pasangan roda IV memiliki jari-jari R₄.',
      'Pada kondisi mula-mula, titik penanda A pada roda I, titik B pada roda III, dan titik C pada roda IV sama-sama berada tepat di titik kontak terbawah yang menyentuh rel.',
    ],
    stimulusSpeechDescription:
      'Teks empat memuat narasi dan diagram sebuah lokomotif dengan empat pasang roda yang bergerak ke kanan tanpa selip. Roda satu dan dua berjari-jari sama yaitu R1 sama dengan R2 dengan tanda titik A di bawah roda satu. Roda tiga berjari-jari R3 dengan tanda titik B di bawahnya. Roda empat berjari-jari R4 dengan tanda titik C di bawahnya. Khusus soal 16 dilengkapi sub-diagram roda tiga yang terbagi menjadi 12 sektor sama besar dengan titik penanda 1, 2, 3, 4, dan 5.',
    headerMotivation: 'Roda yang kecil memang berputar lebih cepat, sama seperti deadline UTBK.',
    footerMotivation: 'Jangan menebak seperti melempar koin; hitung KPK-nya sampai semua titik bertemu!',
  },
  {
    id: 'teks-5',
    code: 'TEKS 5',
    title: 'Optimasi Pemasangan Ubin & Kemasan Gudang Logistik',
    topic: 'Geometri Bidang, Optimasi & Teori Bilangan (FPB)',
    questionIds: [17, 18, 19, 20],
    stimulusType: 'Teks Narasi (+ Tabel Klasifikasi Interaktif pada Soal 20)',
    paragraphs: [
      'Lantai sebuah gudang logistik modern berbentuk persegi panjang dengan ukuran 8,4 m × 7,2 m (840 cm × 720 cm) akan dilapisi seluruhnya dengan ubin porselen persegi berukuran 50 cm × 50 cm. Pemotongan ubin diperbolehkan dengan aturan bahwa potongan sisa selebar 10 cm tidak disambung kembali untuk mengisi bidang yang lebih lebar.',
      'Ubin hanya dijual dalam kemasan dus tertutup berisi 6 ubin per dus (tidak dapat dibeli satuan) dengan harga Rp240.000,00 per dus. Waktu rata-rata untuk memasang ubin utuh adalah 10 menit per 4 m² luas lantai, sedangkan pemasangan setiap 1 bidang potongan ubin tepi ataupun sudut memerlukan tambahan waktu rata-rata 2 menit per potongan.',
    ],
    stimulusSpeechDescription:
      'Teks lima berupa narasi masalah pemasangan ubin gudang logistik berukuran 8,4 meter kali 7,2 meter dengan ubin persegi 50 sentimeter kali 50 sentimeter. Sisa potongan selebar 10 sentimeter tidak disambung kembali. Ubin dijual per dus isi 6 ubin seharga 240.000 rupiah per dus. Waktu pemasangan ubin utuh rata-rata 10 menit per 4 meter persegi, sedangkan setiap potongan ubin tepi atau sudut membutuhkan 2 menit per potongan. Soal 20 dilengkapi tabel klasifikasi Mungkin atau Tidak Mungkin untuk tiga ukuran ubin pengganti.',
    headerMotivation: 'Kalau ubin saja tidak boleh disambung sembarangan, apalagi logika yang setengah-setengah.',
    footerMotivation: 'Tuntas sampai soal nomor 20! Ingat, satu ketelitian kecil bisa menyelamatkan ratusan poin.',
  },
];

export const QUESTIONS: QuestionItem[] = [
  // ==================== TEKS 1 (SOAL 1-4) ====================
  {
    id: 1,
    groupId: 'teks-1',
    topic: 'Fungsi Komposisi & Aritmetika Finansial',
    difficultyLabel: 'Sedang-HOTS',
    type: 'single-choice',
    prompt:
      'Jika x EUR (dengan x > 6,25) ditukarkan ke SGD dalam satu kali transaksi oleh pengusaha tersebut, jumlah uang SGD yang diterima dinyatakan oleh ekspresi ....',
    options: [
      { key: 'A', label: '1,44x − 6' },
      { key: 'B', label: '1,44x − 9' },
      { key: 'C', label: '1,44x − 5,76' },
      { key: 'D', label: '1,50x − 9' },
      { key: 'E', label: '1,50x − 6' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.25, b: -0.35, c: 0.2 },
    discussion: {
      correctExplanation:
        'Jumlah bersih EUR yang dikonversi adalah (x − 0,04x − 6) = (0,96x − 6). Setelah dikali kurs 1,5 SGD/EUR, diperoleh 1,44x − 9.',
      keyInfo: [
        'Provisi = 4% dari x (sehingga tersisa 96% dari x).',
        'Biaya administrasi tetap = 6 EUR (dipotong sebelum konversi).',
        'Kurs konversi: 1 EUR = 1,5 SGD.',
      ],
      concept: 'Pemodelan fungsi linear dengan potongan proporsional dan potongan tetap sebelum konversi.',
      formalSteps: [
        'Misalkan jumlah EUR yang diserahkan adalah x.',
        'Potongan provisi 4% dari x adalah 0,04x, dan potongan admin tetap adalah 6 EUR.',
        'Sisa EUR yang siap dikonversi: x_bersih = x − 0,04x − 6 = 0,96x − 6.',
        'Konversi ke SGD dengan kurs 1,5: f(x) = 1,5(0,96x − 6) = 1,44x − 9.',
        'Syarat domain x > 6,25 menjamin 0,96x − 6 > 0 (hasil penukaran bernilai positif).',
      ],
      whyCorrect:
        'Baik provisi 4% maupun biaya tetap 6 EUR dipotong dalam satuan EUR sebelum dikalikan kurs 1,5. Karena itu 6 EUR ikut terkalikan 1,5 menjadi 9 SGD.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena lupa mengalikan biaya tetap 6 EUR dengan kurs 1,5.' },
        { option: 'C', reason: 'Salah karena menghitung 0,96 × 6 = 5,76 (lupa mengalikan biaya tetap dengan kurs 1,5 dan justru mengalikannya dengan 0,96).' },
        { option: 'D', reason: 'Salah karena mengabaikan biaya provisi 4% pada EUR.' },
        { option: 'E', reason: 'Salah karena mengabaikan provisi 4% sekaligus tidak mengonversi biaya 6 EUR ke SGD.' },
      ],
      quickTrick:
        'Cukup kalikan koefisien bersihnya: 0,96 × 1,5 = 1,44, lalu konstanta tetapnya: 6 × 1,5 = 9. Langsung ketemu 1,44x − 9!',
      gacorTips:
        'Selalu cek dua hal pada soal valas: (1) apakah biaya tetap ikut terkena kurs? (2) apakah persentase dihitung dari nilai awal x atau sisa setelah dikurangi biaya tetap?',
    },
  },
  {
    id: 2,
    groupId: 'teks-1',
    topic: 'Fungsi Komposisi & Aritmetika Finansial',
    difficultyLabel: 'Sedang-HOTS',
    type: 'single-choice',
    prompt:
      'Apabila y SGD (dengan y > 8) ditukarkan ke IDR dalam satu kali transaksi sesuai aturan tahap kedua, uang rupiah bersih yang diterima pengusaha tersebut adalah ....',
    options: [
      { key: 'A', label: '12.500y − 100.000' },
      { key: 'B', label: '12.250y − 100.000' },
      { key: 'C', label: '12.250y − 8' },
      { key: 'D', label: '12.250y − 98.000' },
      { key: 'E', label: '12.500y − 98.000' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.35, b: 0.05, c: 0.2 },
    discussion: {
      correctExplanation:
        'Nilai SGD dikurangi 8 terlebih dahulu, lalu dikalikan kurs Rp12.500,00, kemudian diambil 98% (karena pajak 2%), menghasilkan 12.250y − 98.000.',
      keyInfo: [
        'Biaya tetap sebelum konversi = 8 SGD.',
        'Kurs: 1 SGD = Rp12.500,00.',
        'Pajak transaksi dipotong dari rupiah hasil konversi = 2% (tersisa 98%).',
      ],
      concept: 'Perkalian skalar berurutan dan sifat distributif dalam pemodelan finansial.',
      formalSteps: [
        'Sisa SGD setelah biaya tetap: y_bersih = y − 8.',
        'Hasil konversi awal dalam rupiah: 12.500 × (y − 8) = 12.500y − 100.000.',
        'Setelah dipotong pajak 2%, uang bersih adalah 98% dari hasil konversi:',
        'g(y) = 0,98 × (12.500y − 100.000) = 12.250y − 98.000.',
      ],
      whyCorrect:
        'Karena pajak 2% dikenakan pada total rupiah hasil konversi dari (y − 8) SGD, faktor 0,98 wajib dikalikan ke kedua suku (12.500y maupun −100.000).',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena mengabaikan pajak transaksi 2%.' },
        { option: 'B', reason: 'Salah karena hanya mengalikan 0,98 pada 12.500y dan membiarkan −100.000 tidak ikut terkena faktor 0,98.' },
        { option: 'C', reason: 'Salah karena biaya tetap 8 SGD tidak dikonversi ke satuan rupiah.' },
        { option: 'E', reason: 'Salah karena faktor 0,98 hanya dikenakan pada konstanta 100.000, bukan pada 12.500y.' },
      ],
      quickTrick:
        'Hitung pajak 2% dari 12.500 = 250 → kurs efektif menjadi 12.500 − 250 = 12.250. Kalikan langsung: 12.250(y − 8) = 12.250y − 98.000!',
      gacorTips:
        'Mengubah pajak menjadi "kurs efektif" (0,98 × 12.500 = 12.250) menghemat banyak langkah dan menghindarkan salah distributif.',
    },
  },
  {
    id: 3,
    groupId: 'teks-1',
    topic: 'Fungsi Komposisi & Aritmetika Finansial',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Misalkan x EUR ditukarkan ke SGD dalam satu kali transaksi. Seluruh SGD yang diperoleh kemudian dibagi dua sama besar dan ditukarkan ke IDR dalam dua transaksi terpisah (tanpa dibelanjakan terlebih dahulu). Jumlah total rupiah bersih yang diterima adalah ....',
    options: [
      { key: 'A', label: '17.640x − 306.250' },
      { key: 'B', label: '17.640x − 208.250' },
      { key: 'C', label: '17.640x − 159.250' },
      { key: 'D', label: '18.000x − 312.500' },
      { key: 'E', label: '18.375x − 306.250' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.65, b: 0.95, c: 0.18 },
    discussion: {
      correctExplanation:
        'Fungsi tahap 1 adalah f(x) = 1,44x − 9. Karena tahap 2 dilakukan dalam dua transaksi terpisah masing-masing y/2 SGD, total rupiahnya adalah 2·g(y/2) = 12.250y − 196.000. Substitusi y = f(x) menghasilkan 17.640x − 306.250.',
      keyInfo: [
        'Tahap 1 dilakukan 1 kali: y = 1,44x − 9.',
        'Tahap 2 dibagi menjadi 2 transaksi terpisah → biaya tetap 8 SGD dikenakan 2 kali!',
        'Total rupiah untuk 2 transaksi tahap 2 adalah 2 × g(y/2).',
      ],
      concept: 'Komposisi fungsi linear dengan penalti biaya tetap transaksi berulang.',
      formalSteps: [
        'Hasil tahap 1 (1 transaksi): y = f(x) = 1,44x − 9.',
        'Setiap transaksi tahap 2 menerima y/2 SGD sehingga menghasilkan: g(y/2) = 12.250(y/2) − 98.000.',
        'Untuk dua transaksi terpisah: H(y) = 2 × [12.250(y/2) − 98.000] = 12.250y − 196.000.',
        'Substitusi y = 1,44x − 9: H(f(x)) = 12.250(1,44x − 9) − 196.000.',
        'Hitung 12.250 × 1,44 = 12.250 × (36/25) = 490 × 36 = 17.640.',
        'Hitung 12.250 × 9 = 110.250. Maka total pengurangan = 110.250 + 196.000 = 306.250.',
        'Jadi total rupiah bersih = 17.640x − 306.250.',
      ],
      whyCorrect:
        'Membagi penukaran menjadi dua transaksi tidak mengubah bagian yang proporsional (y/2 + y/2 = y), tetapi menggandakan biaya tetap tahap 2 dari Rp98.000 menjadi Rp196.000.',
      distractorAnalysis: [
        { option: 'B', reason: 'Salah karena hanya menghitung 1 kali transaksi tahap 2 (110.250 + 98.000 = 208.250).' },
        { option: 'C', reason: 'Salah karena justru membagi dua biaya tetap tahap 2 menjadi 49.000 (110.250 + 49.000 = 159.250).' },
        { option: 'D', reason: 'Salah karena mengabaikan pajak 2% pada tahap 2 (12.500 × 1,44 = 18.000 dan 12.500 × 9 + 200.000 = 312.500).' },
        { option: 'E', reason: 'Salah karena mengabaikan provisi 4% pada tahap 1 (12.250 × 1,5 = 18.375).' },
      ],
      quickTrick:
        'Uji cepat pakai koefisien x saja lalu bandingkan konstanta: setiap transaksi ekstra hanya menambah pengurangan Rp98.000. Jika 1 transaksi = −208.250, maka 2 transaksi = −208.250 − 98.000 = −306.250!',
      gacorTips:
        'Pada soal komposisi valas dengan beberapa kali transaksi, biaya proporsional bersifat linier (tidak terpengaruh pemecahan nominal), sedangkan biaya tetap selalu berlipat sesuai frekuensi transaksi.',
    },
  },
  {
    id: 4,
    groupId: 'teks-1',
    topic: 'Fungsi Komposisi & Aritmetika Finansial',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Pengusaha tersebut menukarkan seluruh 1.000 EUR ke SGD dalam dua transaksi terpisah (masing-masing 500 EUR). Selama di Singapura ia membelanjakan 422 SGD, lalu menukarkan seluruh sisa SGD ke rupiah dalam satu kali transaksi. Total rupiah bersih yang ia terima adalah ....',
    options: [
      { key: 'A', label: 'Rp12.262.250,00' },
      { key: 'B', label: 'Rp12.250.000,00' },
      { key: 'C', label: 'Rp12.152.000,00' },
      { key: 'D', label: 'Rp12.400.000,00' },
      { key: 'E', label: 'Rp12.887.000,00' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.55, b: 0.7, c: 0.2 },
    discussion: {
      correctExplanation:
        'Dua transaksi masing-masing 500 EUR menghasilkan 2 × (1,44 × 500 − 9) = 1.422 SGD. Setelah dibelanjakan 422 SGD tersisa 1.000 SGD. Satu kali penukaran ke IDR menghasilkan 12.250 × 1.000 − 98.000 = Rp12.152.000,00.',
      keyInfo: [
        'Total awal 1.000 EUR ditukar dalam 2 transaksi @ 500 EUR.',
        'Pengeluaran di Singapura = 422 SGD.',
        'Sisa SGD ditukar ke IDR dalam 1 transaksi.',
      ],
      concept: 'Evaluasi numerik berurutan pada fungsi komposisi bersyarat dengan frekuensi transaksi berbeda.',
      formalSteps: [
        'Hasil 1 transaksi 500 EUR: f(500) = 1,44(500) − 9 = 720 − 9 = 711 SGD.',
        'Total SGD dari 2 transaksi: 2 × 711 = 1.422 SGD.',
        'Sisa SGD setelah pengeluaran: 1.422 − 422 = 1.000 SGD.',
        'Hasil 1 transaksi 1.000 SGD ke IDR: g(1.000) = 12.250(1.000) − 98.000 = Rp12.152.000,00.',
      ],
      whyCorrect:
        'Semua komponen potongan (provisi 4%, dua kali admin 6 EUR, pengeluaran 422 SGD, satu kali admin 8 SGD, dan pajak 2%) diperhitungkan secara akurat pada tahapnya masing-masing.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena menganggap 1.000 EUR ditukar dalam 1 transaksi (1.431 − 422 = 1.009 SGD → Rp12.262.250,00).' },
        { option: 'B', reason: 'Salah karena melupakan biaya tetap 8 SGD pada tahap 2 (12.250 × 1.000 = Rp12.250.000,00).' },
        { option: 'D', reason: 'Salah karena melupakan pajak transaksi 2% di tahap 2 (12.500 × 992 = Rp12.400.000,00).' },
        { option: 'E', reason: 'Salah karena melupakan biaya provisi 4% di tahap 1 (1.500 − 18 − 422 = 1.060 SGD → Rp12.887.000,00).' },
      ],
      quickTrick:
        'Perhatikan angka cantik: 2 × 711 = 1.422, dikurang 422 tepat 1.000 SGD! Maka tinggal 12.250.000 − 98.000 = 12.152.000.',
      gacorTips:
        'Di SNBT, jika hasil sementara membentuk angka bulat seperti 1.000, itu pertanda kuat kamu berada di jalur yang benar—tetapi tetap verifikasi ulang jumlah transaksinya.',
    },
  },

  // ==================== TEKS 2 (SOAL 5-8) ====================
  {
    id: 5,
    groupId: 'teks-2',
    topic: 'Kesebangunan, Geometri Optik & Pythagoras',
    difficultyLabel: 'Sedang-HOTS',
    type: 'single-choice',
    prompt:
      'Berdasarkan konfigurasi awal pada Gambar 1, tinggi posisi lampu sorot L di atas lantai datar (jarak LO) adalah ....',
    options: [
      { key: 'A', label: '8 meter' },
      { key: 'B', label: '10 meter' },
      { key: 'C', label: '12 meter' },
      { key: 'D', label: '15 meter' },
      { key: 'E', label: '16 meter' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.4, b: 0.15, c: 0.2 },
    discussion: {
      correctExplanation:
        'Melalui kesebangunan dua pasang segitiga untuk sinar LB dan LA diperoleh h_B = H/2 dan h_A = 3H/4. Karena AB = h_A − h_B = 3 m, maka H/4 = 3 sehingga H = 12 meter.',
      keyInfo: [
        'Jarak panel ke tiang g: t = 2 m.',
        'Panjang panel vertikal: AB = h_A − h_B = 3 m.',
        'Jarak bayangan: OB\' = 4 m dan OA\' = 8 m.',
      ],
      concept: 'Kesebangunan segitiga siku-siku pada proyeksi titik cahaya (sistem koordinat bidang).',
      formalSteps: [
        'Misalkan tinggi lampu LO = H, tinggi titik B adalah h_B, dan tinggi titik A adalah h_A.',
        'Pada sinar L–B–B\', segitiga di atas B sebangun dengan ΔLOB\': (H − h_B) / H = t / OB\' = 2 / 4 = 1/2 → h_B = H/2.',
        'Pada sinar L–A–A\', segitiga di atas A sebangun dengan ΔLOA\': (H − h_A) / H = t / OA\' = 2 / 8 = 1/4 → h_A = 3H/4.',
        'Selisih tinggi: h_A − h_B = AB → 3H/4 − H/2 = 3 → H/4 = 3 → H = 12 meter.',
        'Verifikasi: h_B = 6 m dan h_A = 9 m (selisih tepat 3 m).',
      ],
      whyCorrect:
        'Rasio posisi horizontal panel terhadap panjang bayangan menentukan fraksi penurunan tinggi sinar secara linear sehingga tinggi lampu L tepat 12 meter.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena memakai OA\' = 8 m langsung sebagai tinggi lampu tanpa menghitung rasio AB.' },
        { option: 'B', reason: 'Salah karena mengurangkan 12 − 2 = 10 atau salah membaca perbandingan t/OB\'.' },
        { option: 'D', reason: 'Salah karena salah menyusun rasio selisih 1/5 × H = 3.' },
        { option: 'E', reason: 'Salah karena tertukar rasio menjadi 3H/16 atau mengalikan 4 × 4 = 16.' },
      ],
      quickTrick:
        'Gunakan rumus cepat tinggi lampu: AB / H = t × (1/OB\' − 1/OA\'). Maka 3 / H = 2 × (1/4 − 1/8) = 2 × 1/8 = 1/4 → H = 12 m!',
      gacorTips:
        'Rumus selisih kebalikan 1/OB\' − 1/OA\' selalu menyelamatkan waktu pada soal dua sinar sejajar sumber tunggal.',
    },
  },
  {
    id: 6,
    groupId: 'teks-2',
    topic: 'Kesebangunan, Geometri Optik & Pythagoras',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Apabila panel vertikal AB (dengan ketinggian A dan B tetap) digeser mendatar menjauhi tiang g sejauh 2 meter sehingga t menjadi 4 meter, panjang bayangan A\'B\' di lantai menjadi ....',
    options: [
      { key: 'A', label: '4 meter' },
      { key: 'B', label: '5 meter' },
      { key: 'C', label: '6 meter' },
      { key: 'D', label: '7 meter' },
      { key: 'E', label: '8 meter' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.5, b: 0.65, c: 0.2 },
    discussion: {
      correctExplanation:
        'Dari Soal 5 diperoleh H = 12 m, h_B = 6 m, h_A = 9 m. Saat panel digeser sejauh 2 m menjadi t = 4 m, kesebangunan memberi OB\' = 8 m dan OA\' = 16 m, sehingga panjang bayangan A\'B\' = 16 − 8 = 8 meter.',
      keyInfo: [
        'Tinggi lampu H = 12 m, tinggi B = 6 m, tinggi A = 9 m.',
        'Jarak baru panel ke tiang g: t_baru = 2 + 2 = 4 m.',
      ],
      concept: 'Kesebangunan dan sifat kesebandingan jarak bayangan terhadap jarak benda ke sumber cahaya.',
      formalSteps: [
        'Gunakan posisi awal H = 12 m, h_B = 6 m, h_A = 9 m.',
        'Untuk setiap jarak t, berlaku OB\' = H·t / (H − h_B) dan OA\' = H·t / (H − h_A).',
        'Saat t = 4 m: OB\' = (12 × 4) / (12 − 6) = 48 / 6 = 8 m.',
        'Saat t = 4 m: OA\' = (12 × 4) / (12 − 9) = 48 / 3 = 16 m.',
        'Panjang bayangan A\'B\' = OA\' − OB\' = 16 − 8 = 8 meter.',
      ],
      whyCorrect:
        'Karena panjang bayangan berbanding lurus dengan t selama H, h_A, dan h_B tetap, menggandakan t dari 2 m ke 4 m menggandakan bayangan dari 4 m menjadi 8 m.',
      distractorAnalysis: [
        { option: 'A', reason: 'Panjang bayangan awal sebelum digeser (t = 2 m).' },
        { option: 'B', reason: 'Salah karena hanya menambahkan jarak pergeseran ke panjang awal.' },
        { option: 'C', reason: 'Nilai bayangan apabila digeser hanya 1 meter (t = 3 m).' },
        { option: 'D', reason: 'Hasil perkiraan kasar tanpa menggunakan rasio kesebangunan.' },
      ],
      quickTrick:
        'Bayangan A\'B\' berbanding lurus dengan t! Jika t naik dari 2 m ke 4 m (×2), maka bayangan juga naik dari 4 m menjadi 8 m (×2) dalam 2 detik!',
      gacorTips:
        'Selalu periksa apakah besaran dalam soal (di sini A\'B\') berskala linear terhadap variabel yang diubah (di sini t).',
    },
  },
  {
    id: 7,
    groupId: 'teks-2',
    topic: 'Kesebangunan, Geometri Optik & Pythagoras',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Kembali ke posisi awal (t = 2 m), panel AB diputar 90° searah jarum jam dengan poros titik B tidak berubah sehingga panel menjadi sejajar lantai. Panjang bayangan A\'B\' sekarang adalah ....',
    options: [
      { key: 'A', label: '4 meter' },
      { key: 'B', label: '6 meter' },
      { key: 'C', label: '7,5 meter' },
      { key: 'D', label: '8 meter' },
      { key: 'E', label: '10 meter' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.6, b: 1.05, c: 0.18 },
    discussion: {
      correctExplanation:
        'Titik B tetap di (2, 6) sehingga OB\' tetap 4 m. Setelah diputar 90° searah jarum jam sepanjang 3 m, titik A berpindah ke (5, 6). Sinar L(0,12) melalui A_baru(5,6) memotong lantai di OA\' = 10 m, sehingga A\'B\' = 10 − 4 = 6 meter.',
      keyInfo: [
        'Lampu L di (0, 12), posisi awal B di (2, 6) dan A di (2, 9).',
        'Panjang panel AB = 3 m.',
        'Rotasi 90° searah jarum jam berpusat di B mengarahkan segmen BA ke kanan (mendatar).',
      ],
      concept: 'Transformasi geometri (rotasi 90° searah jarum jam) dikombinasikan dengan proyeksi garis lurus.',
      formalSteps: [
        'Tentukan koordinat titik B = (2, 6) → tetap tidak berubah, sehingga OB\' = 4 m.',
        'Posisi baru titik A setelah diputar 90° searah jarum jam terhadap B(2, 6): A_baru = (2 + 3, 6) = (5, 6).',
        'Gunakan kesebangunan untuk sinar L(0, 12) melalui A_baru(5, 6) ke A\'(x_A, 0):',
        '(12 − 6) / 5 = 12 / x_A → 6 / 5 = 12 / x_A → x_A = 10 meter.',
        'Panjang bayangan A\'B\' = OA\' − OB\' = 10 − 4 = 6 meter.',
      ],
      whyCorrect:
        'Memutar panel ke kanan menjauhkan titik A secara horizontal (dari x = 2 ke x = 5) sambil menurunkan tingginya dari 9 m ke 6 m. Efek kombinasi sinar tersebut memindahkan ujung bayangan dari 8 m menjadi 10 m.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena menganggap panjang bayangan tidak berubah saat orientasi diputar.' },
        { option: 'C', reason: 'Salah karena menghitung jarak A_baru dengan t = 4 atau salah tinggi h_B.' },
        { option: 'D', reason: 'Salah karena mengambil nilai lama OA\' = 8 m tanpa menghitung ulang posisi A_baru.' },
        { option: 'E', reason: 'Salah karena menjawab jarak OA\' = 10 m, bukan panjang bayangan A\'B\' = 10 − 4.' },
      ],
      quickTrick:
        'Tinggi A_baru = 6 m adalah tepat setengah dari tinggi lampu 12 m! Maka bayangannya selalu 2 kali jarak mendatarnya: 2 × 5 = 10 m. Kurangi OB\' = 4 m → 6 m!',
      gacorTips:
        'Bila titik berada tepat di ketinggian ½H, bayangannya selalu tepat di 2× jarak mendatarnya dari tiang lampu.',
    },
  },
  {
    id: 8,
    groupId: 'teks-2',
    topic: 'Kesebangunan, Geometri Optik & Pythagoras',
    difficultyLabel: 'Sangat Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Pada posisi awal panel (t = 2 m, posisi A dan B tetap), apabila tinggi lampu L pada tiang g diturunkan menjadi 10 meter di atas lantai, jarak garis lurus dari lampu L ke ujung bayangan A\' adalah ....',
    options: [
      { key: 'A', label: '5√5 meter' },
      { key: 'B', label: '2√41 meter' },
      { key: 'C', label: '10√3 meter' },
      { key: 'D', label: '10√5 meter' },
      { key: 'E', label: '4√34 meter' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.75, b: 1.45, c: 0.16 },
    discussion: {
      correctExplanation:
        'Dengan L_baru di (0, 10) dan A tetap di (2, 9), penurunan tinggi 1 m terjadi tiap 2 m mendatar, sehingga sinar mengenai lantai di x_A = 20 m. Jarak LA\' = √(10² + 20²) = √500 = 10√5 meter.',
      keyInfo: [
        'Tinggi baru lampu: H_baru = 10 m.',
        'Posisi titik A tidak berubah: t = 2 m dan h_A = 9 m.',
        'Yang ditanya adalah jarak miring LA\' (hipotenusa), bukan OA\'!',
      ],
      concept: 'Gradien/kesebangunan sinar baru dan Teorema Pythagoras.',
      formalSteps: [
        'Selisih tinggi dari lampu baru L(0, 10) ke titik A(2, 9) adalah Δy = 10 − 9 = 1 meter.',
        'Jarak horizontal dari tiang g ke titik A adalah Δx = t = 2 meter.',
        'Dengan kesebangunan: 10 / OA\' = 1 / 2 → OA\' = 20 meter.',
        'Hitung jarak garis lurus LA\' menggunakan Pythagoras pada segitiga siku-siku LOA\':',
        'LA\' = √(LO² + OA\'²) = √(10² + 20²) = √(100 + 400) = √500 = 10√5 meter.',
      ],
      whyCorrect:
        'Saat tinggi lampu hampir sejajar dengan puncak panel A (10 m vs 9 m), sinar melaju sangat landai sehingga bayangan memanjang drastis ke 20 m dan panjang sinar LA\' menjadi 10√5 m.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena menghitung bayangan titik B (OB\' = 5 m) alih-alih titik A (√(10² + 5²) = 5√5).' },
        { option: 'B', reason: 'Salah karena masih memakai OA\' awal = 8 m (√(10² + 8²) = 2√41).' },
        { option: 'C', reason: 'Salah menyederhanakan √500 menjadi 10√3.' },
        { option: 'E', reason: 'Salah karena tetap memakai tinggi lampu awal 12 m bersama OA\' = 20 m (√(12² + 20²) = 4√34).' },
      ],
      quickTrick:
        'Segitiga sisi tegak 10 dan 20 punya perbandingan 1 : 2 : √5! Jadi hipotenusa langsung = 10 × √5 = 10√5 m tanpa menghitung 500.',
      gacorTips:
        'Hafalkan tripel rasio akar 1 : 2 : √5 dan 1 : 1 : √2 untuk mempercepat soal jarak Euclidean SNBT.',
    },
  },

  // ==================== TEKS 3 (SOAL 9-12) ====================
  {
    id: 9,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat, Peta Grid & Optimasi',
    difficultyLabel: 'Sedang-HOTS',
    type: 'single-choice',
    prompt:
      'Berdasarkan skala peta pada Gambar 2, panjang jalan arteri lurus yang menghubungkan kota R dan kota S adalah ....',
    options: [
      { key: 'A', label: '20√5 km' },
      { key: 'B', label: '20√10 km' },
      { key: 'C', label: '40√2 km' },
      { key: 'D', label: '60 km' },
      { key: 'E', label: '20√13 km' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.2, b: -0.15, c: 0.2 },
    discussion: {
      correctExplanation:
        'Jarak R(3,0) ke U(7,0) = 4 petak = 80 km, sehingga 1 petak = 20 km. Dari R(3,0) ke S(5,3) selisihnya (2, 3) petak → √(2² + 3²) = √13 petak = 20√13 km.',
      keyInfo: [
        'R(3,0) ke U(7,0) = 4 petak mendatar = 80 km → skala = 20 km/petak.',
        'Koordinat R = (3, 0) dan S = (5, 3).',
      ],
      concept: 'Skala grid dan rumus jarak Euclidean antara dua titik.',
      formalSteps: [
        'Tentukan skala peta: 80 km ÷ 4 petak = 20 km per petak.',
        'Hitung selisih koordinat R ke S: Δx = 5 − 3 = 2 petak, Δy = 3 − 0 = 3 petak.',
        'Jarak dalam satuan petak: d = √(2² + 3²) = √(4 + 9) = √13 petak.',
        'Konversi ke km: 20 × √13 = 20√13 km.',
      ],
      whyCorrect:
        'Mengonversi jarak grid ke kilometer melalui skala 20 km/petak memberikan tepat 20√13 km.',
      distractorAnalysis: [
        { option: 'A', reason: 'Jarak kota Q ke R (Δx = 1, Δy = 2 → √5 petak).' },
        { option: 'B', reason: 'Jarak lurus P ke S (Δx = 1, Δy = 3 → √10 petak).' },
        { option: 'C', reason: 'Jarak kota S ke T (Δx = 2, Δy = 2 → 2√2 petak).' },
        { option: 'D', reason: 'Salah karena menjumlahkan Δy = 3 × 20 = 60 km saja.' },
      ],
      quickTrick:
        'Cari skala di awal lalu simpan: 1 petak = 20 km. Semua jarak lurus cukup dihitung dalam satuan √(Δx² + Δy²), lalu kali 20!',
      gacorTips:
        'Waspadai tertukar antara 30 km/petak (soal latihan umum) dengan skala baru pada teks (di sini 80 ÷ 4 = 20 km/petak).',
    },
  },
  {
    id: 10,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat, Peta Grid & Optimasi',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Total panjang seluruh jalan tol berbentuk setengah lingkaran (ruas tol P–Q dan ruas tol P–S) pada peta tersebut adalah ....',
    options: [
      { key: 'A', label: '20π(2√5 + √10) km' },
      { key: 'B', label: '10π(2√5 + √10) km' },
      { key: 'C', label: '10π(√5 + √10) km' },
      { key: 'D', label: '20π(√5 + √10) km' },
      { key: 'E', label: '15π(2√5 + √10) km' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.55, b: 0.8, c: 0.18 },
    discussion: {
      correctExplanation:
        'Diameter PQ = 2√5 petak = 40√5 km dan diameter PS = √10 petak = 20√10 km. Panjang setengah lingkaran adalah ½πd sehingga totalnya ½π(40√5 + 20√10) = 10π(2√5 + √10) km.',
      keyInfo: [
        'Skala: 1 petak = 20 km.',
        'P(4,6) ke Q(2,2) → Δx = −2, Δy = −4.',
        'P(4,6) ke S(5,3) → Δx = 1, Δy = −3.',
        'Busur tol = ½ × keliling lingkaran = ½πd.',
      ],
      concept: 'Panjang busur setengah lingkaran pada bidang koordinat.',
      formalSteps: [
        'Diameter P–Q: d₁ = √(2² + 4²) = √20 = 2√5 petak = 40√5 km.',
        'Panjang tol P–Q = ½π × 40√5 = 20π√5 km.',
        'Diameter P–S: d₂ = √(1² + 3²) = √10 petak = 20√10 km.',
        'Panjang tol P–S = ½π × 20√10 = 10π√10 km.',
        'Total panjang kedua tol: 20π√5 + 10π√10 = 10π(2√5 + √10) km.',
      ],
      whyCorrect:
        'Kedua jalan tol adalah busur setengah lingkaran tanpa mengikutsertakan garis diameternya, sehingga tepat ½π(d₁ + d₂).',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena lupa mengalikan ½ (menghitung keliling lingkaran penuh πd).' },
        { option: 'C', reason: 'Salah menyederhanakan √20 menjadi √5 (lupa angka 2 di depan √5).' },
        { option: 'D', reason: 'Salah faktor pembagian dari d₁ + d₂.' },
        { option: 'E', reason: 'Salah menggunakan skala 30 km/petak (½π × 30 = 15π).' },
      ],
      quickTrick:
        'Karena 1 petak = 20 km dan rumus setengah keliling adalah ½πd, langsung gunakan pengali ½ × 20π = 10π lalu kalikan jumlah diameter dalam petak: 10π(2√5 + √10)!',
      gacorTips:
        'Selalu hati-hati dengan faktor 2 antara keliling lingkaran penuh (πd) dan setengah lingkaran (½πd).',
    },
  },
  {
    id: 11,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat, Peta Grid & Optimasi',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Luas wilayah yang dibatasi oleh ruas jalan arteri lurus R–S, S–T, T–U, dan R–U (segi empat RSTU) adalah ....',
    options: [
      { key: 'A', label: '2.400 km²' },
      { key: 'B', label: '3.800 km²' },
      { key: 'C', label: '4.400 km²' },
      { key: 'D', label: '5.200 km²' },
      { key: 'E', label: '6.000 km²' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.45, b: 0.55, c: 0.2 },
    discussion: {
      correctExplanation:
        'Segi empat RSTU dapat dibagi oleh diagonal SU menjadi ΔRSU (luas 6 petak²) dan ΔSTU (luas 5 petak²). Total luas = 11 petak² × (20 km)² = 11 × 400 = 4.400 km².',
      keyInfo: [
        'Titik sudut: R(3,0), S(5,3), T(7,5), U(7,0).',
        'Skala panjang: 1 petak = 20 km → skala luas: 1 petak² = 400 km²!',
      ],
      concept: 'Partisi poligon menjadi segitiga atau rumus tali sepatu (shoelace) dengan skala luas kuadratik.',
      formalSteps: [
        'Tarik garis diagonal S–U untuk membagi segi empat RSTU menjadi ΔRSU dan ΔSTU.',
        'Luas ΔRSU: alas RU = 7 − 3 = 4 petak, tinggi dari S ke RU adalah y_S = 3 petak → ½ × 4 × 3 = 6 petak².',
        'Luas ΔSTU: alas TU = 5 − 0 = 5 petak, tinggi dari S ke TU adalah 7 − 5 = 2 petak → ½ × 5 × 2 = 5 petak².',
        'Total luas dalam satuan petak²: 6 + 5 = 11 petak².',
        'Konversi ke km²: 11 × (20)² = 11 × 400 = 4.400 km².',
      ],
      whyCorrect:
        'Dapat pula diverifikasi dengan metode tali sepatu: ½|(3·0 + 7·5 + 7·3 + 5·0) − (0·7 + 0·7 + 5·5 + 3·3)| = ½|56 − 34| = 11 petak² = 4.400 km².',
      distractorAnalysis: [
        { option: 'A', reason: 'Hanya menghitung luas ΔRSU saja (6 × 400 = 2.400 km²).' },
        { option: 'B', reason: 'Kesalahan penjumlahan koordinat pada partisi segitiga.' },
        { option: 'D', reason: 'Salah mengira ΔSTU memiliki tinggi 3 petak (atau luas 13 petak²).' },
        { option: 'E', reason: 'Salah karena menghitung luas trapesium/segi empat batas luar tanpa mengurangkan potongan sudut.' },
      ],
      quickTrick:
        'Kurangi persegi panjang 4×5 (=20 petak²) dengan dua segitiga siku-siku kosong di kiri-atas: Δ(R, (3,3), S) = ½·2·3 = 3 dan Δ((3,5), T, S) beserta persegi 2×2? Lebih kilat: ½(alas vertikal+diagonal) atau langsung ΔRSU (6) + ΔSTU (5) = 11 petak² → 4.400 km²!',
      gacorTips:
        'Ingat selalu aturan skala luas: jika panjang dikali k (20), maka luas wajib dikali k² (400), bukan k!',
    },
  },
  {
    id: 12,
    groupId: 'teks-3',
    topic: 'Geometri Koordinat, Peta Grid & Optimasi',
    difficultyLabel: 'Sangat Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Seorang kurir harus berangkat dari kota Q menuju kota T dengan hanya melintasi jaringan jalan yang tersedia pada peta (jalan arteri lurus atau jalan tol setengah lingkaran). Jarak tempuh terpendek yang mungkin dilalui kurir tersebut adalah ....',
    options: [
      { key: 'A', label: '20(√5 + √13 + 2√2) km' },
      { key: 'B', label: '20(√5 + 9) km' },
      { key: 'C', label: '20(√5 + √13 + √2) km' },
      { key: 'D', label: '10(2π√5 + π√10 + 4√2) km' },
      { key: 'E', label: '20(√10 + 2√2) km' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.75, b: 1.35, c: 0.16 },
    discussion: {
      correctExplanation:
        'Terdapat tiga jalur utama dari Q ke T: (1) Q→R→S→T = 20(√5 + √13 + 2√2) ≈ 173,4 km, (2) Q→R→U→T = 20(√5 + 9) ≈ 224,7 km, dan (3) Q→tol P→tol S→T ≈ 296,4 km. Jadi jalur terpendek adalah Q→R→S→T.',
      keyInfo: [
        'Tidak ada jalan lurus langsung Q–S, P–Q, maupun P–S!',
        'Kandidat rute valid hanya mengikuti jaringan yang ada pada Gambar 2.',
        'Perkirakan nilai akar: √5 ≈ 2,24; √13 ≈ 3,61; √2 ≈ 1,41; √10 ≈ 3,16; π ≈ 3,14.',
      ],
      concept: 'Evaluasi rute terpendek pada graf jaringan campuran (ruas lurus dan busur setengah lingkaran).',
      formalSteps: [
        'Rute 1 (Q → R → S → T): d₁ = √5 + √13 + 2√2 ≈ 2,24 + 3,61 + 2,83 = 8,68 petak (≈ 173,4 km).',
        'Rute 2 (Q → R → U → T): d₂ = √5 + 4 + 5 = √5 + 9 ≈ 11,24 petak (≈ 224,7 km).',
        'Rute 3 (Q → tol P → tol S → T): d₃ = π√5 + ½π√10 + 2√2 ≈ 7,02 + 4,97 + 2,83 = 14,82 petak (≈ 296,4 km).',
        'Bandingkan: 8,68 < 11,24 < 14,82.',
        'Maka jarak terpendek adalah 20(√5 + √13 + 2√2) km.',
      ],
      whyCorrect:
        'Meskipun melewati kota R terlebih dahulu tampak memutar sedikit ke bawah, rute Q→R→S→T tetap jauh lebih singkat daripada memutar ke ujung U maupun melewati busur melengkung jalan tol.',
      distractorAnalysis: [
        { option: 'B', reason: 'Salah karena ini jarak rute Q→R→U→T (≈ 224,7 km), lebih panjang sekitar 51 km.' },
        { option: 'C', reason: 'Salah menghitung jarak ST menjadi √2 petak alih-alih 2√2 petak.' },
        { option: 'D', reason: 'Salah karena ini jarak rute melewati kedua jalan tol (≈ 296,4 km), paling jauh!' },
        { option: 'E', reason: 'Jebakan besar! Menghitung garis lurus imajiner Q→S padahal tidak ada jalan Q–S pada peta!' },
      ],
      quickTrick:
        'Perhatikan langsung perbandingan segmen R→S→T vs R→U→T: pada segitiga, R→S + S→T ≈ 3,6 + 2,8 = 6,4 petak, jelas jauh lebih pendek daripada R→U + U→T = 4 + 5 = 9 petak!',
      gacorTips:
        'Pada soal peta jaringan SNBT, jangan pernah menarik garis lurus baru antar kota jika teks eksplisit menyatakan hanya ruas tertentu yang ada.',
    },
  },

  // ==================== TEKS 4 (SOAL 13-16) ====================
  {
    id: 13,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Mekanisme Rotasi',
    difficultyLabel: 'Sedang-HOTS',
    type: 'single-choice',
    prompt:
      'Jika perbandingan jari-jari R₁ : R₃ = 5 : 3 dan dalam suatu perjalanan selisih banyak putaran roda III terhadap roda I adalah 12 putaran, maka banyak putaran roda III pada perjalanan tersebut adalah ....',
    options: [
      { key: 'A', label: '18 putaran' },
      { key: 'B', label: '20 putaran' },
      { key: 'C', label: '24 putaran' },
      { key: 'D', label: '30 putaran' },
      { key: 'E', label: '36 putaran' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.4, b: 0.25, c: 0.2 },
    discussion: {
      correctExplanation:
        'Karena menempuh jarak sama tanpa selip, banyak putaran berbanding terbalik dengan jari-jari: n₁ : n₃ = 3 : 5. Selisih rasio 5 − 3 = 2 bagian mewakili 12 putaran (1 bagian = 6), sehingga n₃ = 5 × 6 = 30 putaran.',
      keyInfo: [
        'R₁ : R₃ = 5 : 3.',
        'Jarak tempuh s = 2π R₁ n₁ = 2π R₃ n₃ (konstan).',
        'Selisih putaran n₃ − n₁ = 12.',
      ],
      concept: 'Perbandingan berbalik nilai pada gerak menggelinding tanpa selip.',
      formalSteps: [
        'Karena jarak sama: R₁·n₁ = R₃·n₃ → 5·n₁ = 3·n₃ → n₁ : n₃ = 3 : 5.',
        'Misalkan n₁ = 3k dan n₃ = 5k.',
        'Selisih putaran: n₃ − n₁ = 5k − 3k = 2k = 12 → k = 6.',
        'Banyak putaran roda III: n₃ = 5 × 6 = 30 putaran.',
        'Cek jarak: 5 × 18 = 90 dan 3 × 30 = 90 (sama persis!).',
      ],
      whyCorrect:
        'Roda berjari-jari lebih kecil (roda III) berputar lebih banyak daripada roda I sehingga selisih 12 putaran tepat terjadi pada 30 vs 18 putaran.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena ini adalah banyak putaran roda I (n₁ = 18), bukan roda III.' },
        { option: 'B', reason: 'Salah menggunakan nilai k dari pembagian 12/3 = 4 sehingga 5 × 4 = 20.' },
        { option: 'C', reason: 'Salah mengalikan 12 × 2 = 24.' },
        { option: 'E', reason: 'Salah karena menganggap 1 bagian = 6 lalu mengalikan dengan 6 (36).' },
      ],
      quickTrick:
        'Balik rasionya: 3 : 5 → selisih 2 → 12, berarti faktor kali 6. Yang ditanya roda kecil (porsi besar = 5): 5 × 6 = 30!',
      gacorTips:
        'Untuk soal roda bergandeng tanpa selip, hafalkan satu mantra: "Roda kecil, putaran besar" (n ∝ 1/R).',
    },
  },
  {
    id: 14,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Mekanisme Rotasi',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Jika R₁ : R₃ = 9 : 7, titik A dan titik B kembali bersama-sama menyentuh rel di titik terbawah hanya ketika ....',
    options: [
      { key: 'A', label: 'Roda I berputar 7 kali atau kelipatannya' },
      { key: 'B', label: 'Roda I berputar 9 kali atau kelipatannya' },
      { key: 'C', label: 'Roda III berputar 7 kali atau kelipatannya' },
      { key: 'D', label: 'Roda III berputar 16 kali atau kelipatannya' },
      { key: 'E', label: 'Roda I berputar 63 kali atau kelipatannya' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.5, b: 0.65, c: 0.2 },
    discussion: {
      correctExplanation:
        'Kesamaan jarak mengharuskan 9n₁ = 7n₃ untuk bilangan bulat positif n₁ dan n₃. Karena FPB(9, 7) = 1, hal ini terjadi tepat ketika n₁ merupakan kelipatan 7 (sekaligus n₃ kelipatan 9).',
      keyInfo: [
        'R₁ : R₃ = 9 : 7 (saling prima / FPB = 1).',
        'Syarat A dan B kembali bersama: n₁ dan n₃ keduanya harus bilangan bulat.',
      ],
      concept: 'Persamaan Diophantine linear sederhana dan Kelipatan Persekutuan Terkecil (KPK).',
      formalSteps: [
        'Persamaan jarak tempuh sama: 2π(9u)·n₁ = 2π(7u)·n₃ → 9n₁ = 7n₃.',
        'Agar n₃ = (9/7)n₁ berupa bilangan bulat, maka 7 harus membagi habis n₁.',
        'Demikian pula agar n₁ = (7/9)n₃ berupa bilangan bulat, maka 9 harus membagi habis n₃.',
        'Jadi pertemuan pertama tepat saat n₁ = 7 dan n₃ = 9, dan selanjutnya pada kelipatannya.',
      ],
      whyCorrect:
        'Syarat "hanya ketika" menuntut kondisi perlu dan cukup. Saat n₁ = 7k, otomatis n₃ = 9k bulat. Tidak ada pertemuan yang terlewat.',
      distractorAnalysis: [
        { option: 'B', reason: 'Salah karena tertukar dengan syarat roda III (n₃ = 9k).' },
        { option: 'C', reason: 'Salah karena tertukar dengan syarat roda I (n₁ = 7k).' },
        { option: 'D', reason: 'Salah karena menjumlahkan 9 + 7 = 16.' },
        { option: 'E', reason: 'Salah karena 63k hanya menangkap setiap pertemuan ke-9 saja (melupakan n₁ = 7, 14, 21, ...).' },
      ],
      quickTrick:
        'Jika rasio a : b sudah paling sederhana, langsung silangkan: roda a berputar kelipatan b, dan roda b berputar kelipatan a!',
      gacorTips:
        'Hati-hati dengan frasa "hanya ketika": kelipatan yang lebih besar (seperti 63) pasti salah karena melewatkan pertemuan pertama.',
    },
  },
  {
    id: 15,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Mekanisme Rotasi',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Jika R₁ : R₃ : R₄ = 12 : 8 : 9, titik A, B, dan C kembali bersama-sama menyentuh rel di titik terbawah hanya ketika ....',
    options: [
      { key: 'A', label: 'Roda I berputar 12 kali atau kelipatannya' },
      { key: 'B', label: 'Roda III berputar 8 kali atau kelipatannya' },
      { key: 'C', label: 'Roda IV berputar 9 kali atau kelipatannya' },
      { key: 'D', label: 'Roda III berputar 12 kali atau kelipatannya' },
      { key: 'E', label: 'Roda I berputar 6 kali atau kelipatannya' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.7, b: 1.15, c: 0.18 },
    discussion: {
      correctExplanation:
        'Dari 12n₁ = 8n₃ = 9n₄ = L, nilai L terkecil yang habis dibagi 12, 8, dan 9 adalah KPK(12, 8, 9) = 72. Maka pertemuan bersama pertama terjadi saat n₁ = 6, n₃ = 9, dan n₄ = 8.',
      keyInfo: [
        'R₁ : R₃ : R₄ = 12 : 8 : 9.',
        'Semua titik kembali di bawah ketika L = 12n₁ = 8n₃ = 9n₄ merupakan kelipatan KPK(12, 8, 9).',
      ],
      concept: 'KPK tiga bilangan untuk sinkronisasi periodik.',
      formalSteps: [
        'Faktorisasi prima: 12 = 2² × 3, 8 = 2³, 9 = 3².',
        'Hitung KPK(12, 8, 9) = 2³ × 3² = 8 × 9 = 72.',
        'Tentukan banyak putaran minimal tiap roda untuk menempuh jarak L = 72u:',
        '• Roda I: n₁ = 72 / 12 = 6 putaran.',
        '• Roda III: n₃ = 72 / 8 = 9 putaran.',
        '• Roda IV: n₄ = 72 / 9 = 8 putaran.',
        'Jadi ketiganya bertemu kembali tepat ketika roda I berputar 6 kali atau kelipatannya (sekaligus roda III = 9k, roda IV = 8k).',
      ],
      whyCorrect:
        'Nilai n₁ = 6k secara unik dan tepat memaksa n₃ = 9k serta n₄ = 8k keduanya bulat sehingga tidak ada satu pun momen sinkronisasi yang terlewat.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena melewatkan pertemuan ganjil (n₁ = 6, 18, 30, ...).' },
        { option: 'B', reason: 'Salah karena menukar syarat n₃ = 9k menjadi 8k.' },
        { option: 'C', reason: 'Salah karena menukar syarat n₄ = 8k menjadi 9k.' },
        { option: 'D', reason: 'Salah karena mengambil 72/6 atau keliru menghitung FPB/KPK.' },
      ],
      quickTrick:
        'KPK(12, 8, 9) = 72. Bagi 72 dengan masing-masing rasio: (6, 9, 8). Cocokkan ke opsi — langsung muncul "Roda I berputar 6 kali atau kelipatannya"!',
      gacorTips:
        'Pada tiga roda sekaligus, jangan langsung mengalikan ketiga bilangan! Selalu gunakan faktorisasi prima untuk menemukan KPK sejati.',
    },
  },
  {
    id: 16,
    groupId: 'teks-4',
    topic: 'Rasio, KPK & Mekanisme Rotasi',
    difficultyLabel: 'Sangat Sulit-HOTS',
    type: 'single-choice',
    subDiagramId: 'wheel-positions',
    subDiagramSpeech:
      'Sub-diagram roda tiga terbagi menjadi 12 sektor sama besar seperti muka jam. Posisi awal titik B berada di bagian paling bawah yaitu arah jam 6. Titik 1 berada di jam 8, titik 2 di jam 10, titik 3 di jam 12, titik 4 di jam 2, dan titik 5 di jam 4.',
    prompt:
      'Roda III terbagi menjadi 12 sektor yang sama besar seperti ditunjukkan gambar di bawah, dengan posisi awal titik B tepat di titik terbawah (arah jam 6). Jika perbandingan R₁ : R₃ = 5 : 3 dan roda I berputar 5 kali penuh, maka posisi akhir titik B pada roda III berada di ....',
    options: [
      { key: 'A', label: 'Titik 1' },
      { key: 'B', label: 'Titik 2' },
      { key: 'C', label: 'Titik 3' },
      { key: 'D', label: 'Titik 4' },
      { key: 'E', label: 'Titik 5' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.8, b: 1.5, c: 0.16 },
    discussion: {
      correctExplanation:
        'Roda III berputar n₃ = (5/3) × 5 = 25/3 = 8⅓ putaran. Karena lokomotif bergerak ke kanan, roda berputar searah jarum jam (CW). Tambahan ⅓ putaran = 4 sektor dari jam 6 membawa titik B ke jam 10 (Titik 2).',
      keyInfo: [
        'R₁ : R₃ = 5 : 3 dan n₁ = 5 putaran.',
        'Lokomotif bergerak ke KANAN → roda berputar SEARAH jarum jam.',
        'Lingkaran terbagi 12 sektor (1 sektor = 30°, ⅓ putaran = 4 sektor).',
      ],
      concept: 'Aritmetika sudut / pecahan putaran dan arah rotasi menggelinding ke kanan.',
      formalSteps: [
        'Hitung banyak putaran roda III: n₃ = (R₁ / R₃) × n₁ = (5 / 3) × 5 = 25 / 3 = 8⅓ putaran.',
        'Delapan putaran penuh mengembalikan titik B tepat ke titik awal (arah jam 6).',
        'Sisa putaran adalah ⅓ putaran = ⅓ × 12 sektor = 4 sektor (120°).',
        'Karena lokomotif bergerak ke kanan di atas rel, bagian atas roda bergerak maju ke kanan → putaran SEARAH jarum jam.',
        'Hitung 4 sektor searah jarum jam dari jam 6: 6 → 7 → 8 → 9 → 10 (Titik 2).',
      ],
      whyCorrect:
        'Kombinasi besar pecahan putaran (+4 sektor) dan arah gerak kanan (searah jarum jam) secara pasti memetakan titik B tepat ke Titik 2 pada posisi jam 10.',
      distractorAnalysis: [
        { option: 'A', reason: 'Titik 1 berada di jam 8 (hanya berputar ⅙ putaran = 2 sektor CW).' },
        { option: 'C', reason: 'Titik 3 berada di jam 12 (berputar ½ putaran = 6 sektor).' },
        { option: 'D', reason: 'Jebakan arah! Titik 4 berada di jam 2 (memutar ⅓ putaran BERLAWANAN arah jarum jam!).' },
        { option: 'E', reason: 'Titik 5 berada di jam 4 (berputar ⅚ putaran CW atau ⅙ CCW).' },
      ],
      quickTrick:
        'Abai angka bulat 8 pada 25/3 = 8⅓. Ingat: "Jalan ke kanan = jam berjalan maju". Dari jam 6 tambah ⅓×12 = 4 → jam 10 (Titik 2)!',
      gacorTips:
        'Jangan lupa memvisualisasikan roda menggelinding ke kanan: bagian atas bergerak ke kanan, bagian bawah mendorong ke belakang → selalu SEARAH jarum jam.',
    },
  },

  // ==================== TEKS 5 (SOAL 17-20) ====================
  {
    id: 17,
    groupId: 'teks-5',
    topic: 'Geometri Bidang, Optimasi & Teori Bilangan (FPB)',
    difficultyLabel: 'Sedang-HOTS',
    type: 'single-choice',
    prompt:
      'Dengan menggunakan ubin 50 cm × 50 cm yang dipasang secara optimal, luas minimal daerah lantai gudang yang TIDAK tertutup oleh ubin utuh (harus memakai potongan ubin) adalah ....',
    options: [
      { key: 'A', label: '2,88 m²' },
      { key: 'B', label: '3,60 m²' },
      { key: 'C', label: '4,08 m²' },
      { key: 'D', label: '4,48 m²' },
      { key: 'E', label: '4,80 m²' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.45, b: 0.35, c: 0.2 },
    discussion: {
      correctExplanation:
        'Pada lantai 840 cm × 720 cm, ubin utuh 50×50 cm muat sebanyak 16 × 14 = 224 ubin (luas 56,00 m²). Luas total lantai 60,48 m², sehingga luas sisa yang butuh potongan ubin adalah 60,48 − 56,00 = 4,48 m².',
      keyInfo: [
        'Ukuran lantai: 8,4 m × 7,2 m = 840 cm × 720 cm (luas = 60,48 m²).',
        'Ukuran ubin: 50 cm × 50 cm = 0,25 m².',
      ],
      concept: 'Pemetaan kisi (floor division) pada pengubinan persegi panjang.',
      formalSteps: [
        'Banyak ubin utuh sepanjang 840 cm: ⌊840 ÷ 50⌋ = 16 ubin (terpakai 800 cm, sisa lebar 40 cm).',
        'Banyak ubin utuh sepanjang 720 cm: ⌊720 ÷ 50⌋ = 14 ubin (terpakai 700 cm, sisa lebar 20 cm).',
        'Total ubin utuh = 16 × 14 = 224 ubin.',
        'Luas lantai tertutup ubin utuh = 224 × 0,25 m² = 56,00 m².',
        'Luas daerah yang tidak tertutup ubin utuh = 60,48 − 56,00 = 4,48 m².',
      ],
      whyCorrect:
        'Bisa dicek ulang dari luas dua jalur tepi dan sudut: (0,4 × 7,0) + (8,0 × 0,2) + (0,4 × 0,2) = 2,80 + 1,60 + 0,08 = 4,48 m².',
      distractorAnalysis: [
        { option: 'A', reason: 'Hanya menghitung jalur tepi kanan ditambah sudut (2,80 + 0,08 = 2,88 m²).' },
        { option: 'B', reason: 'Salah mengira sisa kedua sisi masing-masing 20 cm atau 30 cm.' },
        { option: 'C', reason: 'Salah mengurangi 60,48 − 56,40.' },
        { option: 'E', reason: 'Kesalahan hitung perkalian 8,4 × 7,2 menjadi 60,80.' },
      ],
      quickTrick:
        'Hitung saja dari sisa! Kanan 0,4 × 7,2 = 2,88 m², atas 8,0 × 0,2 = 1,60 m² → 2,88 + 1,60 = 4,48 m²!',
      gacorTips:
        'Memecah daerah sisa menjadi satu jalur penuh (0,4×7,2) plus sisa strip atas (8,0×0,2) mengurangi risiko salah hitung area sudut.',
    },
  },
  {
    id: 18,
    groupId: 'teks-5',
    topic: 'Geometri Bidang, Optimasi & Teori Bilangan (FPB)',
    difficultyLabel: 'Sangat Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Dengan memperhatikan kebutuhan pemotongan fisik ubin (tanpa menyambung sisa potongan 10 cm) serta kemasan wajib isi 6 ubin per dus, biaya minimal yang diperlukan untuk membeli seluruh ubin adalah ....',
    options: [
      { key: 'A', label: 'Rp9.600.000,00' },
      { key: 'B', label: 'Rp9.840.000,00' },
      { key: 'C', label: 'Rp10.080.000,00' },
      { key: 'D', label: 'Rp10.320.000,00' },
      { key: 'E', label: 'Rp10.560.000,00' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.85, b: 1.6, c: 0.15 },
    discussion: {
      correctExplanation:
        'Ubin utuh butuh 224. Jalur tepi kanan (14 potong 40×50) butuh 14 ubin. Jalur tepi atas (16 potong 50×20) cukup 8 ubin (1 ubin menghasilkan 2 potong 50×20). Sudut 40×20 butuh 1 ubin. Total = 247 ubin → ⌈247/6⌉ = 42 dus × Rp240.000 = Rp10.080.000,00.',
      keyInfo: [
        'Sisa potongan 10 cm × 50 cm tidak boleh disambung ulang.',
        'Jual per dus isi 6 ubin seharga Rp240.000,00/dus.',
        'Perhatian jebakan: pendekatan luas murni memberi 242 ubin (41 dus = 246 ubin) — KURANG 1 ubin secara fisik!',
      ],
      concept: 'Optimasi pemotongan fisik (cutting stock 2D) dan fungsi pembulatan ke atas (ceiling).',
      formalSteps: [
        'Ubin utuh (area 800 × 700 cm): 16 × 14 = 224 ubin.',
        'Jalur kanan (14 bidang 40 cm × 50 cm): tiap ubin 50×50 hanya bisa menghasilkan 1 potong 40×50 (sisa 10×50) → butuh 14 ubin.',
        'Jalur atas (16 bidang 50 cm × 20 cm): tiap ubin 50×50 dapat dipotong menjadi 2 bidang 50×20 (sisa 10×50) → butuh 16 ÷ 2 = 8 ubin.',
        'Bidang sudut (40 cm × 20 cm): semua sisa potongan sebelumnya hanya selebar 10 cm (< 20 cm), sehingga wajib mengambil 1 ubin utuh baru.',
        'Total ubin fisik minimal = 224 + 14 + 8 + 1 = 247 ubin.',
        'Banyak dus minimal = ⌈247 ÷ 6⌉ = ⌈41,17⌉ = 42 dus.',
        'Biaya minimal = 42 × Rp240.000,00 = Rp10.080.000,00.',
      ],
      whyCorrect:
        'Soal ini menguji perbedaan krusial antara sekadar membagi luas (60,48 ÷ 0,25 = 241,92 → 242 ubin → 41 dus = 246 ubin) dengan kelayakan pemotongan nyata yang membutuhkan 247 ubin (42 dus).',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena hanya membeli 40 dus (240 ubin), kurang 7 ubin.' },
        { option: 'B', reason: 'Jebakan klasik! Menggunakan luas murni ⌈60,48 ÷ 0,25⌉ = 242 ubin → 41 dus (246 ubin). Secara fisik kurang 1 ubin!' },
        { option: 'D', reason: 'Salah menghitung jalur atas sebagai 16 ubin penuh (tanpa membelah 1 ubin menjadi 2 potong 50×20) → 255 ubin (43 dus).' },
        { option: 'E', reason: 'Terlalu besar (44 dus = 264 ubin).' },
      ],
      quickTrick:
        'Ingat prinsip efisiensi potong: 1 ubin 50×50 muat DUA strip 20 cm (2×20 = 40 ≤ 50), tapi hanya muat SATU strip 40 cm (2×40 = 80 > 50). Langsung jumlah: 224 + 14 + 8 + 1 = 247 → 42 dus!',
      gacorTips:
        'Pada soal SNBT bertema pengubinan nyata, SELALU cek apakah pendekatan luas dan pemotongan fisik menghasilkan jumlah kemasan yang berbeda.',
    },
  },
  {
    id: 19,
    groupId: 'teks-5',
    topic: 'Geometri Bidang, Optimasi & Teori Bilangan (FPB)',
    difficultyLabel: 'Sulit-HOTS',
    type: 'single-choice',
    prompt:
      'Sesuai aturan kecepatan pasang pada teks, total waktu yang diperlukan untuk menyelesaikan pemasangan seluruh lantai gudang tersebut (ubin utuh beserta seluruh bidang potongan tepi dan sudut) adalah ....',
    options: [
      { key: 'A', label: '202 menit' },
      { key: 'B', label: '140 menit' },
      { key: 'C', label: '151,2 menit' },
      { key: 'D', label: '186 menit' },
      { key: 'E', label: '200 menit' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.6, b: 0.9, c: 0.2 },
    discussion: {
      correctExplanation:
        'Luas ubin utuh adalah 56 m² → (56 / 4) × 10 = 140 menit. Jumlah bidang potongan yang harus dipasang adalah 14 (kanan) + 16 (atas) + 1 (sudut) = 31 potongan × 2 menit = 62 menit. Total = 140 + 62 = 202 menit.',
      keyInfo: [
        'Waktu ubin utuh = 10 menit per 4 m².',
        'Luas ubin utuh = 56 m².',
        'Tambahan waktu per bidang potongan yang dipasang = 2 menit.',
      ],
      concept: 'Pemodelan waktu kerja dua komponen (proporsional terhadap luas dan proporsional terhadap banyak potongan).',
      formalSteps: [
        'Waktu pasang 224 ubin utuh (luas 56 m²): (56 ÷ 4) × 10 = 14 × 10 = 140 menit.',
        'Hitung banyak bidang potongan ubin yang dipasang di lantai:',
        '• Tepi kanan (40×50 cm): 14 potongan.',
        '• Tepi atas (50×20 cm): 16 potongan.',
        '• Sudut (40×20 cm): 1 potongan.',
        'Total bidang potongan = 14 + 16 + 1 = 31 potongan.',
        'Waktu pasang potongan = 31 × 2 = 62 menit.',
        'Total waktu keseluruhan = 140 + 62 = 202 menit.',
      ],
      whyCorrect:
        'Meskipun jalur atas hanya menghabiskan 8 ubin utuh yang dibelah dua, pekerja tetap harus memasang dan menyesuaikan 16 bidang potongan terpisah di sepanjang tepi atas.',
      distractorAnalysis: [
        { option: 'B', reason: 'Salah karena hanya menghitung waktu ubin utuh (140 menit) tanpa waktu potongan.' },
        { option: 'C', reason: 'Salah karena menerapkan laju ubin utuh ke seluruh 60,48 m² (60,48 ÷ 4 × 10 = 151,2 menit).' },
        { option: 'D', reason: 'Jebakan tajam! Mengalikan 23 ubin utuh yang dipotong (bukan 31 bidang potongan yang dipasang) dengan 2 menit → 140 + 46 = 186 menit.' },
        { option: 'E', reason: 'Salah karena lupa menambahkan 1 bidang potongan di sudut (140 + 30×2 = 200 menit).' },
      ],
      quickTrick:
        '14 × 10 = 140. Bidang tepi = (16 + 14 + 1) = 31 → 31 × 2 = 62. Jumlah: 140 + 62 = 202 menit!',
      gacorTips:
        'Cermati satuan pada narasi: apakah biaya waktu dihitung per "ubin utuh yang dibeli" atau per "bidang potongan yang dipasang".',
    },
  },
  {
    id: 20,
    groupId: 'teks-5',
    topic: 'Geometri Bidang, Optimasi & Teori Bilangan (FPB)',
    difficultyLabel: 'Sulit-HOTS',
    type: 'matrix-choice',
    prompt:
      'Jika ukuran ubin diganti dengan ubin persegi baru, tentukan apakah masing-masing ukuran berikut dapat menutupi seluruh lantai gudang 8,4 m × 7,2 m secara rapat tanpa melakukan pemotongan sama sekali!',
    matrixConfig: {
      instruction: 'Klik pada kolom yang sesuai untuk tiap pernyataan berikut.',
      columns: ['Mungkin', 'Tidak Mungkin'],
      rows: [
        {
          id: 'row-24',
          statement: 'Ukuran ubin yang digunakan adalah 24 cm × 24 cm',
          correctValue: 'Mungkin',
        },
        {
          id: 'row-45',
          statement: 'Ukuran ubin yang digunakan adalah 45 cm × 45 cm',
          correctValue: 'Tidak Mungkin',
        },
        {
          id: 'row-60',
          statement: 'Ukuran ubin yang digunakan adalah 60 cm × 60 cm',
          correctValue: 'Mungkin',
        },
      ],
      optionMapping: {
        A: ['Mungkin', 'Mungkin', 'Mungkin'],
        B: ['Mungkin', 'Tidak Mungkin', 'Tidak Mungkin'],
        C: ['Tidak Mungkin', 'Mungkin', 'Mungkin'],
        D: ['Tidak Mungkin', 'Tidak Mungkin', 'Mungkin'],
        E: ['Mungkin', 'Tidak Mungkin', 'Mungkin'],
      },
    },
    options: [
      { key: 'A', label: 'Mungkin – Mungkin – Mungkin' },
      { key: 'B', label: 'Mungkin – Tidak Mungkin – Tidak Mungkin' },
      { key: 'C', label: 'Tidak Mungkin – Mungkin – Mungkin' },
      { key: 'D', label: 'Tidak Mungkin – Tidak Mungkin – Mungkin' },
      { key: 'E', label: 'Mungkin – Tidak Mungkin – Mungkin' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.55, b: 0.75, c: 0.18 },
    discussion: {
      correctExplanation:
        'Ubin s × s dapat menutup lantai 840 cm × 720 cm tanpa pemotongan jika dan hanya jika s membagi FPB(840, 720) = 120. Faktor dari 120 adalah 24 dan 60 (Mungkin), sedangkan 45 bukan faktor dari 120 (Tidak Mungkin).',
      keyInfo: [
        'Dimensi lantai dalam sentimeter: 840 cm × 720 cm.',
        'Syarat tanpa pemotongan: s harus habis membagi panjang (840) DAN lebar (720).',
        'FPB(840, 720) = 120 cm.',
      ],
      concept: 'Keterbagian bilangan dan Faktor Persekutuan Terbesar (FPB) pada pengubinan.',
      formalSteps: [
        'Faktorisasi prima dimensi lantai: 840 = 2³ × 3 × 5 × 7 dan 720 = 2⁴ × 3² × 5.',
        'FPB(840, 720) = 2³ × 3 × 5 = 120 cm.',
        'Uji 24 cm × 24 cm: 840 ÷ 24 = 35 (bulat) dan 720 ÷ 24 = 30 (bulat) → MUNGKIN.',
        'Uji 45 cm × 45 cm: 720 ÷ 45 = 16 (bulat), tetapi 840 ÷ 45 = 18,67 (TIDAK bulat!) → TIDAK MUNGKIN.',
        'Uji 60 cm × 60 cm: 840 ÷ 60 = 14 (bulat) dan 720 ÷ 60 = 12 (bulat) → MUNGKIN.',
        'Urutan kesimpulan: Mungkin – Tidak Mungkin – Mungkin (Pilihan E).',
      ],
      whyCorrect:
        'Sebuah persegi berukuran s × s wajib menjadi pembagi persekutuan kedua sisi persegi panjang, bukan hanya salah satu sisi maupun hanya luasnya.',
      distractorAnalysis: [
        { option: 'A', reason: 'Salah karena mengira 45 membagi 840 (terkecoh karena 45 habis membagi 720).' },
        { option: 'B', reason: 'Salah menolak ubin 60 cm yang jelas membagi 840 (14) dan 720 (12).' },
        { option: 'C', reason: 'Salah menolak 24 dan salah menerima 45.' },
        { option: 'D', reason: 'Salah menganggap 24 tidak membagi 840 (padahal 24 × 35 = 840).' },
      ],
      quickTrick:
        'Cari satu kali saja FPB(840, 720) = 120! Setelah itu uji cukup terhadap 120: 120÷24=5 (✓), 120÷45 tidak bulat (✗), 120÷60=2 (✓)!',
      gacorTips:
        'Ujian jebakan paling sering pada tabel ini adalah angka yang habis membagi salah satu sisi saja (di sini 45 membagi 720). Gunakan FPB agar terbebas dari jebakan tersebut.',
    },
  },
];

export const GROUP_MAP: Record<string, StimulusGroup> = Object.fromEntries(
  STIMULUS_GROUPS.map((g) => [g.id, g])
);

export const QUESTION_MAP: Record<number, QuestionItem> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);
