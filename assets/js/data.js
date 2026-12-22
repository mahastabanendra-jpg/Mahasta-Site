/* data */

const SITE = { name: "Mahasta Banendra", wa: "628216377129" };

const SOCIALS = [
  { name: "YouTube",  url: "https://youtube.com/@mahastab27",  color: "#d92d20" },
  { name: "TikTok",   url: "https://tiktok.com/@matxm_productionstudio",   color: "#0f172a" },
  { name: "Discord",  url: "https://discord.gg/GHmnfZ2nXn",        color: "#5865f2" },
  { name: "WhatsApp", url: "https://chat.whatsapp.com/HnplUXv63tP1BJTBJ8BI6E" + SITE.wa,        color: "#18a058" },
  { name: "Medium",   url: "https://medium.com/@mahastabanendra",       color: "#12202f" }
];

/* Proyek */

const PROJECTS = [
  
  { slug: "mochi-dasai", title: "Mochi Dasai", img: "assets/img/project-1.png",
    short: "Robot yang display di layar.",
    detail: "Mochi Dasai adalah modul tampilan mini berkarakter ekspresif yang dirancang untuk memberikan sentuhan visual hidup dan ramah pada proyek elektronik, meja kerja, atau perangkat DIY.",
    tags: ["Sensor", "Rangkaian analog"] },

  { slug: "monitor-daya", title: "BELUM TERSEDIA", img: "assets/img/BELUM TERSEDIA.png",
    short: "BELUM TERSEDIA, Stay Tuned yaa :]",
    detail: "BELUM TERSEDIA, Stay Tuned yaa :]",
    tags: ["Mikrokontroler", "Pengukuran"] },

  { slug: "charger-surya", title: "BELUM TERSEDIA", img: "assets/img/BELUM TERSEDIA.png",
    short: "BELUM TERSEDIA, Stay Tuned yaa :]",
    detail: "BELUM TERSEDIA, Stay Tuned yaa :]",
    tags: ["Energi surya", "Power supply"] }
];



