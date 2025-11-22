import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, ThumbsUp, Eye, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchTopics, createTopic, likeTopic, Topic } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const fallbackTopics: Topic[] = [
  {
    id: 1,
    title: "Cara Mengatasi Wereng pada Tanaman Padi",
    author: "Budi Santoso",
    category: "Hama & Penyakit",
    replies: 24,
    views: 342,
    likes: 18,
    lastReply: "2 jam yang lalu",
    excerpt: "Wereng coklat menyerang sawah saya, sudah coba semprot insektisida tapi belum efektif. Ada saran metode organik yang bisa dicoba?"
  },
  {
    id: 2,
    title: "Rekomendasi Benih Padi Unggul untuk Lahan Kering",
    author: "Siti Aminah",
    category: "Benih",
    replies: 31,
    views: 456,
    likes: 25,
    lastReply: "5 jam yang lalu",
    excerpt: "Lahan saya kondisinya kering dan jarang pengairan. Varietas padi apa yang cocok dan tahan kekeringan?"
  },
  {
    id: 3,
    title: "Tips Mengelola Lahan Sempit untuk Sayuran Organik",
    author: "Ahmad Fauzi",
    category: "Teknik Tanam",
    replies: 18,
    views: 289,
    likes: 15,
    lastReply: "1 hari yang lalu",
    excerpt: "Punya lahan 200m2 di belakang rumah. Ingin maksimalkan untuk sayuran organik. Mohon saran sistem tanam yang efisien."
  },
];

