import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, ThumbsUp, Eye, Clock, ArrowLeft, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
  likes: number;
}

interface TopicDetail {
  id: number;
  title: string;
  author: string;
  category: string;
  views: number;
  likes: number;
  date: string;
  content: string;
  comments: Comment[];
}

const sampleTopics: { [key: number]: TopicDetail } = {
  1: {
    id: 1,
    title: "Cara Mengatasi Wereng pada Tanaman Padi",
    author: "Budi Santoso",
    category: "Hama & Penyakit",
    views: 342,
    likes: 18,
    date: "2 jam yang lalu",
    content: `Halo rekan-rekan petani,

Saya mengalami masalah serius dengan serangan wereng coklat di sawah saya. Sudah mencoba beberapa kali penyemprotan menggunakan insektisida kimia, tapi hasilnya belum efektif. Wereng masih tetap ada dan malah semakin menyebar.

Kondisi sawah:
- Luas lahan: 1 hektar
- Varietas padi: IR64
- Umur tanaman: 45 hari
- Tingkat serangan: sedang hingga berat

Yang sudah saya lakukan:
1. Penyemprotan insektisida setiap 5 hari
2. Pengurasan air sawah
3. Pemasangan perangkap cahaya

Apakah ada yang punya pengalaman mengatasi wereng dengan metode organik atau lebih ramah lingkungan? Saya ingin mencoba alternatif lain yang lebih sustainable. Terima kasih sebelumnya atas saran dan masukannya!`,
    comments: [
      {
        id: 1,
        author: "Pak Joko",
        content: "Coba gunakan pestisida nabati dari ekstrak daun nimba (neem). Campur 50 gram daun nimba kering dengan 1 liter air, rendam semalam, lalu semprot ke tanaman. Efektif dan ramah lingkungan!",
        date: "1 jam yang lalu",
        likes: 12
      },
      {
        id: 2,
        author: "Dewi Lestari",
        content: "Saran saya tambahkan musuh alami wereng seperti laba-laba atau kepik. Bisa juga tanam tanaman refugia di pinggir sawah untuk menarik predator alami wereng.",
        date: "1 jam yang lalu",
        likes: 8
      },
      {
        id: 3,
        author: "Ahmad Rizki",
        content: "Pengalaman saya, penyemprotan terlalu sering malah bikin wereng resisten. Coba kurangi frekuensi semprot dan kombinasikan dengan pengendalian fisik. Pastikan juga drainase bagus supaya populasi wereng tidak berkembang.",
        date: "45 menit yang lalu",
        likes: 15
      },
      {
        id: 4,
        author: "Ibu Siti",
        content: "Kalau sudah parah, sebaiknya konsultasi ke PPL (Penyuluh Pertanian Lapangan) di desa. Mereka biasanya punya program bantuan pengendalian hama terpadu yang lebih efektif.",
        date: "30 menit yang lalu",
        likes: 6
      }
    ]
  },
  2: {
    id: 2,
    title: "Rekomendasi Benih Padi Unggul untuk Lahan Kering",
    author: "Siti Aminah",
    category: "Benih",
    views: 456,
    likes: 25,
    date: "5 jam yang lalu",
    content: `Assalamualaikum rekan-rekan,

Saya punya lahan seluas 2 hektar dengan kondisi kering dan minim pengairan. Rencana mau menanam padi tapi bingung pilih varietas yang cocok. Selama ini saya tanam palawija, tapi ingin coba padi karena harga jualnya lebih stabil.

Kondisi lahan:
- Jenis tanah: lempung berpasir
- Ketersediaan air: hanya mengandalkan air hujan
- Lokasi: dataran rendah (150 mdpl)
- Musim tanam: akan mulai musim hujan bulan depan

Saya butuh varietas padi yang:
✓ Tahan kekeringan
✓ Umur pendek (max 110 hari)
✓ Hasil panen bagus
✓ Tahan penyakit

Mohon sarannya varietas apa yang cocok. Kalau ada yang punya pengalaman menanam padi di lahan kering, boleh sharing tips-tipsnya juga. Terima kasih!`,
    comments: [
      {
        id: 1,
        author: "Pak Hendra",
        content: "Saya rekomendasikan varietas Inpago 8. Ini varietas khusus untuk lahan kering, umur 116 hari, potensi hasil 6 ton/ha. Sudah saya tanam 3 musim dan hasilnya memuaskan.",
        date: "4 jam yang lalu",
        likes: 20
      },
      {
        id: 2,
        author: "Budi Wirawan",
        content: "Coba Situ Bagendit atau Inpari 34. Kedua varietas ini toleran kekeringan dan cocok untuk dataran rendah. Situ Bagendit umurnya sekitar 110 hari.",
        date: "3 jam yang lalu",
        likes: 16
      },
      {
        id: 3,
        author: "Mba Rini",
        content: "Pengalaman saya pakai Inpago 10, lumayan bagus hasilnya. Tapi jangan lupa aplikasi mulsa jerami supaya kelembaban tanah terjaga. Dan pastikan pupuk organiknya cukup ya.",
        date: "2 jam yang lalu",
        likes: 11
      }
    ]
  },
  3: {
    id: 3,
    title: "Tips Mengelola Lahan Sempit untuk Sayuran Organik",
    author: "Ahmad Fauzi",
    category: "Teknik Tanam",
    views: 289,
    likes: 15,
    date: "1 hari yang lalu",
    content: `Halo semua,

Saya punya lahan 200m² di belakang rumah yang ingin saya manfaatkan maksimal untuk menanam sayuran organik. Sekarang masih random ditanam apa aja, tapi hasilnya kurang optimal.

Target saya:
- Bisa panen sayuran untuk konsumsi sendiri setiap hari
- Sisanya bisa dijual ke tetangga
- Sistemnya harus organik 100%
- Tidak terlalu makan waktu (saya kerja kantoran)

Yang ingin saya tanyakan:
1. Sistem tanam apa yang paling efisien untuk lahan sempit?
2. Jenis sayuran apa yang cocok ditanam bergantian?
3. Bagaimana cara buat pupuk organik sendiri?
4. Tips mengatur jadwal perawatan yang praktis?

Kalau ada yang sudah berpengalaman urban farming mohon bimbingannya. Makasih!`,
    comments: [
      {
        id: 1,
        author: "Pak Agus",
        content: "Untuk lahan sempit, sistem vertikultur cocok banget. Pakai pipa paralon atau pot susun. Bisa tanam kangkung, selada, atau sawi. Hemat tempat dan hasil lumayan banyak.",
        date: "23 jam yang lalu",
        likes: 18
      },
      {
        id: 2,
        author: "Lisa Permata",
        content: "Saran saya buat bedengan 4-5 dengan sistem rotasi tanaman. Minggu ini panen kangkung, minggu depan tanam bayam, dst. Jadi selalu ada yang bisa dipanen. Untuk pupuk, kompos dari sampah dapur aja sudah cukup.",
        date: "20 jam yang lalu",
        likes: 14
      },
      {
        id: 3,
        author: "Pak Bambang",
        content: "Kalau mau praktis, fokus ke sayuran cepat panen seperti kangkung (25 hari), bayam (30 hari), dan selada (40 hari). Install sistem irigasi tetes otomatis pakai timer, jadi gak perlu siram manual tiap hari.",
        date: "18 jam yang lalu",
        likes: 22
      },
      {
        id: 4,
        author: "Rudi Hartono",
        content: "Jangan lupa companion planting ya. Misalnya tomat sama basil, atau wortel sama bawang. Selain menghemat tempat juga bisa mengurangi hama secara alami.",
        date: "15 jam yang lalu",
        likes: 9
      },
      {
        id: 5,
        author: "Ibu Mira",
        content: "Untuk pupuk organik cair (POC), saya bikin dari kulit pisang + air gula + EM4. Difermentasi 2 minggu, hasilnya bagus untuk semua jenis tanaman. Lebih praktis daripada kompos padat.",
        date: "10 jam yang lalu",
        likes: 13
      }
    ]
  }
};

const ForumDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [topic, setTopic] = useState<TopicDetail | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [likedComments, setLikedComments] = useState<Set<number>>(new Set());
  const [isTopicLiked, setIsTopicLiked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    setIsLoggedIn(!!token);

    // Load topic data
    const topicId = parseInt(id || "0");
    let topicData = sampleTopics[topicId];
    
    // If not in sample topics, check user posts
    if (!topicData) {
      const userPosts = localStorage.getItem("user_posts");
      if (userPosts) {
        const posts = JSON.parse(userPosts);
        const userPost = posts.find((p: any) => p.id === topicId);
        if (userPost) {
          topicData = {
            id: userPost.id,
            title: userPost.title,
            author: userPost.author || "Anonymous",
            category: userPost.category,
            views: userPost.views || 0,
            likes: userPost.likes || 0,
            date: userPost.date,
            content: userPost.content || userPost.excerpt,
            comments: userPost.comments || []
          };
        }
      }
    }
    
    if (topicData) {
      setTopic(topicData);
      
      // Increase view count
      topicData.views += 1;
      
      // Save updated view count back to localStorage for user posts
      if (!sampleTopics[topicId]) {
        const userPosts = localStorage.getItem("user_posts");
        if (userPosts) {
          const posts = JSON.parse(userPosts);
          const updatedPosts = posts.map((p: any) => 
            p.id === topicId ? { ...p, views: topicData.views } : p
          );
          localStorage.setItem("user_posts", JSON.stringify(updatedPosts));
        }
      }
    }

    // Load liked comments from localStorage
    const savedLikes = localStorage.getItem(`liked_comments_${id}`);
    if (savedLikes) {
      setLikedComments(new Set(JSON.parse(savedLikes)));
    }

    // Check if topic is liked
    const likedTopics = localStorage.getItem("liked_topics");
    if (likedTopics) {
      const liked = JSON.parse(likedTopics);
      setIsTopicLiked(liked.includes(topicId));
    }
  }, [id]);

  const handleLikeComment = (commentId: number) => {
    const newLikedComments = new Set(likedComments);
    let likeDelta = 0;
    
    if (newLikedComments.has(commentId)) {
      newLikedComments.delete(commentId);
      likeDelta = -1;
    } else {
      newLikedComments.add(commentId);
      likeDelta = 1;
    }
    
    setLikedComments(newLikedComments);
    localStorage.setItem(`liked_comments_${id}`, JSON.stringify([...newLikedComments]));
    
    // Update comment like count
    if (topic) {
      const updatedComments = topic.comments.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes: comment.likes + likeDelta }
          : comment
      );
      setTopic({ ...topic, comments: updatedComments });
    }
  };

  const handleLikeTopic = () => {
    const topicId = parseInt(id || "0");
    const likedTopics = localStorage.getItem("liked_topics");
    let liked = likedTopics ? JSON.parse(likedTopics) : [];
    let likeDelta = 0;
    
    if (liked.includes(topicId)) {
      liked = liked.filter((id: number) => id !== topicId);
      setIsTopicLiked(false);
      likeDelta = -1;
    } else {
      liked.push(topicId);
      setIsTopicLiked(true);
      likeDelta = 1;
    }
    
    localStorage.setItem("liked_topics", JSON.stringify(liked));
    
    // Update topic like count
    if (topic) {
      const newLikeCount = topic.likes + likeDelta;
      setTopic({ ...topic, likes: newLikeCount });
      
      // Save to user posts if it's a user post
      if (!sampleTopics[topicId]) {
        const userPosts = localStorage.getItem("user_posts");
        if (userPosts) {
          const posts = JSON.parse(userPosts);
          const updatedPosts = posts.map((p: any) => 
            p.id === topicId ? { ...p, likes: newLikeCount } : p
          );
          localStorage.setItem("user_posts", JSON.stringify(updatedPosts));
        }
      }
    }
  };

  const handleSubmitComment = () => {
    if (!isLoggedIn) {
      toast({
        title: "Login Diperlukan",
        description: "Anda harus login untuk mengirim komentar.",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    if (!newComment.trim()) {
      toast({
        title: "Komentar Kosong",
        description: "Mohon isi komentar Anda.",
        variant: "destructive",
      });
      return;
    }

    const userName = localStorage.getItem("user_name") || "Anonymous";
    const newCommentObj: Comment = {
      id: Date.now(),
      author: userName,
      content: newComment,
      date: "Baru saja",
      likes: 0
    };

    if (topic) {
      const updatedComments = [...topic.comments, newCommentObj];
      setTopic({
        ...topic,
        comments: updatedComments
      });
      
      // Save to user posts if it's a user post
      const topicId = parseInt(id || "0");
      if (!sampleTopics[topicId]) {
        const userPosts = localStorage.getItem("user_posts");
        if (userPosts) {
          const posts = JSON.parse(userPosts);
          const updatedPosts = posts.map((p: any) => 
            p.id === topicId ? { ...p, comments: updatedComments, replies: updatedComments.length } : p
          );
          localStorage.setItem("user_posts", JSON.stringify(updatedPosts));
        }
      }
    }

    setNewComment("");
    toast({
      title: "Komentar Terkirim!",
      description: "Komentar Anda telah dipublikasikan.",
    });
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

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (!topic) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Topik Tidak Ditemukan</h1>
          <Button onClick={() => navigate("/forum")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Forum
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" onClick={() => navigate("/forum")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Forum
        </Button>

        {/* Topic Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2 mb-3">
              <Badge className={getCategoryColor(topic.category)}>
                {topic.category}
              </Badge>
              <span className="text-sm text-muted-foreground">{topic.date}</span>
            </div>
            <CardTitle className="text-3xl mb-4">{topic.title}</CardTitle>
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {getInitials(topic.author)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{topic.author}</p>
                <p className="text-sm text-muted-foreground">Penulis</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none mb-6">
              <p className="whitespace-pre-line text-foreground">{topic.content}</p>
            </div>
            
            <Separator className="my-4" />
            
            <div className="flex items-center gap-6 text-sm">
              <button
                className={`flex items-center gap-2 transition-colors hover:text-primary ${
                  isTopicLiked ? 'text-primary' : 'text-muted-foreground'
                }`}
                onClick={handleLikeTopic}
              >
                <ThumbsUp className={`h-5 w-5 ${isTopicLiked ? 'fill-primary' : ''}`} />
                <span>{topic.likes} Suka</span>
              </button>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Eye className="h-5 w-5" />
                <span>{topic.views} Dilihat</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MessageSquare className="h-5 w-5" />
                <span>{topic.comments.length} Komentar</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">Komentar ({topic.comments.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {topic.comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <Avatar className="h-10 w-10 flex-shrink-0">
                    <AvatarFallback className="bg-secondary">
                      {getInitials(comment.author)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-secondary rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold">{comment.author}</p>
                        <span className="text-xs text-muted-foreground">{comment.date}</span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                    <button
                      className={`flex items-center gap-1 mt-2 text-sm transition-colors hover:text-primary ${
                        likedComments.has(comment.id) ? 'text-primary' : 'text-muted-foreground'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLikeComment(comment.id);
                      }}
                    >
                      <ThumbsUp className={`h-3 w-3 ${likedComments.has(comment.id) ? 'fill-primary' : ''}`} />
                      <span>{comment.likes} {likedComments.has(comment.id) ? 'disukai' : 'suka'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Add Comment */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tulis Komentar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                placeholder={isLoggedIn ? "Bagikan pendapat Anda..." : "Login untuk mengirim komentar"}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[100px]"
                disabled={!isLoggedIn}
              />
              <div className="flex justify-end">
                <Button onClick={handleSubmitComment} disabled={!isLoggedIn}>
                  <Send className="h-4 w-4 mr-2" />
                  Kirim Komentar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ForumDetail;
