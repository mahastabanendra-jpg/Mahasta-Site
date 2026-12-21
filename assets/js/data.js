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
const LRC_CONTOH = `[00:00.00] ♪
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
[00:13.78] Wonderful nothing
[00:17.01] You just want something nice
[00:20.32] You just want substance
[00:23.42] I just want to cut out both your eyes
[00:26.66] Wonderful nothing
[00:29.81] You just want something kind
[00:33.01] I want corruption
[00:36.22] I think I'm the devil in disguise
[00:39.49] Here's my state of mind:
[00:42.62] Give me destruction
[00:45.74] Tell me I'm scrumptious
[00:49.03] I'm a fucking delight
[00:53.50]
[01:17.33] I come back in with a one-two
[01:20.00] Sucker punch in the gut, here's a tissue
[01:22.75] Truth hurts when it points right at you
[01:25.05] Sit down now for some ground rules, thank you
[01:28.08] Don't talk, that's it, just one
[01:30.87] Do you think you can handle that much?
[01:33.50] I've just come back to life
[01:36.22] I'm here, I'm your little ray of sunshine
[01:38.89] 
[01:38.89] Your party's so damn tired
[01:41.55]  pretty light, and
[01:44.31] You're dressed up like a tiger
[01:46.61] But you're a fly stuck in my eye, and
[01:49.35] 's that face?
[01:51.05] Oh you got some scrapes, but I'll pile-drive you anyway
[01:54.41] And I hoped and I prayed
[01:57.28] I kept on thinking it'd all change one day
[02:00.47] Been a great gun fight
[02:02.24]   drew blood
[02:03.10] I set myself on fire
[02:05.19] But you've had your time
[02:07.96] Oh, you've had your time
[02:10.38] Mmm
[02:10.61]
[02:10.61] Who are you talking to?
[02:11.95] What your daddy do?
[02:13.23] Oh, you poor boo boo
[02:14.63] He's a lizard too
[02:16.01] Hit the mini mart
[02:17.27] Buy the bitter truth
[02:18.71] Get a few ball gags
[02:20.02] They're on three for two
[02:21.38] Buy a better mood
[02:22.74] Buy a point of view
[02:24.10] Yours went off in June
[02:25.44] 1992
[02:26.75] Get some attitude
[02:28.19] Get some nuance too
[02:29.54] Get me solitude
[02:30.84] And a good excuse when
[02:32.69] 
[02:32.85] I come back in with a one-two
[02:35.48] Sucker punch in the gut, here's a tissue
[02:38.24] Truth hurts when it points right at you
[02:40.57] Sit down now for some ground rules, thank you
[02:43.64] Don't talk, that's it, just one
[02:46.36] Do you think you can handle that much?
[02:49.06] I've just come back to life
[02:51.77] I'm here, I'm your little ray of sunshine
[02:54.44] 
[03:05.58] Wonderful nothing
[03:08.23] I just want something wrong
[03:10.96] I want indulgence
[03:13.64] I just want to make it out alive
[03:16.33] Wonderful nothing
[03:18.95] I want you to bury me alive
[03:21.77] Put me in a dungeon
[03:24.09] I come back in with a one-two
[03:26.75] 
[03:26.81] I come back in with a one-two
[03:29.41] Sucker punch in the gut, here's a tissue
[03:32.12] Truth hurts when it points right at you
[03:34.52] Sit down now for some ground rules, thank you
[03:37.54] Don't talk, that's it, just one
[03:40.29] Do you think you can handle that much?
[03:43.06] I've just come back to life
[03:45.69] I'm here, I'm your little ray of sunshine
[03:48.36] 
[03:47.78] You got big ideas
[03:49.03] They're as shit as you
[03:50.42] Trying to self-combust
[03:51.69] Just for an excuse
[03:53.06] Say I might throw up
[03:54.41] Just to leave the room
[03:55.78] I'd say burn in hell
[03:57.06] But they'd hate you too
[03:58.64] 
[03:58.82] In my mind I'm annotating you
[04:01.15] What is that you're wearing?
[04:02.56] Oh, it's too much booze
[04:03.86]  Did your mum tell you close it when you chew?
[04:06.58] Now scuttle home
[04:07.93] Go and lick your wounds
[04:09.24] 
[04:09.24] I'm a fly inside of your facial goop
[04:11.87] I'm a little hair sat inside your soup
[04:15.01] There's the rub
[04:15.98] Maybe I'm the fool
[04:17.32] I'm trying to stop
[04:18.62] But I still love you`;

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



const TRACKS = [
  {title: "Heat Waves by Glass Animals", src: "assets/audio/Glass Animals - Heat Waves.mp3", lrc: LRC_CONTOH},
  {title: "Wonderful Nothing by Glass Animals", src: "assets/audio/Glass Animals Wonderful Nothing.mp3", lrc: LRC_WN},
  { title: "Oh Yuh by Kempachii", src: "assets/audio/Oh Yuh.mp3", lrc: LRC_OY },
  { title: "Starboy by The Weeknd", src: "assets/audio/Starboy.mp3" },
  { title: "MGMT - Time to Pretend by MGMT", src: "assets/audio/Time-to-Pretend.mp3" },
  { title: "Cahaya Akan Datang by BRUTAL HC", src: "assets/audio/cahayaakandatang.mp3" },
  { title: "Happy Life by mononaband", src: "assets/audio/happy_life.mp3" },
  { title: "Discord Checkpoint by Exyl", src: "assets/audio/Discord_Checkpoint.mp3" },
  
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
  { title: "Website 1 (kosong)", desc: "Tulis deskripsi singkat tentang website ini di sini.", img: "assets/img/web-1.svg", url: "https://example.com" },
  { title: "Website 2 (kosong)", desc: "Tulis deskripsi singkat tentang website ini di sini.", img: "assets/img/web-2.svg", url: "https://example.com" },
  { title: "Website 3 (kosong)", desc: "Tulis deskripsi singkat tentang website ini di sini.", img: "assets/img/web-3.svg", url: "https://example.com" },
  { title: "Website 4 (kosong)", desc: "Tulis deskripsi singkat tentang website ini di sini.", img: "assets/img/web-4.svg", url: "https://example.com" },
  { title: "Website 5 (kosong)", desc: "Tulis deskripsi singkat tentang website ini di sini.", img: "assets/img/web-5.svg", url: "https://example.com" }
];