const POSTS = [
  { id: "mochi-dasai", project: "mochi-dasai", cover: "assets/img/blog-1.png", title: "Cara mudah membuat Mochi Dasai atau Desk Buddy", date: "2026-12-20",
           body: ["<strong>Meja belajar atau meja kerja sering kali terasa monoton, terutama saat sedang mengerjakan tugas, belajar pemrograman, atau merakit proyek elektronika. Di sisi lain, banyak pemula di bidang maker dan elektronika yang ingin membuat perangkat interaktif kecil tanpa harus menulis seluruh kode animasi dan antarmuka dari nol.</strong>", "<strong>Proyek Mochi Dasai / Desk Buddy ini dibuat untuk menghadirkan pendamping meja mini yang interaktif, ringan, dan mudah dirakit. Dengan menggabungkan layar OLED berukuran kecil, sensor sentuh, dan buzzer, perangkat ini bisa menampilkan ekspresi visual sekaligus memberi respons saat disentuh atau mengeluarkan bunyi notifikasi sederhana. Pendekatan ini membantu proses belajar menjadi lebih menyenangkan sekaligus melatih ketelitian dalam menghubungkan komponen di breadboard dan menjalankan web installer.</strong>",
          
           "## Alat dan komponen",
           "Berikut komponen utama yang digunakan dalam pembuatan proyek ini beserta fungsi masing-masing:",
           "<strong>ESP32:</strong> Mikrokontroler utama yang berfungsi sebagai otak pemroses data, penerima input dari sensor sentuh, pengatur tampilan pada layar OLED, dan pengendali buzzer.",
           "<strong>Layar OLED (0,96 inch / 1,3 inch):</strong> Layar monokrom berdaya rendah untuk menampilkan ekspresi mata/wajah karakter Mochi Dasai atau informasi visual mini di meja.",
           "<strong>Touch sensor:</strong> Sensor sentuh kapasitif untuk mendeteksi sentuhan jari sebagai pemicu interaksi atau perubahan ekspresi/respons pada perangkat.",
           "<strong>Buzzer:</strong> Komponen audio untuk menghasilkan bunyi notifikasi atau efek suara sederhana saat perangkat diaktifkan atau disentuh.",
           "<strong>Breadboard dan kabel jumper:</strong> Digunakan untuk merakit prototipe sementara sebelum membuat versi final yang lebih permanen.",
           "## Perakitan rangkaian sesuai wiring diagram",
           "1. Persiapan area kerja dan komponen",
           "Sebelum mulai merangkai, siapkan meja yang rata, terang, dan bebas dari cairan atau benda logam yang bisa memicu korsleting. Periksa seluruh kabel jumper, breadboard, modul OLED (0,96 inci atau 1,3 inci), touch sensor, buzzer, dan papan ESP32. Pastikan kabel USB yang digunakan mendukung transfer data (bukan sekadar kabel pengisi daya) agar perangkat dapat terdeteksi saat proses flashing firmware.",
            
            "2. Rangkaian dasar",
            "Hubungkan ESP32 ke breadboard. Sambungkan pin SDA dan SCL dari modul OLED ke pin yang sesuai pada ESP32 (misalnya GPIO 21 untuk SDA dan GPIO 22 untuk SCL). Sambungkan touch sensor ke pin input digital (misalnya GPIO 4) dan buzzer ke pin output digital (misalnya GPIO 5). Pastikan semua sambungan aman dan tidak longgar.",
            "img:assets/img/diagram_esp32.png|Foto 1: Gambar wiring diagram ESP32 dengan modul OLED, touch sensor, dan buzzer",
            "1). Hubungkan jalur daya (VCC / 3V3 atau 5V sesuai spesifikasi modul) dan ground (GND) dari ESP32 ke jalur power rail atau pin masing-masing modul di breadboard.",
            "2). Sambungkan pin data dan clock layar OLED (umumnya jalur I2C seperti SDA dan SCL) ke pin yang sesuai pada wiring diagram.",
            "3). Sambungkan pin input touch sensor ke pin digital ESP32 yang telah ditentukan, dan sambungkan buzzer ke pin output digital lainnya.",
            "4). Pastikan semua sambungan aman dan tidak longgar. Gunakan kabel jumper berkualitas baik untuk menghindari masalah koneksi.",
           "Periksa kembali setiap ujung kabel jumper agar tertancap kuat dan tidak ada kabel yang saling bersentuhan atau tertukar antara jalur VCC dan GND.",

           "## Mengakses halaman firmware Smart Engineers",
           "Setelah rangkaian selesai di-wiring, buka aplikasi Instagram dan cari akun Smart Engineers dengan username smartengineerslab. Buka tautan yang tersedia di bagian bio profilnya, atau kunjungi langsung alamat halaman firmware berikut:",
           "https://smartengineers32.github.io/deskbuddy-firmware/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAacbW0kHkhJUoL5Xn-rjPTrkM73toKNxXU9JdbN4CRlSclP-LdHVKnPH1ItMBA_aem_nJTCuCvHidOhmU9oPAl06A",
            "salin teks diatas lalu masukkan ke url browsermu atau scan kode qr dibawah ini untuk membuka halaman web installer firmware Mochi Dasai / Desk Buddy.",
            "img:assets/img/qrcodemochidasai.png|Foto 2: Scan kode QR untuk membuka halaman web installer firmware Mochi Dasai / Desk Buddy",
        
            "## Mengisi spesifikasi/bahan dan menginstal firmware",
           "Di halaman Desk Buddy Firmware, sesuaikan pengaturan atau isian pilihan dengan spesifikasi maupun bahan yang kamu gunakan—seperti ukuran layar OLED (0,96 inch atau 1,3 inch) serta kelengkapan modul pendukung seperti touch sensor dan buzzer. Jika diminta memasukkan kode, gunakan kode DB01-8F29-41A7.",
           "img:assets/img/kode.png|Foto 3: Masukkan kode DB01-8F29-41A7 di halaman web installer firmware Mochi Dasai / Desk Buddy",
           "Setelah semua opsi sesuai dengan perangkatmu, hubungkan ESP32 ke komputer atau perangkat yang mendukung WebSerial menggunakan kabel data USB, lalu klik Install Firmware. Ikuti petunjuk pemilihan port dan proses instalasi di layar hingga selesai tanpa mencabut kabel di tengah proses",

           "## 5. Pengujian awal setelah instalasi",
           "Setelah firmware berhasil diinstal, lepaskan kabel USB dari ESP32 dan sambungkan kembali untuk menghidupkan perangkat. Periksa apakah layar OLED menampilkan ekspresi karakter Mochi Dasai sesuai dengan pengaturan yang telah dipilih. Sentuh sensor kapasitif untuk memastikan perangkat merespons dengan perubahan ekspresi atau bunyi dari buzzer.",
           "video:assets/img/1128.mp4|Video: demo Mochi Dasai saat dinyalakan",
           "Jika ada masalah seperti layar tidak menyala, ekspresi tidak berubah saat disentuh, atau bunyi buzzer tidak terdengar, periksa kembali sambungan kabel, pastikan firmware telah terinstal dengan benar, dan ulangi proses instalasi jika perlu.",
      
        
          "## Hasil dan pelajaran",
          "Setelah seluruh langkah perakitan dan instalasi firmware selesai, perangkat Mochi Dasai / Desk Buddy siap menampilkan ekspresi dan merespons interaksi langsung di atas meja. Penggunaan breadboard membuat proses uji coba terasa fleksibel karena setiap sambungan dapat dicek ulang dengan mudah, sementara web installer membantu mempercepat proses pemasangan firmware tanpa harus menyiapkan environment pemrograman yang rumit sejak awal.",
      ] },

  { id: "panel-surya", project: "panel-surya", cover: "assets/img/BELUM TERSEDIA.png", title: "BELUM TERSEDIA, Stay Tuned yaa :]", date: "-",
    body: [] },

  { id: "charger-surya", project: "charger-surya", cover: "assets/img/BELUM TERSEDIA.png", title: "BELUM TERSEDIA, Stay Tuned yaa :]", date: "BELUM TERSEDIA, Stay Tuned yaa :]",
    body: [] },

  { id: "belajar-elektro", project: "", cover: "assets/img/BELUM TERSEDIA.png", title: "BELUM TERSEDIA, Stay Tuned yaa :]", date: "BELUM TERSEDIA, Stay Tuned yaa :]",
    body: [] }
];

