import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Droplets, Info } from "lucide-react";
import fertilizerImg from "@/assets/fertilization.jpg";

const Pemupukan = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Droplets className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Pemupukan</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Panduan lengkap teknik pemupukan untuk meningkatkan produktivitas tanaman
          </p>
        </div>

        <img 
          src={fertilizerImg} 
          alt="Pemupukan"
          className="w-full h-[400px] object-cover rounded-xl mb-8 card-shadow"
        />

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Jenis-Jenis Pupuk</CardTitle>
            <CardDescription>Kenali berbagai jenis pupuk dan fungsinya</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 text-primary">Pupuk Organik</h3>
              <p className="text-muted-foreground mb-3">
                Pupuk yang berasal dari bahan alami seperti sisa-sisa tanaman, kotoran hewan, atau hasil fermentasi. Ramah lingkungan dan memperbaiki struktur tanah.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk Kompos</h4>
                  <p className="text-sm text-muted-foreground">Hasil penguraian bahan organik, kaya unsur hara, meningkatkan kesuburan tanah</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk Kandang</h4>
                  <p className="text-sm text-muted-foreground">Dari kotoran ternak, mengandung N, P, K dan unsur mikro</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk Hijau</h4>
                  <p className="text-sm text-muted-foreground">Tanaman yang ditanam lalu dibajak untuk memperkaya tanah</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk Hayati</h4>
                  <p className="text-sm text-muted-foreground">Mengandung mikroorganisme menguntungkan untuk tanah</p>
                </div>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-3 text-accent">Pupuk Anorganik (Kimia)</h3>
              <p className="text-muted-foreground mb-3">
                Pupuk hasil proses industri dengan kandungan unsur hara tertentu. Memberikan hasil cepat dan dosis mudah diukur.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk Urea (N)</h4>
                  <p className="text-sm text-muted-foreground">Kandungan Nitrogen 46%, untuk pertumbuhan daun dan batang</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk TSP/SP-36 (P)</h4>
                  <p className="text-sm text-muted-foreground">Kandungan Fosfor tinggi, untuk pembentukan akar dan bunga</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk KCl (K)</h4>
                  <p className="text-sm text-muted-foreground">Kandungan Kalium 60%, untuk kualitas buah dan ketahanan</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pupuk NPK Majemuk</h4>
                  <p className="text-sm text-muted-foreground">Kombinasi N, P, K dalam satu pupuk, praktis dan efisien</p>
                </div>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-3">Pupuk Cair vs Pupuk Padat</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-border p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    Pupuk Cair
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Diserap lebih cepat oleh tanaman</li>
                    <li>• Dapat disemprotkan ke daun</li>
                    <li>• Dosis mudah diatur</li>
                    <li>• Cocok untuk hidroponik</li>
                  </ul>
                </div>
                <div className="border border-border p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <span className="text-amber-600">▣</span>
                    Pupuk Padat
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Efek lebih tahan lama</li>
                    <li>• Mudah disimpan dan diangkut</li>
                    <li>• Harga lebih ekonomis</li>
                    <li>• Cocok untuk tanaman lapangan</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Dosis dan Waktu Pemupukan</CardTitle>
            <CardDescription>Panduan aplikasi pupuk yang tepat</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-accent-foreground mb-2">Prinsip Dasar Pemupukan</p>
                  <p className="text-sm text-muted-foreground">
                    "4T" - Tepat Jenis, Tepat Dosis, Tepat Waktu, Tepat Cara. Mengikuti prinsip ini akan memaksimalkan efektivitas pupuk dan meminimalkan pemborosan.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Dosis Pupuk Berdasarkan Tanaman</h3>
              <div className="space-y-3">
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">🌾 Padi</h4>
                  <p className="text-sm text-muted-foreground">
                    <strong>Urea:</strong> 200-300 kg/ha | <strong>SP-36:</strong> 100 kg/ha | <strong>KCl:</strong> 75 kg/ha
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Waktu: 1/3 saat tanam, 1/3 umur 3 minggu, 1/3 umur 6 minggu</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">🌽 Jagung</h4>
                  <p className="text-sm text-muted-foreground">
                    <strong>Urea:</strong> 250-350 kg/ha | <strong>SP-36:</strong> 150 kg/ha | <strong>KCl:</strong> 100 kg/ha
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Waktu: Dasar saat tanam, susulan umur 3-4 minggu</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">🌶️ Cabai</h4>
                  <p className="text-sm text-muted-foreground">
                    <strong>Pupuk Kandang:</strong> 20 ton/ha | <strong>NPK 16-16-16:</strong> 600 kg/ha
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Waktu: Organik saat pengolahan tanah, NPK setiap 2 minggu sekali</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">🥬 Sayuran Daun</h4>
                  <p className="text-sm text-muted-foreground">
                    <strong>Urea:</strong> 100-150 kg/ha | <strong>Kompos:</strong> 10-15 ton/ha
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Waktu: Organik sebelum tanam, Urea 2 kali aplikasi interval 2 minggu</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold text-lg mb-3">Waktu Pemupukan yang Optimal</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">Pagi Hari (06.00 - 09.00)</p>
                  <p className="text-sm text-muted-foreground">Waktu terbaik untuk aplikasi pupuk cair, stomata terbuka optimal</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">Sore Hari (15.00 - 18.00)</p>
                  <p className="text-sm text-muted-foreground">Alternatif waktu aplikasi, hindari siang hari yang panas</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">Setelah Hujan atau Penyiraman</p>
                  <p className="text-sm text-muted-foreground">Tanah lembab membantu penyerapan pupuk lebih baik</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium">Hindari Cuaca Ekstrem</p>
                  <p className="text-sm text-muted-foreground">Jangan pupuk saat hujan deras atau kemarau panjang</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Kelebihan dan Kekurangan</CardTitle>
            <CardDescription>Perbandingan pupuk organik dan anorganik</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Pupuk Organik</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-sm mb-2 text-green-600">✓ Kelebihan:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Ramah lingkungan</li>
                      <li>• Memperbaiki struktur tanah</li>
                      <li>• Meningkatkan aktivitas mikroba</li>
                      <li>• Efek jangka panjang</li>
                      <li>• Tidak mencemari air tanah</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-sm mb-2 text-red-600">✗ Kekurangan:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Hasil lebih lambat</li>
                      <li>• Kandungan hara tidak pasti</li>
                      <li>• Butuh volume besar</li>
                      <li>• Sulit diangkut</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3 text-accent">Pupuk Anorganik</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-sm mb-2 text-green-600">✓ Kelebihan:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Efek cepat terlihat</li>
                      <li>• Kandungan hara pasti</li>
                      <li>• Dosis mudah diatur</li>
                      <li>• Praktis dan efisien</li>
                      <li>• Mudah didapat</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-sm mb-2 text-red-600">✗ Kekurangan:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• Dapat mencemari lingkungan</li>
                      <li>• Merusak struktur tanah jangka panjang</li>
                      <li>• Harga relatif mahal</li>
                      <li>• Risiko overdosis</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Jadwal Pemupukan</CardTitle>
            <CardDescription>Contoh jadwal pemupukan untuk tanaman padi</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-secondary">
                    <th className="border border-border p-3 text-left">Umur Tanaman</th>
                    <th className="border border-border p-3 text-left">Jenis Pupuk</th>
                    <th className="border border-border p-3 text-left">Dosis/Ha</th>
                    <th className="border border-border p-3 text-left">Cara Aplikasi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-border p-3">0-7 HST (Dasar)</td>
                    <td className="border border-border p-3">SP-36 + KCl</td>
                    <td className="border border-border p-3">100 kg + 75 kg</td>
                    <td className="border border-border p-3">Tabur merata saat pengolahan tanah</td>
                  </tr>
                  <tr className="bg-muted/50">
                    <td className="border border-border p-3">7-10 HST</td>
                    <td className="border border-border p-3">Urea</td>
                    <td className="border border-border p-3">100 kg (1/3 dosis)</td>
                    <td className="border border-border p-3">Tabur larikan di sekitar tanaman</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">21-25 HST</td>
                    <td className="border border-border p-3">Urea</td>
                    <td className="border border-border p-3">100 kg (1/3 dosis)</td>
                    <td className="border border-border p-3">Tabur larikan + kocor</td>
                  </tr>
                  <tr className="bg-muted/50">
                    <td className="border border-border p-3">40-45 HST</td>
                    <td className="border border-border p-3">Urea</td>
                    <td className="border border-border p-3">100 kg (1/3 dosis)</td>
                    <td className="border border-border p-3">Tabur larikan saat primordial</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              <strong>Catatan:</strong> HST = Hari Setelah Tanam. Sesuaikan dosis dengan kondisi tanah dan varietas padi yang ditanam. Lakukan uji tanah untuk rekomendasi lebih akurat.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Pemupukan;
