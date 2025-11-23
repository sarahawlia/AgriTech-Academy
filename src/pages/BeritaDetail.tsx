import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, ArrowLeft, Share2, BookmarkPlus } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ArticleDetail {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
}

const sampleArticles: { [key: number]: ArticleDetail } = {
  1: {
    id: 1,
    category: "Teknologi",
    title: "Inovasi Drone Pertanian Tingkatkan Efisiensi Penyemprotan Hingga 40%",
    excerpt: "Teknologi drone pertanian kini semakin terjangkau untuk petani kecil. Dengan kemampuan menyemprot hingga 10 hektar per hari, drone menjadi solusi efisien untuk pengelolaan lahan luas.",
    date: "15 November 2024",
    readTime: "5 menit",
    author: "Tim Redaksi AgriTech",
    tags: ["Drone", "Teknologi", "Efisiensi", "Penyemprotan"],
    content: `Teknologi drone pertanian telah mengalami perkembangan pesat dalam beberapa tahun terakhir. Kini, perangkat yang dulunya hanya bisa diakses oleh perusahaan besar, telah menjadi lebih terjangkau untuk petani kecil dan menengah.

## Keunggulan Drone Pertanian

Penggunaan drone dalam pertanian memberikan sejumlah keunggulan signifikan:

### 1. Efisiensi Waktu dan Tenaga
Drone mampu menyemprot hingga 10 hektar lahan dalam sehari, jauh lebih cepat dibandingkan metode manual yang hanya mampu mencakup 1-2 hektar. Ini menghemat waktu hingga 80% dan mengurangi kebutuhan tenaga kerja.

### 2. Presisi Penyemprotan
Teknologi GPS dan sensor canggih memungkinkan drone menyemprot dengan presisi tinggi. Setiap tanaman mendapat jumlah pestisida atau pupuk yang tepat, mengurangi pemborosan hingga 40%.

### 3. Keselamatan Operator
Operator tidak perlu berada di lahan yang sedang disemprot, mengurangi paparan langsung terhadap bahan kimia pertanian. Ini meningkatkan keselamatan kerja secara signifikan.

## Harga yang Semakin Terjangkau

Beberapa tahun lalu, drone pertanian dijual dengan harga puluhan hingga ratusan juta rupiah. Kini, model dasar bisa didapat dengan harga mulai dari 15-30 juta rupiah. Bahkan, beberapa daerah telah menyediakan program penyewaan drone dengan tarif per hektar yang terjangkau.

### Program Subsidi Pemerintah
Pemerintah melalui Kementerian Pertanian telah meluncurkan program subsidi pembelian drone pertanian untuk kelompok tani. Subsidi mencapai 50% dari harga pembelian, membuat teknologi ini semakin mudah diakses.

## Testimoni Petani

Pak Suryanto, petani padi dari Karawang, berbagi pengalamannya: "Sejak menggunakan drone, saya bisa menghemat biaya operasional hingga 30%. Penyemprotan lebih merata dan hasil panen meningkat 15% karena pengendalian hama yang lebih efektif."

## Tantangan dan Solusi

Meski menjanjikan, penggunaan drone pertanian masih menghadapi beberapa tantangan:

- **Keterampilan operator**: Diperlukan pelatihan khusus untuk mengoperasikan drone dengan baik
- **Regulasi**: Peraturan penggunaan drone masih berkembang di berbagai daerah
- **Perawatan**: Memerlukan pemeliharaan rutin dan suku cadang yang belum tersedia di semua daerah

Untuk mengatasi tantangan ini, berbagai lembaga pelatihan telah menawarkan sertifikasi operator drone pertanian. Pemerintah juga terus menyederhanakan regulasi untuk mendukung adopsi teknologi ini.

## Prospek Ke Depan

Pakar pertanian memprediksi bahwa dalam 5 tahun ke depan, penggunaan drone akan menjadi standar di sebagian besar lahan pertanian komersial di Indonesia. Teknologi ini tidak hanya meningkatkan efisiensi, tetapi juga mendukung pertanian berkelanjutan dengan penggunaan bahan kimia yang lebih terukur.

Inovasi terbaru yang sedang dikembangkan termasuk drone dengan kemampuan AI untuk mendeteksi penyakit tanaman secara otomatis dan drone yang dapat melakukan penyemaian benih secara presisi.`
  },
  2: {
    id: 2,
    category: "Kebijakan",
    title: "Pemerintah Luncurkan Subsidi Benih Unggul untuk Petani Padi",
    excerpt: "Kementerian Pertanian mengumumkan program subsidi benih unggul senilai Rp 2 triliun untuk meningkatkan produktivitas padi nasional di tahun 2024.",
    date: "12 November 2024",
    readTime: "4 menit",
    author: "Redaksi Kebijakan",
    tags: ["Subsidi", "Benih", "Pemerintah", "Padi"],
    content: `Kementerian Pertanian Republik Indonesia resmi mengumumkan peluncuran program subsidi benih unggul dengan total anggaran Rp 2 triliun untuk periode 2024-2025. Program ini merupakan bagian dari upaya pemerintah meningkatkan produktivitas padi nasional dan mencapai swasembada pangan.

## Detail Program Subsidi

### Cakupan Program
Program subsidi ini akan menjangkau 2 juta petani padi di seluruh Indonesia, dengan prioritas pada daerah sentra produksi padi seperti Jawa Barat, Jawa Tengah, Jawa Timur, Sulawesi Selatan, dan Sumatera Utara.

### Jenis Benih yang Disubsidi
Benih unggul yang mendapat subsidi antara lain:
- Inpari 32 (tahan wereng, umur 115 hari)
- Inpari 42 (tahan kekeringan, umur 110 hari)
- Inpari 48 (hasil tinggi, umur 120 hari)
- Varietas lokal adaptif sesuai kondisi daerah

### Mekanisme Penyaluran
Subsidi akan disalurkan melalui kelompok tani yang telah terdaftar di Dinas Pertanian setempat. Setiap kelompok tani akan menerima kuota benih sesuai luas lahan garapan anggotanya.

## Besaran Subsidi

Pemerintah memberikan subsidi hingga 60% dari harga benih di pasaran. Dengan subsidi ini, petani hanya perlu membayar sekitar Rp 4.000 per kilogram untuk benih unggul yang normalnya berharga Rp 10.000 per kilogram.

## Syarat dan Ketentuan

Untuk mendapatkan subsidi, petani harus:
1. Tergabung dalam kelompok tani yang terdaftar resmi
2. Memiliki lahan minimal 0.5 hektar
3. Bersedia mengikuti pendampingan teknis dari penyuluh pertanian
4. Melaporkan hasil panen untuk evaluasi program

## Dampak yang Diharapkan

Menteri Pertanian menyatakan bahwa program ini diharapkan dapat:
- Meningkatkan produktivitas padi nasional hingga 15%
- Mengurangi biaya produksi petani hingga 20%
- Mempercepat pencapaian swasembada pangan
- Meningkatkan kesejahteraan petani

## Cara Mendaftar

Petani yang tertarik mengikuti program ini dapat mendaftar melalui:
1. Kelompok tani di desa masing-masing
2. Dinas Pertanian kabupaten/kota
3. Portal online Kementerian Pertanian (simluhtan.pertanian.go.id)

Pendaftaran dibuka mulai Desember 2024 dan akan ditutup Februari 2025 untuk masa tanam pertama.

## Testimoni Pejabat

Dirjen Tanaman Pangan menyatakan: "Program ini adalah komitmen serius pemerintah untuk mendukung petani Indonesia. Dengan benih unggul yang berkualitas, kita yakin produktivitas akan meningkat signifikan."

Kepala Balai Penelitian Tanaman Padi menambahkan: "Benih yang disubsidi telah melalui uji multilokasi dan terbukti memberikan hasil 6-7 ton per hektar dengan pengelolaan yang baik."

## Monitoring dan Evaluasi

Pemerintah akan melakukan monitoring ketat terhadap penyaluran dan penggunaan benih subsidi. Tim pendamping dari penyuluh pertanian akan memantau perkembangan tanaman secara berkala dan memberikan dukungan teknis kepada petani.

Program ini merupakan investasi jangka panjang untuk ketahanan pangan nasional dan kesejahteraan petani Indonesia.`
  },
  3: {
    id: 3,
    category: "Pasar",
    title: "Harga Cabai Merah Naik 25% Jelang Akhir Tahun",
    excerpt: "Harga cabai merah keriting di pasar induk mengalami kenaikan signifikan akibat cuaca ekstrem yang mengurangi pasokan dari sentra produksi utama.",
    date: "10 November 2024",
    readTime: "3 menit",
    author: "Tim Analisis Pasar",
    tags: ["Harga", "Cabai", "Pasar", "Komoditas"],
    content: `Harga cabai merah keriting di pasar induk seluruh Indonesia mengalami lonjakan signifikan mencapai 25% dalam dua minggu terakhir. Harga yang semula berkisar Rp 40.000-45.000 per kilogram, kini menembus angka Rp 50.000-55.000 per kilogram di tingkat grosir.

## Faktor Penyebab Kenaikan

### 1. Cuaca Ekstrem
Curah hujan tinggi di sentra produksi cabai seperti Garut, Brebes, dan Lombok menyebabkan gagal panen dan penurunan kualitas cabai. Beberapa area mengalami banjir yang merusak tanaman cabai yang siap panen.

### 2. Berkurangnya Pasokan
Produksi cabai menurun hingga 30% dari periode normal. Sentra produksi utama melaporkan:
- Garut: Penurunan 35% akibat curah hujan tinggi
- Brebes: Penurunan 28% akibat serangan hama
- Lombok: Penurunan 25% akibat kekeringan sebelumnya

### 3. Peningkatan Permintaan
Menjelang akhir tahun dan musim libur, permintaan cabai meningkat untuk berbagai keperluan kuliner dan perayaan. Industri makanan juga meningkatkan stok menjelang periode puncak penjualan.

## Prediksi Harga

Analis pasar komoditas pertanian memprediksi harga cabai akan tetap tinggi hingga akhir Desember 2024. Penurunan harga diperkirakan baru terjadi pada Januari-Februari 2025 ketika musim panen dari beberapa sentra produksi dimulai.

## Dampak terhadap Konsumen

Kenaikan harga cabai berdampak pada:
- Inflasi bahan makanan naik 0.3%
- Harga makanan di warung dan restoran meningkat 5-10%
- Daya beli masyarakat untuk bumbu dapur tertekan

## Respons Pemerintah

Kementerian Perdagangan telah melakukan beberapa langkah mitigasi:
1. **Operasi Pasar**: Menyediakan cabai dengan harga Rp 45.000/kg di 50 titik pasar tradisional
2. **Impor Terbatas**: Mengizinkan impor 500 ton cabai kering untuk stabilisasi harga
3. **Cadangan Pangan**: Melepas stok cabai dari gudang penyangga pemerintah

## Tips untuk Petani dan Konsumen

### Untuk Petani:
- Manfaatkan momentum harga tinggi dengan memanen cabai yang sudah matang optimal
- Jaga kualitas cabai dengan penanganan pascapanen yang baik
- Pertimbangkan penanaman cabai untuk musim berikutnya

### Untuk Konsumen:
- Gunakan cabai kering atau cabai bubuk sebagai alternatif
- Beli cabai dalam jumlah cukup untuk seminggu, simpan di kulkas
- Manfaatkan program operasi pasar pemerintah

## Prospek Harga

Beberapa pengamat pasar optimis harga akan stabil kembali setelah panen raya Januari 2025. Namun, petani diimbau untuk tidak terlalu ekspansif menanam cabai secara serentak untuk menghindari anjloknya harga saat panen raya.

Badan Pusat Statistik mencatat harga cabai merah keriting rata-rata nasional per 8 November 2024 mencapai Rp 52.500 per kilogram, tertinggi dalam 6 bulan terakhir.

## Saran dari Ahli

"Volatilitas harga cabai adalah hal normal dalam siklus pertanian. Yang penting adalah petani memiliki akses informasi pasar yang baik dan konsumen dapat memanfaatkan program stabilisasi harga pemerintah," ujar Dr. Budi Santoso, pengamat ekonomi pertanian dari IPB University.`
  }
};

const BeritaDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [article, setArticle] = useState<ArticleDetail | null>(null);

  useEffect(() => {
    const articleId = parseInt(id || "0");
    const articleData = sampleArticles[articleId];
    
    if (articleData) {
      setArticle(articleData);
    }
  }, [id]);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Teknologi": "bg-blue-100 text-blue-700",
      "Kebijakan": "bg-purple-100 text-purple-700",
      "Pasar": "bg-green-100 text-green-700",
      "Inovasi": "bg-orange-100 text-orange-700",
      "Riset": "bg-pink-100 text-pink-700",
      "Ekspor": "bg-cyan-100 text-cyan-700"
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  const handleShare = () => {
    toast({
      title: "Link Disalin!",
      description: "Link artikel telah disalin ke clipboard.",
    });
  };

  const handleBookmark = () => {
    toast({
      title: "Tersimpan!",
      description: "Artikel telah disimpan ke daftar bacaan Anda.",
    });
  };

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Artikel Tidak Ditemukan</h1>
          <Button onClick={() => navigate("/berita")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Berita
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => navigate("/berita")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Berita
        </Button>

        {/* Article Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Badge className={getCategoryColor(article.category)}>
                {article.category}
              </Badge>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={handleBookmark}>
                  <BookmarkPlus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <CardTitle className="text-3xl md:text-4xl mb-4">{article.title}</CardTitle>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime} baca</span>
              </div>
              <span>•</span>
              <span>Oleh {article.author}</span>
            </div>

            <p className="text-lg text-muted-foreground italic border-l-4 border-primary pl-4">
              {article.excerpt}
            </p>
          </CardHeader>

          <Separator />

          <CardContent className="pt-8">
            <div className="prose prose-lg max-w-none">
              {article.content.split('\n\n').map((section, index) => {
                // Handle headings
                if (section.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold mt-10 mb-5 text-foreground border-b-2 border-primary/20 pb-2">
                      {section.replace('## ', '')}
                    </h2>
                  );
                }
                if (section.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl font-semibold mt-8 mb-4 text-foreground flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded"></span>
                      {section.replace('### ', '')}
                    </h3>
                  );
                }
                // Handle lists
                if (section.includes('\n- ')) {
                  const items = section.split('\n- ').filter(item => item.trim());
                  return (
                    <ul key={index} className="space-y-3 my-6">
                      {items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-foreground">
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                          <span className="leading-relaxed">
                            {item.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                // Handle paragraphs
                return (
                  <p key={index} className="mb-5 text-foreground/90 leading-relaxed text-base">
                    {section.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')}
                  </p>
                );
              })}
            </div>

            <Separator className="my-8" />

            {/* Tags */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-muted-foreground mb-3">Tag Artikel:</p>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag, i) => (
                  <Badge key={i} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Articles CTA */}
        <Card>
          <CardContent className="py-8 text-center">
            <h3 className="text-xl font-bold mb-4">Baca Berita Lainnya</h3>
            <p className="text-muted-foreground mb-6">
              Temukan lebih banyak berita terkini seputar pertanian dan agrikultur
            </p>
            <Button onClick={() => navigate("/berita")}>
              Lihat Semua Berita
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BeritaDetail;