const EXPERIENCE = [
  { time: "Kebiasaan Awal", title: "Perkenalkan, nama saya Mahasta Banendra, siswa kelas XI TITL 1 di SMK.",
    text: "<strong>Jika diminta menuliskan hobi, saya mencantumkan <strong>membaca</strong>, bukan karena merasa paling rajin, melainkan karena aktivitas tersebut telah saya jalani secara bertahap sejak lama.</strong>" },
  { time: "Masa SD", title: "",
    text: "<strong>Pada masa SD, pengalaman belajar saya bermula dari hal-hal sederhana di bidang membaca maupun kelistrikan. Ketika bersekolah di sekolah swasta yang mewajibkan pembelian buku LKS secara mandiri, saya memilih membaca seluruh isi buku tersebut agar biaya yang dikeluarkan tidak sia-sia dan saya menjadi lebih paham. Di waktu yang sama, rasa ingin tahu saya terhadap barang elektronik muncul lewat kebiasaan membongkar mainan—bukan karena merasa pintar, melainkan karena ingin tahu isi di dalamnya serta alasan perangkat bisa menyala. Percobaan merangkai baterai, lampu kecil, dan motor sederhana memberikan kepuasan tersendiri ketika lampu menyala dan cara kerja dasar rangkaian menjadi jelas.</strong>" },
  { time: "Masa SMP", title: "",
    text: "<strong>Memasuki masa SMP, frekuensi membaca buku sempat menurun sehingga kebiasaan baik tersebut terasa memudar, dan dari situ saya menyadari bahwa kebiasaan perlu dijaga secara konsisten agar tidak hilang dengan sendirinya. Sementara itu, ketertarikan pada kelistrikan berlanjut melalui belajar membaca rangkaian, menyolder, serta membuat alat kelistrikan kecil untuk dipakai di rumah. Berbagai kegagalan seperti lampu tidak menyala, rangkaian terbalik, maupun hasil solder yang kurang rapi sering terjadi, namun melatih saya untuk memahami bahwa belajar tidak selalu langsung berhasil. Di sisi lain, sebagai pribadi yang cenderung introvert dan lebih nyaman berbicara dengan orang yang dikenal, tampil di depan kelas pada kelas IX sempat membuat saya sangat gugup, gemetar, dan malu, namun justru memunculkan dorongan untuk belajar berbicara di hadapan banyak orang.</strong>" },
  { time: "Masa SMK", title: "",
    text: "<strong>Di jenjang SMK, minat membaca saya kembali tumbuh pada kelas X melalui kanal sains Fajrul FX dan bukunya Membaca Semesta: Fisika di Sekitar Kita, lalu berlanjut di kelas XI melalui buku Pola Pikir Out Of The Box karya Hasna Wijayanti untuk mata pelajaran KIK; meski sempat malas dan berjalan lambat, menyelesaikannya mengajarkan bahwa berjalan pelan tidak masalah asal tuntas tanpa membandingkan diri dengan orang lain. Momen sosialisasi hari Jumat di mushola bersama Pak Andika—yang menjelaskan arus listrik dengan menumpahkan air minum botol Aqua serta menyampaikan gagasan latihan 10.000 jam yang saya telusuri berasal dari buku Outliers karya Malcolm Gladwell—membuka wawasan saya bahwa ilmu dari buku dapat dijelaskan agar mudah dipahami dan diingat. Pada bidang elektro, pembuatan prototipe dan alat kelistrikan semakin berkembang dari sensor hingga energi surya dengan perencanaan, pengujian, dan perbaikan berulang. Kemampuan komunikasi juga saya latih dengan menjadi moderator, membuat PPT sendiri agar belajar dua kali, berimprovisasi tanpa teks pada presentasi PAI dan Informatika serta mengisi kekosongan MPLS lalu berlatih di rumah, hingga mencalonkan diri sebagai ketua OSIS (paslon 04) bersama wakil dengan nilai CAKAP dan program Apresiasi Siswa. Pada hari kampanye setelah upacara Senin, rasa gemetar yang dulu ada telah berganti menjadi ketenangan dan semangat saat membuka acara dengan energi seperti Pak Andika serta berdialog langsung di lapangan; meski selisih 30 suara dari pemenang, pengalaman tersebut menjadi pembelajaran berharga hingga akhirnya saya mengemban amanah sebagai sekretaris OSIS yang mengurus pendataan dan proposal dengan pendekatan terstruktur layaknya seorang planner.</strong>" }
];

const VIDEOS = [
  { title: "Senyawa Project - Start Fresh (Unofficial Instrumental)", url: "https://youtu.be/xlX-sSfudr0?si=kBwZ2X0saL9hoMsX", thumb: "assets/img/video-1.webp", date: "2026-10-17" },
  { title: "The First Move of M.U.S", url: "https://youtu.be/YHyQ9HVT6z8?si=k5mFyEIjT2OYvMc_", thumb: "assets/img/video-2.webp", date: "2026-08-29" },
  { title: "Lirik Risalah Hati - Dewa 19, using Arduino", url: "https://youtu.be/HyG2cJxr6OA?si=ADGK-Swfu8cNYF46", thumb: "assets/img/video-3.webp", date: "2026-05-31" }
];


/* Playlist */
/* Lirik tersinkron (format LRC) untuk header kanan atas. Tulis atau tempel lirik di properti "lrc" milik lagu.
   Format tiap baris: [menit:detik.perseratus] teks. Contoh di bawah hanya template, bukan lirik asli lagunya.
   Lagu tanpa "lrc" menampilkan "Lirik belum ditambahkan". */