const Forum = () => {
  const [page, setPage] = useState(1);
  const limit = 8;
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [likedTopics, setLikedTopics] = useState<Set<string | number>>(new Set());
  const [topicLikeCounts, setTopicLikeCounts] = useState<{[key: string]: number}>({});
  const [refreshKey, setRefreshKey] = useState(0);
  const [newTopic, setNewTopic] = useState({
    title: "",
    author: "",
    category: "",
    excerpt: ""
  });

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    setIsLoggedIn(!!token);
    
    // Load liked topics from localStorage
    const savedLikes = localStorage.getItem("liked_topics");
    if (savedLikes) {
      setLikedTopics(new Set(JSON.parse(savedLikes)));
    }
    
    // Load topic like counts from localStorage
    const savedCounts = localStorage.getItem("topic_like_counts");
    if (savedCounts) {
      setTopicLikeCounts(JSON.parse(savedCounts));
    }
  }, []);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['forum', page],
    queryFn: () => fetchTopics(page, limit),
    placeholderData: (prev) => prev,
    retry: false,
    enabled: false, // Disabled - using fallback data
  });

  const createMutation = useMutation({
    mutationFn: (payload: Partial<Topic>) => createTopic(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forum'] });
      setIsDialogOpen(false);
      setNewTopic({ title: "", author: "", category: "", excerpt: "" });
      toast({
        title: "Topik Berhasil Dibuat!",
        description: "Topik Anda telah dipublikasikan di forum.",
      });
    },
    onError: () => {
      toast({
        title: "Gagal Membuat Topik",
        description: "Terjadi kesalahan. Silakan coba lagi.",
        variant: "destructive",
      });
    }
  });

  const likeMutation = useMutation({
    mutationFn: (id: string | number) => likeTopic(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forum'] });
    },
    onError: () => {
      // Silent fail - backend not available
    }
  });

  const handleLike = (topicId: string | number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newLikedTopics = new Set(likedTopics);
    const newCounts = { ...topicLikeCounts };
    const key = String(topicId);
    
    if (newLikedTopics.has(topicId)) {
      newLikedTopics.delete(topicId);
      newCounts[key] = (newCounts[key] || 0) - 1;
    } else {
      newLikedTopics.add(topicId);
      newCounts[key] = (newCounts[key] || 0) + 1;
    }
    
    setLikedTopics(newLikedTopics);
    setTopicLikeCounts(newCounts);
    localStorage.setItem("liked_topics", JSON.stringify([...newLikedTopics]));
    localStorage.setItem("topic_like_counts", JSON.stringify(newCounts));
    likeMutation.mutate(topicId);
  };

  const handleCreateTopic = () => {
    if (!newTopic.title || !newTopic.author || !newTopic.category || !newTopic.excerpt) {
      toast({
        title: "Form Tidak Lengkap",
        description: "Mohon isi semua field.",
        variant: "destructive",
      });
      return;
    }
    
    // Save post to user's profile with full content
    const userName = localStorage.getItem("user_name") || newTopic.author;
    const newPost = {
      id: Date.now(),
      title: newTopic.title,
      author: userName,
      category: newTopic.category,
      excerpt: newTopic.excerpt,
      content: newTopic.excerpt, // Use excerpt as content for now
      replies: 0,
      views: 0,
      likes: 0,
      date: new Date().toLocaleDateString('id-ID'),
      comments: []
    };
    
    const savedPosts = localStorage.getItem("user_posts");
    const posts = savedPosts ? JSON.parse(savedPosts) : [];
    posts.unshift(newPost);
    localStorage.setItem("user_posts", JSON.stringify(posts));
    
    // Refresh topics list
    setRefreshKey(prev => prev + 1);
    
    createMutation.mutate(newTopic);
  };
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Hama & Penyakit": "bg-red-100 text-red-700",
      "Benih": "bg-green-100 text-green-700",
      "Teknik Tanam": "bg-blue-100 text-blue-700",
      "Pemupukan": "bg-yellow-100 text-yellow-700",
      "Hidroponik": "bg-cyan-100 text-cyan-700",
      "Ekonomi Pertanian": "bg-purple-100 text-purple-700",
      "Organik": "bg-emerald-100 text-emerald-700",
      "Bisnis": "bg-orange-100 text-orange-700"
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  // Combine fallback topics with user posts (refreshKey forces re-render)
  const userPosts = localStorage.getItem("user_posts");
  const userTopics = userPosts ? JSON.parse(userPosts) : [];
  const allTopics = [...userTopics, ...(data?.data || fallbackTopics)];
  const topics = refreshKey >= 0 ? allTopics : [];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Forum Diskusi Petani</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-6">
            Berbagi pengalaman, bertanya, dan berdiskusi dengan sesama petani dari seluruh Indonesia
          </p>
{isLoggedIn ? (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Buat Topik Baru
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle>Buat Topik Baru</DialogTitle>
                  <DialogDescription>
                    Bagikan pertanyaan atau pengalaman Anda dengan komunitas petani
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Judul Topik</Label>
                    <Input
                      id="title"
                      placeholder="Contoh: Cara Mengatasi Hama pada Tanaman Padi"
                      value={newTopic.title}
                      onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="author">Nama Anda</Label>
                    <Input
                      id="author"
                      placeholder="Nama lengkap"
                      value={newTopic.author}
                      onChange={(e) => setNewTopic({ ...newTopic, author: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="category">Kategori</Label>
                    <Select value={newTopic.category} onValueChange={(value) => setNewTopic({ ...newTopic, category: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Hama & Penyakit">Hama & Penyakit</SelectItem>
                        <SelectItem value="Benih">Benih</SelectItem>
                        <SelectItem value="Teknik Tanam">Teknik Tanam</SelectItem>
                        <SelectItem value="Pemupukan">Pemupukan</SelectItem>
                        <SelectItem value="Hidroponik">Hidroponik</SelectItem>
                        <SelectItem value="Organik">Organik</SelectItem>
                        <SelectItem value="Bisnis">Bisnis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="excerpt">Deskripsi</Label>
                    <Textarea
                      id="excerpt"
                      placeholder="Jelaskan pertanyaan atau pengalaman Anda..."
                      className="min-h-[100px]"
                      value={newTopic.excerpt}
                      onChange={(e) => setNewTopic({ ...newTopic, excerpt: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button onClick={handleCreateTopic} disabled={createMutation.isPending}>
                    {createMutation.isPending ? "Memposting..." : "Posting Topik"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            <Button 
              size="lg" 
              className="gap-2"
              onClick={() => {
                toast({
                  title: "Login Diperlukan",
                  description: "Anda harus login untuk membuat topik baru.",
                  variant: "destructive",
                });
                navigate("/login");
              }}
            >
              <MessageSquare className="h-5 w-5" />
              Buat Topik Baru
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {isLoading && <div>Memuat topik...</div>}
          {isError && <div>Terjadi kesalahan saat memuat topik.</div>}
          {!isLoading && !isError && topics.length === 0 && <div>Tidak ada topik.</div>}
          {topics.map((topic: Topic, index: number) => (
            <Card 
              key={topic.id ?? index} 
              className="hover:shadow-lg transition-all cursor-pointer"
              onClick={() => navigate(`/forum/${topic.id}`)}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor(topic.category)}`}>
                        {topic.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl mb-2 hover:text-primary transition-colors">
                      {topic.title}
                    </CardTitle>
                    <CardDescription className="mb-3">
                      {topic.excerpt}
                    </CardDescription>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">oleh {topic.author}</span>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{topic.replies ?? 0} balasan</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{topic.views ?? 0} dilihat</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          className={`flex items-center gap-1 text-sm transition-colors hover:text-primary ${
                            likedTopics.has(topic.id!) ? 'text-primary' : 'text-muted-foreground'
                          }`}
                          onClick={(e) => handleLike(topic.id!, e)}
                        >
                          <ThumbsUp className={`h-4 w-4 ${
                            likedTopics.has(topic.id!) ? 'fill-primary' : ''
                          }`} />
                          <span>{(topic.likes ?? 0) + (topicLikeCounts[String(topic.id!)] || 0)} suka</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-2 text-sm text-muted-foreground border-t border-border pt-3">
                  <Clock className="h-4 w-4" />
                  <span>Balasan terakhir {topic.lastReply ?? '-'}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" size="lg" onClick={() => setPage((p) => p + 1)}>
            Muat Lebih Banyak Topik
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📊 Statistik Forum</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Topik</span>
                <span className="font-semibold">1,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Balasan</span>
                <span className="font-semibold">8,567</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Anggota Aktif</span>
                <span className="font-semibold">3,421</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🔥 Topik Populer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="text-muted-foreground">
                1. Cara Mengatasi Wereng
              </div>
              <div className="text-muted-foreground">
                2. Benih Padi Unggul
              </div>
              <div className="text-muted-foreground">
                3. Bisnis Jamur Tiram
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">⭐ Kontributor Aktif</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ahmad Fauzi</span>
                <span className="font-semibold">342 post</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Dewi Lestari</span>
                <span className="font-semibold">289 post</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Budi Santoso</span>
                <span className="font-semibold">256 post</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Forum;
