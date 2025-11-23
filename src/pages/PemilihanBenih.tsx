import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Leaf, CheckCircle2, AlertCircle } from "lucide-react";
import seedsImg from "@/assets/seeds-selection.jpg";

const PemilihanBenih = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Leaf className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Pemilihan Benih Unggul</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Panduan lengkap memilih benih berkualitas untuk hasil panen maksimal
          </p>
        </div>

        <img 
          src={seedsImg} 
          alt="Pemilihan Benih"
          className="w-full h-[400px] object-cover rounded-xl mb-8 card-shadow"
        />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Karakteristik Benih Unggul</CardTitle>
            <CardDescription>Ciri-ciri benih berkualitas tinggi yang perlu diperhatikan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Daya Kecambah Tinggi</p>
                  <p className="text-sm text-muted-foreground">Minimal 80% benih dapat berkecambah dengan baik</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Kemurnian Varietas</p>
                  <p className="text-sm text-muted-foreground">Benih murni tanpa campuran varietas lain</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Bebas Hama & Penyakit</p>
                  <p className="text-sm text-muted-foreground">Tidak membawa patogen atau hama</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Vigor Kuat</p>
                  <p className="text-sm text-muted-foreground">Pertumbuhan cepat dan seragam</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Ketahanan dan Adaptasi</CardTitle>
            <CardDescription>Memilih benih sesuai kondisi lingkungan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-3">Ketahanan Terhadap Hama dan Penyakit</h3>
              <p className="text-muted-foreground mb-4">
                Pilih varietas yang memiliki resistensi alami terhadap hama dan penyakit yang umum di daerah Anda. Ini akan mengurangi ketergantungan pada pestisida dan meningkatkan produktivitas.
              </p>
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-green-900">Tips Penting</p>
                    <p className="text-sm text-green-800 mt-1">
                      Konsultasikan dengan petani lokal atau penyuluh pertanian untuk mengetahui hama dan penyakit yang umum di wilayah Anda.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-3">Kesesuaian dengan Iklim</h3>
              <p className="text-muted-foreground mb-3">
                Setiap varietas benih memiliki persyaratan iklim yang berbeda. Pertimbangkan:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="text-muted-foreground">• Suhu optimum untuk pertumbuhan</li>
                <li className="text-muted-foreground">• Kebutuhan curah hujan</li>
                <li className="text-muted-foreground">• Toleransi terhadap kekeringan atau banjir</li>
                <li className="text-muted-foreground">• Ketinggian tempat yang sesuai</li>
              </ul>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-3">Estimasi Waktu Panen</h3>
              <p className="text-muted-foreground">
                Pilih varietas dengan umur panen yang sesuai dengan kebutuhan Anda. Varietas genjah (umur pendek) cocok untuk rotasi cepat, sementara varietas dalam (umur panjang) biasanya memberikan hasil lebih besar.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Tips Memilih dan Menyimpan Benih</CardTitle>
            <CardDescription>Panduan praktis untuk petani</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-3">Cara Memilih Benih di Toko</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">1. Periksa Label dan Kemasan</p>
                  <p className="text-sm text-muted-foreground">Pastikan kemasan utuh, ada label resmi, tanggal kadaluarsa, dan informasi varietas lengkap.</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">2. Beli dari Distributor Resmi</p>
                  <p className="text-sm text-muted-foreground">Pilih toko atau agen yang terdaftar dan memiliki reputasi baik.</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">3. Perhatikan Kondisi Fisik</p>
                  <p className="text-sm text-muted-foreground">Benih harus bersih, kering, tidak berubah warna, dan bebas dari serangga.</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">4. Test Kecambah Sederhana</p>
                  <p className="text-sm text-muted-foreground">Sebelum tanam massal, uji 10-20 benih untuk memastikan daya kecambahnya.</p>
                </div>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-3">Cara Penyimpanan yang Benar</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-secondary p-4 rounded-lg">
                  <p className="font-semibold mb-2">🌡️ Suhu Rendah</p>
                  <p className="text-sm text-muted-foreground">Simpan di tempat sejuk (15-20°C) dan kering</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <p className="font-semibold mb-2">💧 Kelembaban Terkontrol</p>
                  <p className="text-sm text-muted-foreground">Kelembaban relatif 30-40% untuk mencegah jamur</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <p className="font-semibold mb-2">🌑 Hindari Cahaya Langsung</p>
                  <p className="text-sm text-muted-foreground">Simpan dalam wadah kedap cahaya</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <p className="font-semibold mb-2">📦 Wadah Kedap Udara</p>
                  <p className="text-sm text-muted-foreground">Gunakan toples atau plastik rapat</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rekomendasi Benih dari Lembaga Terpercaya</CardTitle>
            <CardDescription>Sumber benih berkualitas di Indonesia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Balai Penelitian Tanaman Padi (Balitbangtan)</h4>
                <p className="text-sm text-muted-foreground mb-2">Menyediakan berbagai varietas unggul padi dengan sertifikasi resmi.</p>
                <p className="text-xs text-muted-foreground">Rekomendasi: Inpari 32, Inpari 42, Ciherang</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Balai Penelitian Tanaman Sayuran (Balitsa)</h4>
                <p className="text-sm text-muted-foreground mb-2">Spesialisasi benih sayuran unggul untuk berbagai iklim.</p>
                <p className="text-xs text-muted-foreground">Rekomendasi: Cabai Laris, Tomat Permata, Terong Yuvita</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">PT. BISI International</h4>
                <p className="text-sm text-muted-foreground mb-2">Produsen benih jagung dan sayuran hibrida berkualitas.</p>
                <p className="text-xs text-muted-foreground">Rekomendasi: BISI 18, BISI 222, NK 212</p>
              </div>
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">PT. East West Seed Indonesia (EWINDO)</h4>
                <p className="text-sm text-muted-foreground mb-2">Penyedia benih sayuran tropis berkualitas internasional.</p>
                <p className="text-xs text-muted-foreground">Rekomendasi: Kangkung Aroma, Sawi Hijau Tokyo</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PemilihanBenih;