const LRC_HW = `[00:00.00] ♪
[00:03.35] Last night, all I think about is you
[00:06.33] Don't stop, baby, you can walk through
[00:09.32] Don't wanna, but I think about you
[00:12.24] You know that I'm never gonna lose
[00:15.41]
[00:30.02] Road shimmer wiggling the vision
[00:32.66] Heat, heat waves, I'm swimming in a mirror
[00:35.98] Road shimmer wiggling the vision
[00:38.64] Heat, heat waves, I'm swimming in
[00:40.87]
[00:41.82] Sometimes, all I think about is you
[00:44.89] Late nights in the middle of June
[00:47.89] Heat waves been faking me out
[00:50.81] Can't make you happier now
[00:53.67]
[00:53.77] Sometimes, all I think about is you
[00:56.78] Late nights in the middle of June
[00:59.71] Heat waves been faking me out
[01:02.72] Can't make you happier now
[01:05.49]
[01:05.67] Usually, I put something on TV
[01:08.62] So we never think about you and me
[01:11.62] But today, I see our reflections clearly in Hollywood
[01:16.04] Laying on the screen
[01:17.54] You just need a better life than this
[01:20.49] You need something I can never give
[01:23.45] Fake water all across the road
[01:26.47] It's gone, now the night has come, but
[01:29.09]
[01:29.39] Sometimes, all I think about is you
[01:32.45] Late nights in the middle of June
[01:35.41] Heat waves been faking me out
[01:38.35] Can't make you happier now
[01:40.91]
[01:40.91] You can't fight it, you can't breathe
[01:43.90] You say something so loving, but
[01:47.25] Now, I've got to let you go
[01:50.20] You'll be better off in someone new
[01:53.19] I don't wanna be alone
[01:56.17] You know it hurts me, too
[01:59.17] You look so broken when you cry
[02:02.13] One more, and then, I'll say goodbye
[02:04.79] 
[02:05.04] Sometimes, all I think about is you
[02:08.08] Late nights in the middle of June
[02:11.01] Heat waves been faking me out
[02:13.94] Can't make you happier now
[02:16.77] 
[02:16.93] Sometimes, all I think about is you
[02:19.90]  nights in the middle of June
[02:22.92]  waves been faking me out
[02:25.83] Can't make you happier now
[02:28.58]
[02:28.84] I just wonder what you're dreaming of
[02:31.77] When you sleep and smile so comfortable
[02:34.75] I just wish that I could give you that
[02:37.75] That look that's perfectly unsad
[02:40.66] 
[02:40.67] Sometimes, all I think about is you
[02:43.66] Late nights in the middle of June
[02:46.64] Heat waves been faking me out
[02:49.60] Heat waves been faking me out
[02:52.27] 
[02:55.48] Sometimes, all I think about is you
[02:58.51] Late nights in the middle of June
[03:01.51] Heat waves been faking me out
[03:04.45] Can't make you happier now
[03:07.24] 
[03:07.37] Sometimes, all I think about is you
[03:10.37] Late nights in the middle of June
[03:13.38] Heat waves been faking me out
[03:16.33] Can't make you happier now
[03:19.14] 
[03:19.32] Road shimmer wiggling the vision
[03:21.88] Heat, heat waves, I'm swimming in a mirror
[03:25.23] Road shimmer wiggling the vision
[03:27.84] Heat, heat waves, I'm swimming in a mirror`;

const LRC_WN = `[00:00.00] ♪
[00:13.78]Wonderful nothing
[00:17.01]You just want something nice
[00:20.32]You just want substance
[00:23.42]I just want to cut out both your eyes
[00:26.66]Wonderful nothing
[00:29.81]You just want something kind
[00:33.01]I want corruption
[00:36.22]I think I'm the devil in disguise
[00:39.49]Here's my state of mind:
[00:42.62]Give me destruction
[00:45.74]Tell me I'm scrumptious
[00:49.03]I'm a fucking delight
[00:53.50]
[01:17.33]I come back in with a one-two
[01:20.00]Sucker punch in the gut, here's a tissue
[01:22.75]Truth hurts when it points right at you
[01:25.05]Sit down now for some ground rules, thank you
[01:28.08]Don't talk, that's it, just one
[01:30.87]Do you think you can handle that much?
[01:33.50]I've just come back to life
[01:36.22]I'm here, I'm your little ray of sunshine
[01:38.89]
[01:38.89]Your party's so damn tired
[01:41.55]Kinkiness pretty light, and
[01:44.31]You're dressed up like a tiger
[01:46.61]But you're a fly stuck in my eye, and
[01:49.35]What's that face?
[01:51.05]Oh you got some scrapes, but I'll pile-drive you anyway
[01:54.41]And I hoped and I prayed
[01:57.28]I kept on thinking it'd all change one day
[02:00.47]Been a great gun fight
[02:02.24]You drew blood
[02:03.10]I set myself on fire
[02:05.19]But you've had your time
[02:07.96]Oh, you've had your time
[02:10.38]Mmm
[02:10.61]
[02:10.61]Who are you talking to?
[02:11.95]What your daddy do?
[02:13.23]Oh, you poor boo boo
[02:14.63]He's a lizard too
[02:16.01]Hit the mini mart
[02:17.27]Buy the bitter truth
[02:18.71]Get a few ball gags
[02:20.02]They're on three for two
[02:21.38]Buy a better mood
[02:22.74]Buy a point of view
[02:24.10]Yours went off in June
[02:25.44]1992
[02:26.75]Get some attitude
[02:28.19]Get some nuance too
[02:29.54]Get me solitude
[02:30.84]And a good excuse when
[02:32.69]
[02:32.85]I come back in with a one-two
[02:35.48]Sucker punch in the gut, here's a tissue
[02:38.24]Truth hurts when it points right at you
[02:40.57]Sit down now for some ground rules, thank you
[02:43.64]Don't talk, that's it, just one
[02:46.36]Do you think you can handle that much?
[02:49.06]I've just come back to life
[02:51.77]I'm here, I'm your little ray of sunshine
[02:54.44]
[03:05.58]Wonderful nothing
[03:08.23]I just want something wrong
[03:10.96]I want indulgence
[03:13.64]I just want to make it out alive
[03:16.33]Wonderful nothing
[03:18.95]I want you to bury me alive
[03:21.77]Put me in a dungeon
[03:24.09]I come back in with a one-two
[03:26.75]
[03:26.81]I come back in with a one-two
[03:29.41]Sucker punch in the gut, here's a tissue
[03:32.12]Truth hurts when it points right at you
[03:34.52]Sit down now for some ground rules, thank you
[03:37.54]Don't talk, that's it, just one
[03:40.29]Do you think you can handle that much?
[03:43.06]I've just come back to life
[03:45.69]I'm here, I'm your little ray of sunshine
[03:48.36]
[03:47.78]You got big ideas
[03:49.03]They're as shit as you
[03:50.42]Trying to self-combust
[03:51.69]Just for an excuse
[03:53.06]Say I might throw up
[03:54.41]Just to leave the room
[03:55.78]I'd say burn in hell
[03:57.06]But they'd hate you too
[03:58.64]
[03:58.82]In my mind I'm annotating you
[04:01.15]What is that you're wearing?
[04:02.56]Oh, it's too much booze
[04:03.86]Did your mum tell you close it when you chew?
[04:06.58]Now scuttle home
[04:07.93]Go and lick your wounds
[04:09.24]
[04:09.24]I'm a fly inside of your facial goop
[04:11.87]I'm a little hair sat inside your soup
[04:15.01]There's the rub
[04:15.98]Maybe I'm the fool
[04:17.32]I'm trying to stop
[04:18.62]But I still love you
[04:21.31] `;

