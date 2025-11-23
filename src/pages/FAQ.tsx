import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { HelpCircle, Search } from "lucide-react";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    category: "Umum",
    question: "Apa itu AgriTech Academy?",
    answer: "AgriTech Academy adalah platform edukasi pertanian online yang menyediakan berbagai modul pembelajaran, berita terkini, dan forum diskusi untuk petani dan praktisi pertanian di Indonesia. Kami berkomitmen meningkatkan pengetahuan dan keterampilan pertanian modern."
  },
  {
    category: "Umum",
    question: "Apakah AgriTech Academy gratis?",
    answer: "Ya, semua konten edukasi di AgriTech Academy dapat diakses secara gratis. Kami percaya bahwa pendidikan pertanian berkualitas harus dapat diakses oleh semua petani Indonesia tanpa hambatan biaya."
  },
  {
    category: "Akun",
    question: "Bagaimana cara mendaftar akun?",
    answer: "Klik tombol 'Daftar' di pojok kanan atas halaman, kemudian isi formulir pendaftaran dengan nama lengkap, email, dan password. Setelah mendaftar, Anda dapat langsung mengakses semua fitur platform termasuk forum diskusi dan menyimpan artikel favorit."
  },
  {
    category: "Akun",
    question: "Saya lupa password, bagaimana cara reset?",
    answer: "Klik 'Lupa Password' di halaman login, masukkan email Anda, dan kami akan mengirimkan link reset password ke email tersebut. Periksa folder spam jika tidak menerima email dalam 5 menit."
  },
  {
    category: "Modul Edukasi",
    question: "Modul apa saja yang tersedia?",
    answer: "Kami menyediakan 4 modul utama: 1) Teknik Menanam (persiapan lahan, hidroponik, pertanian organik), 2) Pemilihan Benih Unggul (karakteristik, penyimpanan, rekomendasi), 3) Pemupukan (jenis pupuk, dosis, jadwal), dan 4) Pengendalian Hama & Penyakit (katalog hama, deteksi dini, solusi organik)."
  },
  {
    category: "Modul Edukasi",
    question: "Apakah modul dapat diunduh untuk dibaca offline?",
    answer: "Saat ini modul hanya dapat diakses online melalui website. Namun, kami sedang mengembangkan fitur download PDF yang akan segera diluncurkan dalam update mendatang."
  },
  {
    category: "Forum",
    question: "Bagaimana cara bertanya di forum?",
    answer: "Setelah login, kunjungi halaman Forum dan klik tombol 'Buat Topik Baru'. Isi judul pertanyaan, kategori yang sesuai, dan deskripsi detail masalah Anda. Komunitas petani kami akan membantu menjawab pertanyaan Anda."
  },
  {
    category: "Forum",
    question: "Apakah saya bisa menghapus postingan saya di forum?",
    answer: "Ya, Anda dapat mengedit atau menghapus postingan Anda sendiri melalui menu di postingan. Namun, setelah ada komentar dari pengguna lain, postingan hanya dapat diedit dengan catatan perubahan untuk transparansi diskusi."
  },
  {
    category: "Berita",
    question: "Seberapa sering berita diperbarui?",
    answer: "Berita pertanian kami diperbarui setiap hari dengan informasi terkini seputar teknologi pertanian, kebijakan pemerintah, harga pasar komoditas, dan inovasi agrikultur. Anda dapat berlangganan newsletter untuk mendapat notifikasi berita terbaru."
  },
  {
    category: "Berita",
    question: "Dari mana sumber berita AgriTech Academy?",
    answer: "Berita kami bersumber dari berbagai media kredibel, press release resmi Kementerian Pertanian, riset institusi pertanian terpercaya, dan liputan langsung tim redaksi kami. Semua berita telah melalui verifikasi fakta sebelum dipublikasikan."
  },
  {
    category: "Teknis",
    question: "Browser apa yang didukung?",
    answer: "AgriTech Academy dapat diakses melalui semua browser modern seperti Google Chrome, Mozilla Firefox, Safari, dan Microsoft Edge versi terbaru. Untuk pengalaman terbaik, kami merekomendasikan menggunakan Chrome atau Firefox."
  },
  {
    category: "Teknis",
    question: "Apakah ada aplikasi mobile?",
    answer: "Saat ini AgriTech Academy belum memiliki aplikasi mobile khusus, tetapi website kami fully responsive dan dapat diakses dengan nyaman melalui smartphone. Aplikasi mobile Android dan iOS sedang dalam tahap pengembangan dan akan diluncurkan tahun 2025."
  },
  {
    category: "Kontak",
    question: "Bagaimana cara menghubungi tim support?",
    answer: "Anda dapat menghubungi kami melalui: 1) Formulir kontak di halaman Kontak, 2) Email: info@agritechacademy.id, 3) WhatsApp: +62 812-3456-7890. Tim kami merespons dalam 1-2 hari kerja."
  },
  {
    category: "Kontak",
    question: "Apakah saya bisa berkonsultasi langsung dengan ahli pertanian?",
    answer: "Ya, kami memiliki program konsultasi dengan ahli pertanian yang dapat dijadwalkan melalui halaman Kontak. Konsultasi tersedia via video call atau chat. Untuk topik spesifik, Anda juga bisa bertanya di Forum dan mendapat jawaban dari komunitas ahli kami."
  }
];

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = ["Semua", ...Array.from(new Set(faqData.map(faq => faq.category)))];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Semua" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedFAQs = filteredFAQs.reduce((acc, faq) => {
    if (!acc[faq.category]) {
      acc[faq.category] = [];
    }
    acc[faq.category].push(faq);
    return acc;
  }, {} as { [key: string]: FAQItem[] });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Pertanyaan yang Sering Diajukan
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Temukan jawaban untuk pertanyaan umum seputar AgriTech Academy
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cari pertanyaan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-6 text-base"
              />
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        {Object.keys(groupedFAQs).length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Tidak ada pertanyaan yang cocok dengan pencarian Anda.</p>
            </CardContent>
          </Card>
        ) : (
          Object.keys(groupedFAQs).map((category) => (
            <Card key={category} className="mb-6">
              <CardHeader>
                <CardTitle className="text-xl">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {groupedFAQs[category].map((faq, index) => (
                    <AccordionItem key={index} value={`item-${category}-${index}`}>
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-medium">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))
        )}

        {/* Contact CTA */}
        <Card className="mt-12 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="py-8 text-center">
            <h3 className="text-2xl font-bold mb-3">Tidak Menemukan Jawaban?</h3>
            <p className="text-muted-foreground mb-6">
              Tim kami siap membantu menjawab pertanyaan Anda
            </p>
            <a href="/kontak">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                Hubungi Kami
              </button>
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQ;
