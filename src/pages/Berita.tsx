import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchArticles, Article } from "@/lib/api";
import { useNavigate } from "react-router-dom";

const fallbackArticles: Article[] = [
  {
    id: 1,
    category: "Teknologi",
    title: "Inovasi Drone Pertanian Tingkatkan Efisiensi Penyemprotan Hingga 40%",
    excerpt: "Teknologi drone pertanian kini semakin terjangkau untuk petani kecil. Dengan kemampuan menyemprot hingga 10 hektar per hari, drone menjadi solusi efisien untuk pengelolaan lahan luas.",
    date: "15 November 2024",
    readTime: "5 menit"
  },
  {
    id: 2,
    category: "Kebijakan",
    title: "Pemerintah Luncurkan Subsidi Benih Unggul untuk Petani Padi",
    excerpt: "Kementerian Pertanian mengumumkan program subsidi benih unggul senilai Rp 2 triliun untuk meningkatkan produktivitas padi nasional di tahun 2024.",
    date: "12 November 2024",
    readTime: "4 menit"
  },
  {
    id: 3,
    category: "Pasar",
    title: "Harga Cabai Merah Naik 25% Jelang Akhir Tahun",
    excerpt: "Harga cabai merah keriting di pasar induk mengalami kenaikan signifikan akibat cuaca ekstrem yang mengurangi pasokan dari sentra produksi utama.",
    date: "10 November 2024",
    readTime: "3 menit"
  },
];

const Berita = () => {
  const navigate = useNavigate();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['articles'],
    queryFn: () => fetchArticles(1, 12),
    retry: false,
    enabled: false, // Disabled - using fallback data
  });

  const articles: Article[] = fallbackArticles; // Always use fallback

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

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Berita Pertanian</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Berita terkini seputar teknologi pertanian, kebijakan pemerintah, pasar komoditas, dan inovasi terbaru dalam dunia agrikultur Indonesia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading && <div>Memuat berita...</div>}
          {isError && <div>Terjadi kesalahan saat memuat berita.</div>}
          {!isLoading && !isError && articles.length === 0 && <div>Tidak ada artikel.</div>}
          {articles.map((article, index) => (
            <Card 
              key={article.id ?? index}
              className="hover-lift card-shadow hover:card-shadow-hover transition-all cursor-pointer"
              onClick={() => navigate(`/berita/${article.id}`)}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor(article.category || '')}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{article.readTime}</span>
                </div>
                <CardTitle className="text-xl line-clamp-2 hover:text-primary transition-colors">
                  {article.title}
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {article.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{article.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Ingin mendapatkan update berita pertanian terbaru?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input 
              type="email" 
              placeholder="Email Anda" 
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
              Berlangganan Newsletter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Berita;