const LRC_OY = `[00:00.00] ♪
[00:02.83] (Swaggy B on the beat)
[00:05.97] Aye, aye, aye (B-b-black Mayo)
[00:08.17]
[00:08.18] Oh yuh, oh yuh, oh yuh, oh yuh
[00:11.85] Let me get to know yuh
[00:13.38] Oh yuh, oh yuh, oh yuh, oh yuh
[00:16.00] Let me get to know yuh
[00:17.61] Oh yuh, oh yuh, oh yuh, oh yuh
[00:20.24] Let me get to know yuh
[00:21.88] Oh yuh, oh yuh, oh yuh, oh yuh
[00:24.44] Let me get to know yuh
[00:25.74]
[00:25.75] Shawty got a blade on her hip
[00:27.12] Said she claiming Squad 11
[00:28.19] But there's hollows in her clip
[00:29.27] **** swear they got the pressure
[00:30.33] Till my spirit pressure rip
[00:31.38] She was loyal for the night
[00:32.29] But in the mornin' I'ma dip
[00:33.43] I be chillin' in the crib
[00:34.44] A hundred bitches on the tip
[00:35.53] When I pop a Senzu bean
[00:36.59] A **** down to let it rip
[00:37.68] I just went to call my ****
[00:38.77] And it's back to takin' trips
[00:39.80] Pussy **** wanna flex
[00:40.78] Until I pull up with a clip
[00:41.78] I'm that ****
[00:42.67] 
[00:42.68] Blade up on me, feel like Master Splinter
[00:43.98] When yo momma hit my phone
[00:45.00] Just know I'm 'bout to get up in her
[00:46.16] I'm that **** in the boof
[00:47.12] Who is me? Bitch, is who you?
[00:48.22] Pussy ****, you a clown
[00:49.17] And all your **** follow too
[00:50.30] You is a goof
[00:51.12] Smokin' in the coupe
[00:52.13] Chillin' with yo' shawty 'cause I know just what it do
[00:54.21] Talkin' down on gang
[00:54.99] I send my goons to fuckin' shoot
[00:56.37] Pull up on ya momma
[00:57.15] And her pussy never loose
[00:58.48] Pull up on the block
[00:59.23] I got a choppa and and a noose
[01:00.59] Gave yo' ass the option
[01:01.40] But instead I'm finna choose
[01:02.76] Pull up with my sword, you know it's sharp
[01:03.94] I come at you
[01:04.83] Chillin' with the gang we comin' up we never lose
[01:06.73] Pussy ****, who is you?
[01:07.82] 
[01:08.26] Oh yuh, oh yuh, oh yuh
[01:10.93] Let me get to know yuh
[01:12.41] Oh yuh, oh yuh, oh yuh
[01:15.04] Let me get to know yuh
[01:16.60] Oh yuh, oh yuh, oh yuh
[01:19.36] Let me get to know yuh
[01:20.86] Oh yuh, oh yuh, oh yuh
[01:23.55] Let me get to know yuh
[01:24.90] 
[01:27.21] (Swaggy B on the beat)
[01:31.07] (B-b-black Mayo)`;

const LRC_SB = `[00:00.00] ♪
[00:16.31]I'm tryna put you in the worst mood, ah
[00:18.81]P1 cleaner than your church shoes, ah
[00:21.22]Milli' point two just to hurt you, ah
[00:23.89]All red Lamb' just to tease you, ah
[00:26.56]None of these toys on lease too, ah
[00:28.92]Made your whole year in a week too, yeah
[00:31.53]Main bitch outta your league too, ah
[00:34.25]Side bitch out of your league too, ah
[00:37.00]House so empty, need a centerpiece
[00:39.41]20 racks a table, cut from ebony
[00:42.24]Cut that ivory into skinny pieces
[00:44.30]Then she clean it with her face, man, I love my baby, ah
[00:47.24]You talking money, need a hearing aid
[00:49.82]You talking 'bout me, I don't see the shade
[00:52.47]Switch up my style, I take any lane
[00:54.61]I switch up my cup, I kill any pain
[00:58.61]
[01:01.03]Look what you've done
[01:03.81]
[01:06.12]I'm a motherfucking starboy
[01:11.43]Look what you've done
[01:14.27]
[01:16.51]I'm a motherfucking starboy
[01:18.05]Every day a nigga try to test me, ah
[01:20.68]Every day a nigga try to end me, ah
[01:23.00]Pull off in that Roadster SV, ah
[01:25.88]Pockets overweight, getting hefty, ah
[01:28.38]Coming for the king, that's a far cry, I
[01:31.25]I come alive in the fall time, I
[01:33.84]The competition, I don't really listen
[01:35.59]I'm in the blue Mulsanne bumping New Edition
[01:38.84]House so empty, need a centerpiece
[01:41.41]20 racks a table, cut from ebony
[01:43.89]Cut that ivory into skinny pieces
[01:46.15]Then she clean it with her face, man, I love my baby, ah
[01:49.02]You talking money, need a hearing aid
[01:51.62]You talking 'bout me, I don't see the shade
[01:54.24]Switch up my style, I take any lane
[01:56.58]I switch up my cup, I kill any pain
[02:00.52]
[02:02.84]Look what you've done
[02:05.62]
[02:08.18]I'm a motherfucking starboy
[02:11.61]
[02:13.64]Look what you've done
[02:18.34]I'm a motherfucking starboy
[02:20.59]Let a nigga brag Pitt
[02:21.99]Legend of the fall, took the year like a bandit
[02:24.55]Bought mama a crib and a brand-new wagon
[02:27.14]Now she hit the grocery shop looking lavish
[02:29.62]Star Trek roof in that Wraith of Khan
[02:32.13]Girls get loose when they hear this song
[02:34.76]A hundred on the dash, get me close to God
[02:36.96]We don't pray for love, we just pray for cars
[02:40.95]House so empty, need a centerpiece
[02:43.30]20 racks a table, cut from ebony
[02:46.26]Cut that ivory into skinny pieces
[02:48.00]Then she clean it with her face, man, I love my baby, ah
[02:51.29]You talking money, need a hearing aid
[02:53.66]You talking 'bout me, I don't see the shade
[02:56.18]Switch up my style, I take any lane
[02:58.47]I switch up my cup, I kill any pain
[03:02.38]
[03:05.12]Look what you've done
[03:07.89]
[03:10.02]I'm a motherfucking starboy
[03:13.42]
[03:15.47]Look what you've done
[03:18.42]
[03:20.46]I'm a motherfucking starboy
[03:25.54]Look what you've done
[03:28.62]
[03:30.66]I'm a motherfucking starboy
[03:35.91]Look what you've done
[03:41.06]I'm a motherfucking starboy`;

