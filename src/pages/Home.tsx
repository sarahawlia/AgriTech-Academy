import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Leaf, Droplets, Bug, BookOpen, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-agriculture.jpg";

const features = [
  {
    icon: Sprout,
    title: "Teknik Menanam",
    description: "Pelajari berbagai teknik menanam modern dari persiapan lahan hingga hidroponik",
    link: "/edukasi/teknik-menanam",
    color: "text-green-600"
  },
  {
    icon: Leaf,
    title: "Pemilihan Benih Unggul",
    description: "Panduan lengkap memilih benih berkualitas tinggi untuk hasil panen optimal",
    link: "/edukasi/pemilihan-benih",
    color: "text-emerald-600"
  },
  {
    icon: Droplets,
    title: "Pemupukan",
    description: "Teknik pemupukan yang tepat untuk meningkatkan produktivitas tanaman",
    link: "/edukasi/pemupukan",
    color: "text-blue-600"
  },
  {
    icon: Bug,
    title: "Pengendalian Hama & Penyakit",
    description: "Solusi efektif mengatasi hama dan penyakit tanaman secara organik maupun kimia",
    link: "/edukasi/pengendalian-hama",
    color: "text-orange-600"
  }
];

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            AgriTech Academy
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-95 animate-fade-in">
            Platform Edukasi Pertanian Modern untuk Meningkatkan Produktivitas dan Kesejahteraan Petani Indonesia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
              <Link to="/edukasi">
                <BookOpen className="mr-2 h-5 w-5" />
                Mulai Belajar
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white text-green-600 hover:bg-white/10">
              <Link to="/tentang">
                Pelajari Lebih Lanjut
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Modul Edukasi Kami
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Akses gratis ke berbagai materi edukasi pertanian yang komprehensif dan mudah dipahami
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="hover-lift card-shadow hover:card-shadow-hover transition-all cursor-pointer group"
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to={feature.link}>
                    <Button variant="ghost" className="w-full group-hover:text-primary">
                      Pelajari
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Siap Meningkatkan Hasil Panen Anda?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan petani yang telah merasakan manfaat edukasi dari AgriTech Academy
          </p>
          <Button size="lg" asChild>
            <Link to="/edukasi">
              Mulai Belajar Sekarang
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Modul Edukasi</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">10k+</div>
            <div className="text-muted-foreground">Petani Teredukasi</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">100+</div>
            <div className="text-muted-foreground">Artikel & Tips</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Akses Gratis</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
