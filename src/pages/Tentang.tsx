import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, Zap, Heart } from "lucide-react";

const Tentang = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tentang AgriTech Academy
          </h1>
          <p className="text-muted-foreground text-lg">
            Platform edukasi pertanian modern untuk Indonesia yang lebih maju
          </p>
        </div>

        <div className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Visi Kami</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground leading-relaxed">
              <p>
                Menjadi platform edukasi pertanian terdepan di Indonesia yang memberdayakan petani dengan pengetahuan dan teknologi modern, 
                sehingga mereka dapat meningkatkan produktivitas, kesejahteraan, dan berkontribusi pada ketahanan pangan nasional.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Misi Kami</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Edukasi Pertanian Modern</h3>
                    <p className="text-muted-foreground text-sm">
                      Menyediakan materi edukasi pertanian yang komprehensif, up-to-date, dan mudah dipahami oleh petani dari berbagai tingkat pengalaman.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Meningkatkan Produktivitas</h3>
                    <p className="text-muted-foreground text-sm">
                      Memberdayakan petani dengan pengetahuan teknik menanam, pemilihan benih unggul, pemupukan, dan pengendalian hama yang efektif untuk meningkatkan hasil panen.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Akses Mudah dan Gratis</h3>
                    <p className="text-muted-foreground text-sm">
                      Memastikan semua petani, terlepas dari lokasi geografis atau kondisi ekonomi, dapat mengakses informasi pertanian berkualitas tanpa biaya.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Pertanian Berkelanjutan</h3>
                    <p className="text-muted-foreground text-sm">
                      Mendorong praktik pertanian yang ramah lingkungan dan berkelanjutan untuk menjaga kesuburan tanah dan ekosistem pertanian jangka panjang.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Target Pengguna</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌱</span>
                </div>
                <CardTitle className="text-xl">Petani Pemula</CardTitle>
                <CardDescription>
                  Yang baru memulai perjalanan bertani dan membutuhkan panduan dasar yang jelas dan terstruktur
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🚜</span>
                </div>
                <CardTitle className="text-xl">Petani Berpengalaman</CardTitle>
                <CardDescription>
                  Yang ingin meningkatkan produktivitas dengan teknik dan teknologi pertanian terkini
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌾</span>
                </div>
                <CardTitle className="text-xl">Petani Kecil & Menengah</CardTitle>
                <CardDescription>
                  Yang memiliki keterbatasan akses informasi dan ingin mengoptimalkan pengelolaan lahan mereka
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        <div className="mb-12">
          <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-2xl">Mengapa AgriTech Academy?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    ✓ Konten Berkualitas
                  </h3>
                  <p className="text-sm opacity-90">
                    Materi disusun oleh ahli pertanian dan praktisi berpengalaman
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    ✓ Mudah Dipahami
                  </h3>
                  <p className="text-sm opacity-90">
                    Bahasa sederhana dengan ilustrasi dan contoh praktis
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    ✓ Gratis Selamanya
                  </h3>
                  <p className="text-sm opacity-90">
                    Akses tanpa batas ke semua materi edukasi tanpa biaya
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    ✓ Selalu Update
                  </h3>
                  <p className="text-sm opacity-90">
                    Informasi terkini tentang teknologi dan praktik pertanian
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center bg-secondary rounded-xl p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Mari Bersama Memajukan Pertanian Indonesia
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            AgriTech Academy berkomitmen untuk terus menyediakan edukasi pertanian berkualitas dan mendukung kesuksesan setiap petani Indonesia. 
            Bersama-sama, kita wujudkan pertanian yang lebih produktif, berkelanjutan, dan sejahtera.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl text-primary">10,000+</span>
              <span className="text-muted-foreground">Petani Teredukasi</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl text-primary">50+</span>
              <span className="text-muted-foreground">Modul Lengkap</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl text-primary">24/7</span>
              <span className="text-muted-foreground">Akses Gratis</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tentang;