const LRC_TTP = `[00:00.00] ♪
[00:29.90]I'm feeling rough, I'm feeling raw, I'm in the prime of my life
[00:39.31]Let's make some music, make some money, find some models for wives
[00:48.87]I'll move to Paris, shoot some heroin, and fuck with the stars
[00:58.31]You man the island and the cocaine and the elegant cars
[01:04.35] ♪
[01:07.50]This is our decision, to live fast and die young
[01:12.52]We've got the vision, now let's have some fun
[01:18.19] ♪
[01:26.63]Yeah, it's overwhelming
[01:28.63]But what else can we do?
[01:31.58]Get jobs in offices and wake up for the morning commute
[01:36.91] ♪
[01:45.84]Forget about our mothers and our friends
[01:52.41]We're fated to pretend
[01:58.54]To pretend
[02:01.98]We're fated to pretend
[02:08.08]To pretend
[02:10.37] ♪
[02:14.39]I'll miss the playgrounds and the animals and digging up worms
[02:23.92]I'll miss the comfort of my mother and the weight of the world
[02:33.42]I'll miss my sister, miss my father, miss my dog and my home
[02:42.37]Yeah, I'll miss the boredom and the freedom and the time spent alone
[02:48.09] ♪
[02:51.82]But there's really nothing
[02:54.42]Nothing we can do
[02:56.75]Love must be forgotten
[02:59.19]Life can always start up anew
[03:02.55] ♪
[03:10.80]The models will have children
[03:13.22]We'll get a divorce
[03:15.33]We'll find some more models
[03:18.20]Everything must run it's course
[03:22.13] ♪
[03:29.86]We'll choke on our vomit
[03:32.21]And that will be the end
[03:36.59]We were fated to pretend
[03:43.15]To pretend
[03:46.48]We're fated to pretend
[03:52.52]To pretend
[03:54.70] ♪
[03:56.62]I said a yeah, yeah, yeah
[04:02.13]Yeah, yeah, yeah
[04:06.82]Yeah, yeah, yeah
[04:11.50]Yeah, yeah, yeah
[04:14.32] `;

const LRC_POL = `[00:00.00] ♪
[00:01.82]I can't define
[00:05.09]When I look into your eyes
[00:13.58]It may be weird, but it feels like
[00:20.20]The time goes slow
[00:27.81]I can't define
[00:30.70]When I feel into your skin
[00:39.43]It may be strange, but I promise that
[00:46.19]It's the sweetest thing
[00:54.67]Maybe we can't talk
[00:58.82]But baby, we don't need it all
[01:05.53]Cuz maybe we just find ourselves
[01:12.15]In the peak of love
[01:19.51]No need a vow
[01:22.92]I can keep myself within
[01:31.24]Your deepest love, your comfort zone, even your bad day
[01:46.30]Maybe we can't talk
[01:50.84]But baby, we don't need it all
[01:57.23]Cuz maybe we just find ourselves
[02:03.97]In the peak of love
[02:25.51]You're my peak of love
[02:30.84]But I can't define
[02:34.32]When I look into your eyes
[02:42.73]It may be weird, but it feels like
[02:49.42]The time goes slow
[02:57.64]Maybe we can't talk
[03:02.29]But baby, we don't need it all
[03:08.81]Cuz maybe we just find ourselves
[03:15.19]In the peak of love
[03:23.69]If We going wrong
[03:28.55]Don't worry, it won't be so long
[03:34.85]Cuz baby, We will find our home
[03:41.39]In the peak of love
[03:50.04] `;

const LRC_MW = `[00:00.00] 
[00:06.25]And now, the end is near
[00:11.85]And so I face the final curtain
[00:18.84]My friend, I'll say it clear
[00:24.11]I'll state my case, of which I'm certain
[00:31.14]I've lived a life that's full
[00:37.00]I traveled each and every highway
[00:43.50]And more, much more than this
[00:48.90]I did it my way
[00:56.36]Regrets, I've had a few
[01:02.12]But then again, too few to mention
[01:08.99]I did what I had to do
[01:14.88]And saw it through without exemption
[01:21.48]I planned each charted course
[01:27.06]Each careful step along the byway
[01:34.19]And more, much more than this
[01:39.24]I did it my way
[01:45.70]Yes, there were times, I'm sure you knew
[01:52.53]When I bit off more than I could chew
[01:58.70]But through it all, when there was doubt
[02:05.24]I ate it up and spit it out
[02:11.20]I faced it all, and I stood tall
[02:17.75]And did it my way
[02:23.61]I've loved, I've laughed and cried
[02:30.01]I've had my fill, my share of losing
[02:37.02]And now, as tears subside
[02:42.74]I find it all so amusing
[02:49.50]To think I did all that
[02:55.69]And may I say, not in a shy way
[03:02.64]Oh, no, oh, no, not me
[03:08.52]I did it my way
[03:13.72]For what is a man, what has he got?
[03:20.88]If not himself, then he has naught
[03:26.56]To say the things he truly feels
[03:33.81]And not the words of one who kneels
[03:40.59]The record shows I took the blows
[03:47.17]And did it my way
[03:57.77]
[04:13.68]Yes, it was my way
[04:25.91] `;

