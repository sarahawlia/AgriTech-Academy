import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, Leaf, Droplets, Bug, ArrowRight } from "lucide-react";
import plantingImg from "@/assets/planting-techniques.jpg";
import seedsImg from "@/assets/seeds-selection.jpg";
import fertilizerImg from "@/assets/fertilization.jpg";
import pestImg from "@/assets/pest-control.jpg";
import { useQuery } from "@tanstack/react-query";
import { fetchModules, Module } from "@/lib/api";

const fallbackModules: Module[] = [
  {
    title: "Teknik Menanam",
    description: "Pelajari berbagai teknik menanam modern mulai dari persiapan lahan, pengolahan tanah, hingga sistem hidroponik dan pertanian organik. Cocok untuk pemula maupun petani berpengalaman.",
    image: plantingImg,
    link: "/edukasi/teknik-menanam",
    topics: ["Persiapan Lahan", "Pengolahan Tanah", "Hidroponik", "Pertanian Organik"]
  },
  {
    title: "Pemilihan Benih Unggul",
    description: "Panduan lengkap memilih benih berkualitas tinggi dengan karakteristik unggul. Pelajari cara mengenali benih terbaik, penyimpanan yang tepat, dan rekomendasi benih dari lembaga terpercaya.",
    image: seedsImg,
    link: "/edukasi/pemilihan-benih",
    topics: ["Karakteristik Benih", "Ketahanan Hama", "Penyimpanan", "Rekomendasi"]
  },
  {
    title: "Pemupukan",
    description: "Teknik pemupukan yang efektif dan efisien untuk berbagai jenis tanaman. Pelajari jenis pupuk, dosis yang tepat, waktu aplikasi, dan jadwal pemupukan untuk hasil optimal.",
    image: fertilizerImg,
    link: "/edukasi/pemupukan",
    topics: ["Jenis Pupuk", "Dosis & Waktu", "Pupuk Organik", "Jadwal Pemupukan"]
  },
  {
    title: "Pengendalian Hama & Penyakit",
    description: "Solusi komprehensif mengatasi hama dan penyakit tanaman. Katalog lengkap dengan gambar, cara deteksi dini, pencegahan, dan solusi organik maupun kimia yang aman.",
    image: pestImg,
    link: "/edukasi/pengendalian-hama",
    topics: ["Katalog Hama", "Deteksi Dini", "Solusi Organik", "Pencegahan"]
  }
];

const Edukasi = () => {
  const { data, isLoading, isError } = useQuery({ 
    queryKey: ['modules'],
    queryFn: fetchModules,
    staleTime: 1000 * 60 * 5,
    retry: false,
    enabled: false, // Disabled - using fallback data
  });
  const modules: Module[] = fallbackModules; // Always use fallback for now

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Modul Edukasi Pertanian
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Akses lengkap ke berbagai materi edukasi pertanian yang dirancang untuk meningkatkan pengetahuan dan keterampilan Anda dalam bercocok tanam
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {modules.map((module, index) => {
          const Icon = [Sprout, Leaf, Droplets, Bug][index % 4];
          return (
            <Card 
              key={index} 
              className="overflow-hidden hover-lift card-shadow hover:card-shadow-hover transition-all"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={module.image || plantingImg} 
                  alt={module.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-2xl">{module.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {module.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Topik yang Dipelajari:</p>
                  <div className="flex flex-wrap gap-2">
                    {(module.topics || []).map((topic, i) => (
                      <span 
                        key={i}
                        className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <Link to={module.link || '/edukasi'}>
                  <Button className="w-full group">
                    Pelajari Modul Ini
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-16 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Butuh Bantuan Memilih Modul?</h2>
        <p className="text-lg mb-6 opacity-95 max-w-2xl mx-auto">
          Jika Anda baru memulai, kami sarankan untuk mempelajari modul secara berurutan mulai dari Teknik Menanam hingga Pengendalian Hama & Penyakit
        </p>
        <Link to="/kontak">
          <Button size="lg" variant="secondary">
            Hubungi Kami
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Edukasi;
