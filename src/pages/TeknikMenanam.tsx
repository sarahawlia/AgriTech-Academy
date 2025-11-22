import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Sprout } from "lucide-react";
import plantingImg from "@/assets/planting-techniques.jpg";

const TeknikMenanam = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Sprout className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Teknik Menanam</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Panduan lengkap berbagai teknik menanam modern untuk meningkatkan produktivitas pertanian Anda
          </p>
        </div>

        <img 
          src={plantingImg} 
          alt="Teknik Menanam"
          className="w-full h-[400px] object-cover rounded-xl mb-8 card-shadow"
        />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Persiapan Lahan</CardTitle>
            <CardDescription>Langkah awal yang menentukan keberhasilan pertanian</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">1. Pembersihan Lahan</h3>
              <p className="text-muted-foreground">
                Bersihkan lahan dari gulma, sisa tanaman sebelumnya, dan sampah organik. Pastikan area tanam bebas dari penghalang yang dapat mengganggu pertumbuhan tanaman.
              </p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-2">2. Pengukuran pH Tanah</h3>
              <p className="text-muted-foreground">
                Ukur pH tanah menggunakan alat pH meter atau kit sederhana. pH ideal untuk kebanyakan tanaman adalah 6.0-7.0. Jika pH terlalu asam, tambahkan kapur. Jika terlalu basa, gunakan belerang.
              </p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-2">3. Penggemburan Tanah</h3>
              <p className="text-muted-foreground">
                Gemburkan tanah sedalam 20-30 cm menggunakan cangkul atau traktor. Tanah yang gembur memudahkan akar tanaman berkembang dan meningkatkan sirkulasi udara.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Teknik Tanam Tradisional</CardTitle>
            <CardDescription>Metode klasik yang sudah terbukti efektif</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Tanam Langsung (Direct Seeding)</p>
                  <p className="text-sm text-muted-foreground">Benih ditanam langsung ke lahan tanpa melalui persemaian. Cocok untuk tanaman dengan biji besar seperti jagung dan kacang.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Sistem Tanam Pindah</p>
                  <p className="text-sm text-muted-foreground">Bibit disemai terlebih dahulu kemudian dipindah ke lahan utama. Metode ini umum untuk padi, cabai, dan tomat.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Tanam Monokultur</p>
                  <p className="text-sm text-muted-foreground">Satu jenis tanaman ditanam dalam satu lahan. Memudahkan perawatan namun rentan terhadap hama spesifik.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Tanam Tumpang Sari</p>
                  <p className="text-sm text-muted-foreground">Menanam beberapa jenis tanaman berbeda dalam satu lahan. Meningkatkan efisiensi lahan dan mengurangi risiko gagal panen.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Sistem Hidroponik</CardTitle>
            <CardDescription>Teknologi menanam tanpa tanah yang efisien</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Hidroponik adalah metode bercocok tanam menggunakan air yang diperkaya nutrisi tanpa menggunakan tanah sebagai media tanam. Sistem ini sangat cocok untuk lahan terbatas dan menghasilkan produk yang lebih bersih.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-secondary p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Sistem NFT (Nutrient Film Technique)</h4>
                <p className="text-sm text-muted-foreground">Larutan nutrisi mengalir tipis di dasar saluran tanaman. Cocok untuk sayuran daun seperti selada dan kangkung.</p>
              </div>
              <div className="bg-secondary p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Sistem Wick</h4>
                <p className="text-sm text-muted-foreground">Nutrisi diserap melalui sumbu. Sistem paling sederhana, cocok untuk pemula.</p>
              </div>
              <div className="bg-secondary p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Sistem DFT (Deep Flow Technique)</h4>
                <p className="text-sm text-muted-foreground">Akar tanaman terendam dalam larutan nutrisi. Cocok untuk tanaman buah seperti tomat.</p>
              </div>
              <div className="bg-secondary p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Sistem Aeroponik</h4>
                <p className="text-sm text-muted-foreground">Akar digantung dan disemprot nutrisi. Sistem paling efisien namun memerlukan perawatan intensif.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pertanian Organik</CardTitle>
            <CardDescription>Metode ramah lingkungan tanpa pestisida kimia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Pertanian organik adalah sistem produksi pertanian yang menghindari atau sebagian besar mengecualikan penggunaan pupuk sintetis, pestisida, dan zat pengatur tumbuh.
            </p>
            <div className="space-y-3">
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-1">Prinsip Kesehatan</h4>
                <p className="text-sm text-muted-foreground">Pertanian organik harus mempertahankan dan meningkatkan kesehatan tanah, tanaman, hewan, manusia dan planet sebagai satu kesatuan.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-1">Prinsip Ekologi</h4>
                <p className="text-sm text-muted-foreground">Bekerja dengan sistem dan siklus ekologi yang hidup, mencontoh dan mempertahankannya.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-1">Prinsip Keadilan</h4>
                <p className="text-sm text-muted-foreground">Membangun hubungan yang menjamin keadilan terkait dengan kesempatan hidup dan kesejahteraan bersama.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-1">Prinsip Perlindungan</h4>
                <p className="text-sm text-muted-foreground">Mengelola dengan cara yang berhati-hati dan bertanggung jawab untuk melindungi kesehatan dan kesejahteraan generasi sekarang dan mendatang serta lingkungan.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeknikMenanam;