const LRC_ISS = `[00:00.00] 
[00:06.49]You could never know what it's like
[00:12.60]Your blood, like winter, freezes just like ice
[00:19.38]And there's a cold and lonely light that shines from you
[00:26.08]You will wind up like
[00:27.97]The wreck you hide behind that mask you use
[00:34.36]
[00:35.09]And did you think this fool could never win?
[00:38.96]Well, look at me, I'm a-coming back again
[00:44.66]I got a taste of love in a simple way
[00:49.17]And if you need to know, while I'm still standing
[00:52.99]You just fade away
[00:56.39]
[00:57.33]And don't you know
[00:58.70]I'm still standing better than I ever did?
[01:06.23]Looking like a true survivor
[01:10.32]A-feelin' like a little kid
[01:15.01]And I'm still standing after all this time
[01:25.24]Picking up the pieces of my life
[01:29.57]Without you on my mind
[01:34.62]
[01:46.48]Once, I never could have hoped to win
[01:48.71]You starting down the road and leaving me again
[01:51.53]The threats you made were meant to cut me down
[01:54.02]And if our love was just a circus
[01:56.30]You could be a clown by now
[01:58.50]
[01:59.40]You know I'm still standing better than I ever did
[02:04.58]Looking like a true survivor, feeling like a little kid
[02:10.67]I'm still standing after all this time
[02:15.62]Picking up the pieces of my life without you on my mind
[02:20.94]I'm still standing (Yeah, yeah, yeah)
[02:26.35]I'm still standing (Yeah, yeah, yeah)
[02:31.97]I'm still standing (Yeah, yeah, yeah)
[02:37.41]I'm still standing (Yeah, yeah, yeah)
[02:41.56]
[02:56.28]And don't you know
[02:57.39]I'm still standing better than I ever did?
[03:02.09]A-lookin' like a true survivor, feeling like a little kid
[03:08.18]And I'm still standing after all this time
[03:13.14]Picking up the pieces of my life without you on my mind
[03:17.89]
[03:18.56]I'm still standing (Yeah, yeah, yeah)
[03:24.02]I'm still standing (Yeah, yeah, yeah)
[03:29.54]I'm still standing (Yeah, yeah, yeah)
[03:35.05]I'm still standing (Yeah, yeah, yeah)
[03:40.47]I'm still standing (Yeah, yeah, yeah)
[03:45.98]I'm still standing (Yeah, yeah, yeah)
[03:50.14] `;

const LRC_G = `[00:00.00] 
[00:12.43]Alright, come close
[00:17.94]Let me show you everything I know
[00:22.79]A jungle slang
[00:28.36]Spinnin' round my head, and I stare
[00:33.63]While my naked fool
[00:38.96]Fresh out of an icky, gooey womb
[00:43.87]A woozy youth
[00:49.42]Dopes upon her silky, smooth perfume
[00:53.79]
[00:54.68]Right, my little Pooh Bear, wanna take a chance?
[00:59.88]Wanna sip the smooth air, kick it in the sand?
[01:04.83]I'd say, "I told you so," but you just gonna cry
[01:10.33]You just wanna know those peanut butter vibes
[01:15.44]
[01:15.66]My, my simple sir, this ain't gonna work
[01:20.83]Mind my wicked words and tipsy-topsy slurs
[01:26.14]I can't take this place, no, I can't take this place
[01:31.41]I just wanna go where I can get some space
[01:37.01]
[01:36.62]Truth be told
[01:41.91]I've been there, I've done this all before
[01:46.82]I take your gloom
[01:52.02]I cut it up and puff it into plumes
[01:57.02]
[01:57.61]Right, my little Pooh Bear, wanna take a chance?
[02:02.94]Wanna sip the smooth air, kick it in the sand?
[02:07.92]I'd say, "I told you so," but you just gonna cry
[02:13.39]You just wanna know those peanut butter vibes
[02:18.50]
[02:18.66]My, my simple sir, this ain't gonna work
[02:23.87]Mind my wicked words and tipsy-topsy slurs
[02:29.11]I can't take this place, no, I can't take this place
[02:34.33]I just wanna go where I can get some space
[02:39.93]
[02:49.38]Hold my hand and float back to the summertime
[02:55.29]Tangled in the willows, now our tongues are tied
[03:00.53]How can I believe you? How can I be nice?
[03:05.81]Trippin' round the tree stumps in your summer smile
[03:11.54]
[03:21.55]Right, my little Pooh Bear, wanna take a chance?
[03:26.80]Wanna sip the smooth air, kick it in the sand?
[03:31.64]I'd say, "I told you so," but you just gonna cry
[03:37.25]You just wanna know those peanut butter vibes
[03:42.36]
[03:42.54]My, my simple sir, this ain't gonna work
[03:47.74]Mind my wicked words and tipsy-topsy slurs
[03:53.04]I can't take this place, no, I can't take this place
[03:58.28]I just wanna go where I can get some space
[04:04.40] `;


