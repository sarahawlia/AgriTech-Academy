# AgriTech-Academy
Platform pembelajaran berbasis teknologi untuk pengembangan pertanian digital dan smart farming.

# 🚀 Ringkasan
AgriTech-Academy bertujuan untuk:
1. Meningkatkan kompetensi petani dan tenaga agrikultur dalam menggunakan teknologi digital seperti IoT, Big Data, dan AI dalam pertanian.
2. Menyediakan materi pembelajaran, modul interaktif, dan komunitas untuk transformasi pertanian ke arah smart farming.
3. Mendorong adopsi solusi pertanian yang efisien, berkelanjutan, dan ramah lingkungan.

# 🎯 Fitur Utama
1. Modul pembelajaran berbasis web menggunakan teknologi modern (lihat bagian Teknologi di bawah).
2. Dashboard interaktif untuk pelacakan kemajuan peserta.
3. Forum atau komunitas untuk tukar pengalaman dan best-practice.
4. Integrasi dengan data lapangan (sensor IoT) untuk simulasi smart farming (opsional, pengembangan lanjut).
5. Responsif dan mobile-friendly.

# 🛠 Teknologi yang Digunakan
- Frontend: React + TypeScrip
- Build tool: Vit
- Styling: Tailwind CS
- Komponen UI: shadcn‑ui
- Konfigurasi: tsconfig, vite.config, dll
- Manajemen dependensi: package.json, package-lock.json, atau bun.lockb (tergantung pilihan bundler)
Catatan: Repositori menunjukkan file bun.lockb, jadi mungkin juga menggunakan Bun sebagai runtime/dependensi. 
GitHub

# 🚧 Instalasi & Jalankan Lokal
1. Clone repositori:
   git clone https://github.com/sarahawlia/AgriTech-Academy.git
   cd AgriTech-Academy
2. Instal dependensi:
   npm install
   
   atau jika menggunakan Bun:
   bun install
   1. Jalankan server pengembangan:
      npm run dev
   2. Buka browser ke http://localhost:3000 (atau port yang muncul di terminal).
      Mulai edit dan kembangkan sesuai kebutuhan.

📦 Deploy
Setelah selesai pengembangan, jalankan build:
npm run build
Deploy hasil build ke hosting pilihan Anda (misalnya Vercel, Netlify, atau server sendiri).
Jika menggunakan domain khusus, hubungkan melalui pengaturan deploy sesuai provider.

# 🧩 Struktur Direktori
/public        → aset publik (gambar, iklan, dll)  
/src           → semua kode sumber aplikasi  
  ├─ components → komponen UI  
  ├─ pages      → halaman aplikasi  
  ├─ styles     → styling khusus  
.gitignore  
package.json  
bun.lockb / package-lock.json  
vite.config.ts  
tsconfig.json  

# 🧑‍💼 Siapa yang Cocok Menggunakan?
- Pelajar dan mahasiswa yang tertarik dengan agri-tech dan smart farming.
- Petani, penyuluh pertanian atau praktisi agrikultur yang ingin memperluas skill ke teknologi digital.
- Pengembang atau startup yang ingin membuat solusi pembelajaran pertanian berbasis teknologi.
- Institusi pendidikan atau organisasi sosial (seperti foundation) yang ingin mengadakan program pelatihan pertanian digital.
