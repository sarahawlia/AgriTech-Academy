import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Bug, AlertTriangle, Leaf, Shield } from "lucide-react";
import pestImg from "@/assets/pest-control.jpg";

const PengendalianHama = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Bug className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Pengendalian Hama & Penyakit</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Panduan lengkap mengenali dan mengatasi hama serta penyakit tanaman
          </p>
        </div>

        <img 
          src={pestImg} 
          alt="Pengendalian Hama"
          className="w-full h-[400px] object-cover rounded-xl mb-8 card-shadow"
        />

        <Card className="mb-8 border-amber-200 bg-amber-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              Deteksi Dini adalah Kunci
            </CardTitle>
            <CardDescription>Kenali gejala awal serangan hama dan penyakit</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground">
              Pemantauan rutin sangat penting untuk mendeteksi serangan sejak dini. Lakukan inspeksi tanaman minimal 2 kali seminggu, terutama pada pagi hari saat hama masih aktif.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-semibold text-sm mb-1">Periksa Daun</p>
                <p className="text-xs text-muted-foreground">Cek bagian atas dan bawah daun</p>
              </div>
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-semibold text-sm mb-1">Amati Batang</p>
                <p className="text-xs text-muted-foreground">Perhatikan perubahan warna dan tekstur</p>
              </div>
              <div className="bg-white p-3 rounded-lg border">
                <p className="font-semibold text-sm mb-1">Cek Akar</p>
                <p className="text-xs text-muted-foreground">Pastikan tidak ada pembusukan</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Katalog Hama Utama</CardTitle>
            <CardDescription>Mengenal hama yang sering menyerang tanaman</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Bug className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Wereng Coklat (Nilaparvata lugens)</h3>
                    <p className="text-sm text-muted-foreground mb-2">Hama utama pada tanaman padi</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-medium">Ciri-ciri:</p>
                    <p className="text-muted-foreground">Serangga kecil berwarna coklat, menghisap cairan batang bagian bawah, menyebabkan tanaman menguning dan mengering (hopperburn)</p>
                  </div>
                  <div>
                    <p className="font-medium">Penyebab:</p>
                    <p className="text-muted-foreground">Populasi meningkat pada musim kemarau, penggunaan nitrogen berlebih, monokultur</p>
                  </div>
                  <div>
                    <p className="font-medium">Dampak:</p>
                    <p className="text-muted-foreground">Penurunan hasil 20-100%, dapat menularkan virus tungro</p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <Bug className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Ulat Grayak (Spodoptera litura)</h3>
                    <p className="text-sm text-muted-foreground mb-2">Menyerang berbagai jenis tanaman sayuran</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-medium">Ciri-ciri:</p>
                    <p className="text-muted-foreground">Ulat berwarna hijau-coklat dengan garis kuning di punggung, memakan daun hingga tinggal tulang daun</p>
                  </div>
                  <div>
                    <p className="font-medium">Penyebab:</p>
                    <p className="text-muted-foreground">Ngengat betina meletakkan telur berkelompok di bawah daun, cuaca lembab mendukung perkembangan</p>
                  </div>
                  <div>
                    <p className="font-medium">Dampak:</p>
                    <p className="text-muted-foreground">Kerusakan berat pada fase vegetatif, penurunan kualitas dan kuantitas hasil</p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <Bug className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Kutu Daun (Aphids)</h3>
                    <p className="text-sm text-muted-foreground mb-2">Hama penghisap cairan tanaman</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-medium">Ciri-ciri:</p>
                    <p className="text-muted-foreground">Serangga kecil hijau/hitam berkelompok di pucuk dan bawah daun, meninggalkan embun madu</p>
                  </div>
                  <div>
                    <p className="font-medium">Penyebab:</p>
                    <p className="text-muted-foreground">Berkembang cepat pada cuaca kering, tanaman lemah, nitrogen tinggi</p>
                  </div>
                  <div>
                    <p className="font-medium">Dampak:</p>
                    <p className="text-muted-foreground">Daun keriting, pertumbuhan terhambat, dapat menularkan virus</p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Bug className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Trips (Thrips)</h3>
                    <p className="text-sm text-muted-foreground mb-2">Hama kecil yang sulit terdeteksi</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-medium">Ciri-ciri:</p>
                    <p className="text-muted-foreground">Serangga sangat kecil (&lt;2mm), daun berbintik putih keperakan, bunga rontok</p>
                  </div>
                  <div>
                    <p className="font-medium">Penyebab:</p>
                    <p className="text-muted-foreground">Cuaca panas dan kering, tanaman stress, gulma sebagai inang alternatif</p>
                  </div>
                  <div>
                    <p className="font-medium">Dampak:</p>
                    <p className="text-muted-foreground">Penurunan fotosintesis, buah cacat, penularan virus</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Katalog Penyakit Tanaman</CardTitle>
            <CardDescription>Penyakit umum dan cara mengidentifikasinya</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="border rounded-lg p-4 bg-muted/30">
                <div className="flex items-start gap-3 mb-3">
                  <Leaf className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Blas (Blast Disease)</h3>
                    <p className="text-sm text-muted-foreground">Penyakit jamur pada padi</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Gejala:</strong> Bercak coklat berbentuk belah ketupat pada daun, leher malai patah, gabah hampa
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Pengendalian:</strong> Gunakan varietas tahan, atur jarak tanam, aplikasi fungisida sistemik
                </p>
              </div>

              <div className="border rounded-lg p-4 bg-muted/30">
                <div className="flex items-start gap-3 mb-3">
                  <Leaf className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Busuk Daun Bakteri</h3>
                    <p className="text-sm text-muted-foreground">Penyakit bakterial umum</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Gejala:</strong> Bercak basah pada daun, berkembang jadi coklat, berbau busuk
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Pengendalian:</strong> Sanitasi kebun, hindari luka mekanis, aplikasi bakterisida tembaga
                </p>
              </div>

              <div className="border rounded-lg p-4 bg-muted/30">
                <div className="flex items-start gap-3 mb-3">
                  <Leaf className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Layu Fusarium</h3>
                    <p className="text-sm text-muted-foreground">Penyakit jamur pada akar</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Gejala:</strong> Tanaman layu mendadak, daun menguning dari bawah, akar membusuk
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Pengendalian:</strong> Rotasi tanaman, drainase baik, aplikasi Trichoderma sp.
                </p>
              </div>

              <div className="border rounded-lg p-4 bg-muted/30">
                <div className="flex items-start gap-3 mb-3">
                  <Leaf className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Embun Tepung (Powdery Mildew)</h3>
                    <p className="text-sm text-muted-foreground">Penyakit jamur pada daun</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Gejala:</strong> Lapisan putih seperti tepung pada permukaan daun, pertumbuhan terhambat
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Pengendalian:</strong> Kurangi kelembaban, sirkulasi udara baik, semprot belerang
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-600" />
              Solusi Organik & Ramah Lingkungan
            </CardTitle>
            <CardDescription>Pengendalian alami tanpa pestisida kimia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3">Pestisida Nabati</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Ekstrak Daun Mimba</h4>
                  <p className="text-sm text-muted-foreground mb-2">Efektif untuk hama pengisap dan penggerek</p>
                  <p className="text-xs text-muted-foreground"><strong>Cara:</strong> 1 kg daun mimba + 10L air, rendam 24 jam, saring, semprot</p>
                </div>
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Larutan Bawang Putih</h4>
                  <p className="text-sm text-muted-foreground mb-2">Anti jamur dan bakteri alami</p>
                  <p className="text-xs text-muted-foreground"><strong>Cara:</strong> 500g bawang putih diblender + 10L air + sabun colek, semprot</p>
                </div>
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Ekstrak Tembakau</h4>
                  <p className="text-sm text-muted-foreground mb-2">Mengusir ulat dan kutu daun</p>
                  <p className="text-xs text-muted-foreground"><strong>Cara:</strong> 200g tembakau + 5L air, rendam 24 jam, saring, encerkan 1:5</p>
                </div>
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Larutan Cabai</h4>
                  <p className="text-sm text-muted-foreground mb-2">Repelan efektif untuk hama pemakan daun</p>
                  <p className="text-xs text-muted-foreground"><strong>Cara:</strong> 250g cabai rawit diblender + 2L air + detergen, aplikasikan</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold text-lg mb-3">Pengendalian Hayati</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                  <Shield className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Trichogramma sp.</p>
                    <p className="text-sm text-muted-foreground">Parasitoid telur hama lepidoptera, lepas 100.000 individu/ha setiap minggu</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                  <Shield className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Trichoderma harzianum</p>
                    <p className="text-sm text-muted-foreground">Jamur antagonis untuk penyakit tanah, aplikasi 200g/ha sebagai soil treatment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                  <Shield className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Bacillus thuringiensis</p>
                    <p className="text-sm text-muted-foreground">Bakteri pengendali ulat, semprot 2-4 ml/L air saat larva muda</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold text-lg mb-3">Teknik Budidaya Preventif</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="border-l-4 border-primary pl-3">
                  <p className="font-medium text-sm">Rotasi Tanaman</p>
                  <p className="text-xs text-muted-foreground">Ganti jenis tanaman tiap musim untuk memutus siklus hama</p>
                </div>
                <div className="border-l-4 border-primary pl-3">
                  <p className="font-medium text-sm">Sanitasi Kebun</p>
                  <p className="text-xs text-muted-foreground">Bersihkan gulma dan sisa tanaman yang jadi sarang hama</p>
                </div>
                <div className="border-l-4 border-primary pl-3">
                  <p className="font-medium text-sm">Perangkap Feromon</p>
                  <p className="text-xs text-muted-foreground">Monitoring populasi hama jantan dengan sex pheromone trap</p>
                </div>
                <div className="border-l-4 border-primary pl-3">
                  <p className="font-medium text-sm">Tanaman Perangkap</p>
                  <p className="text-xs text-muted-foreground">Tanam kenikir/bunga matahari di pinggir untuk mengalihkan hama</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Penggunaan Pestisida Kimia yang Aman
            </CardTitle>
            <CardDescription>Jika terpaksa menggunakan pestisida kimia, ikuti panduan ini</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
              <p className="font-semibold mb-2 text-orange-900">⚠️ Prinsip Penggunaan Pestisida yang Bijak</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Gunakan hanya jika metode organik tidak efektif</li>
                <li>• Pilih pestisida dengan toksisitas rendah dan spesifik target</li>
                <li>• Ikuti dosis anjuran pada label, jangan berlebihan</li>
                <li>• Perhatikan masa tunggu (preharvest interval) sebelum panen</li>
                <li>• Gunakan alat pelindung diri (masker, sarung tangan, baju lengan panjang)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Waktu Aplikasi yang Tepat</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-primary font-semibold">✓</span>
                  <p className="text-muted-foreground">Semprot pagi (06.00-09.00) atau sore (15.00-18.00) saat angin tenang</p>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-primary font-semibold">✓</span>
                  <p className="text-muted-foreground">Hindari semprot saat akan hujan atau angin kencang</p>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-primary font-semibold">✓</span>
                  <p className="text-muted-foreground">Aplikasi saat hama/penyakit masih stadium awal</p>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-primary font-semibold">✓</span>
                  <p className="text-muted-foreground">Rotasi bahan aktif untuk mencegah resistensi</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <p className="font-semibold mb-2 text-red-900">🚫 Jangan Lakukan Ini</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mencampur beberapa jenis pestisida tanpa pengetahuan</li>
                <li>• Menambah dosis melebihi anjuran</li>
                <li>• Membuang kemasan bekas pestisida sembarangan</li>
                <li>• Semprot dekat sumber air atau pemukiman</li>
                <li>• Abaikan label dan instruksi keamanan</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PengendalianHama;