const TRACKS = [
  {title: "Heat Waves by Glass Animals", src: "assets/audio/Glass Animals - Heat Waves.mp3", cover: "https://i.scdn.co/image/ab67616d0000b273712701c5e263efc8726b1464", lrc: LRC_HW},
  {title: "Wonderful Nothing by Glass Animals", src: "assets/audio/Glass Animals Wonderful Nothing.mp3", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cd/57/49/cd574928-97af-234b-2099-539262e163ce/24UMGIM27646.rgb.jpg/3000x3000bb.webp", lrc: LRC_WN},
  {title: "Gooey by Glass Animals", src: "assets/audio/Glass Animals - Gooey (Official Lyric Video).mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7iHFmn-c2z1OpKGjtu543j29UeiKJpz6J31cgNQOG-lVIh8C-WWc8BYA&s=10", lrc: LRC_G},
  { title: "Oh Yuh by Kempachii", src: "assets/audio/Oh Yuh.mp3", cover: "https://i.scdn.co/image/ab67616d0000b2730336936f44b52bcb0afa72fa", lrc: LRC_OY },
  { title: "My Way (2008 Remastered) by Frank Sinatra", src: "assets/audio/My Way (2008 Remastered).mp3", cover: "https://i.ytimg.com/vi/qQzdAsjWGPg/maxresdefault.jpg", lrc: LRC_MW },
  { title: "Peak Of Love by Andi  Haqq", src: "assets/audio/Aldi Haqq - peak of love (Lyrics).mp3", cover: "https://static.promediateknologi.id/crop/218x29:1026x586/1200x0/webp/photo/p1/380/2025/04/24/Screenshot-2025-04-24-144537-3253923618.png", lrc: LRC_POL },
  { title: "I'm Still Standing by Taron Egerton", src: "assets/audio/I'm Still Standing (Extended) - Taron Egerton.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdf1IVaVDuK9TQnM1iIpvakKHU8yJPekg0uX-2aQRcQkDoEygXJaH5BLw&s=10", },
  { title: "Iqra' by Raim Laode", src: "assets/audio/Raim Laode - IQRO' (Official Lyric Video).mp3", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/da/83/87da8377-ecbc-b53f-9719-7fab3092fe80/3589989.jpg/800x800bb.jpg", },
  { title: "Starboy by The Weeknd", src: "assets/audio/Starboy.mp3", cover: "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452", lrc: LRC_SB },
  { title: "MGMT - Time to Pretend by MGMT", src: "assets/audio/Time-to-Pretend.mp3", cover: "https://i.scdn.co/image/ab67616d0000b2737addf1f64798c10d3bd6b27c", lrc: LRC_TTP },
  { title: "Cahaya Akan Datang by BRUTAL HC", src: "assets/audio/cahayaakandatang.mp3", cover: "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84478c7277dcd0c7b8d2146ca6" },
  { title: "Happy Life by mononaband", src: "assets/audio/happy_life.mp3", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShI0jmiAjpYGhwAlaURtjd1WYqK--R2OjUlrPnowavGQA4Lc1kf0pkiyWK&s=10" },
  { title: "Discord Checkpoint by Exyl", src: "assets/audio/Discord_Checkpoint.mp3", cover: "https://i.scdn.co/image/ab67616d0000b273873f0e4947b5a38011fd8c67" },
  { title: "Discord Checkpoint 2 by Exyl", src: "assets/audio/Discord_Checkpoint2.mp3", cover: "https://i.ytimg.com/vi/bvAxCa6gQ-E/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCvSPwU4F9q4rUBpouW-alVaU7dNg" },
  
];

/* Teks */
const HERO_MS = 5000;
const HERO = [
  { text: "Seorang pelajar yang mencintai Elektronika.", img: "assets/img/fotoguah.png", alt: "Foto Mahasta Banendra" },
  { text: "Creativity into Reality.", img: "assets/img/blog-1.png", alt: "Foto 2" },
  { text: "Hardwired to endure, programmed to adapt.", img: "assets/img/PROGRAM.png", alt: "Foto 3" },
  { text: "Build. Test. Improve.", img: "assets/img/LOMBA.png", alt: "Foto 4" },
  { text: "Turning curiosity into prototypes.", img: "assets/img/PANEL.jpg", alt: "Foto 5" }
];

/* Layar LCD 16x2 */
const LCD_QUOTES = [
  ["Percaya prosesmu", "dan terus coba!"],
  ["Gagal itu bagian", "dari belajar"],
  ["Satu rangkaian,", "satu mimpi baru"],
  ["Mulai dari kecil", "terus konsisten"],
  ["Rajin hari ini,", "hebat nanti!"],
  ["Eksperimen dulu,", "takut belakangan"]
];

/* Layar OLED 0,96 */
const OLED_LINES = [
  ["Haloo!"], ["Aku Mahasta", "Banendra"], ["Siswa SMK", "Kelas XI TITL"], ["Suka bikin", "prototype"],
  ["Arduino ESP32", "Raspberry Pi"], ["Mochi Dasai", "by Mahasta"], ["Yuk kolaborasi", "bareng aku!"], ["Salam kenal :)"]
];

/* Kunci counter pengunjung. */
const COUNTER_KEY = "mahastabanendra-site-visits";

/* Halaman "Website": 5 kotak contoh. Ganti title, desc, img, dan url. */
const WEBSITES = [
  { title: "Website Simulasi ABM", desc: "Soal simulasi ABM, Silahkan dicoba.", img: "assets/img/abm.png", url: "https://abmbymahasta.vercel.app" },
  { title: "Website Belajar KKTITL", desc: "Aku bikin ini malam sebelum ujian.", img: "assets/img/kktitl.png", url: "https://kktitlbymahasta.vercel.app" },
  { title: "Website Belajar PPAN", desc: "sarasa SKS ppan.", img: "assets/img/ppan.png", url: "https://ppanbymahasta.vercel.app" },
  { title: "Website Belajar PJOK", desc: "Materi PJOK.", img: "assets/img/pjok.png", url: "https://belajarpjok-eosin.vercel.app" },
  { title: "Website Belajar Mulok", desc: "Materi Mulok.", img: "assets/img/mulok.png", url: "https://websitemulok.vercel.app" }
];
