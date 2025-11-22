import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MessageSquare, ThumbsUp, Eye, Calendar, Edit, Mail, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface UserPost {
  id: number;
  title: string;
  author?: string;
  category: string;
  replies: number;
  views: number;
  likes: number;
  date: string;
  excerpt: string;
  content?: string;
  comments?: any[];
}

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userPosts, setUserPosts] = useState<UserPost[]>([]);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userLocation, setUserLocation] = useState("Indonesia");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    location: ""
  });

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("auth_token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Get user data from localStorage
    const email = localStorage.getItem("user_email") || "user@example.com";
    const name = localStorage.getItem("user_name") || email.split("@")[0];
    const location = localStorage.getItem("user_location") || "Indonesia";
    setUserEmail(email);
    setUserName(name);
    setUserLocation(location);
    setEditForm({ name, email, location });

    // Get user posts from localStorage
    const savedPosts = localStorage.getItem("user_posts");
    if (savedPosts) {
      setUserPosts(JSON.parse(savedPosts));
    }
  }, [navigate]);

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

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {getInitials(userName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{userName}</h1>
                <div className="flex flex-col sm:flex-row items-center gap-4 text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{userEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{userLocation}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Bergabung November 2025</span>
                  </div>
                </div>
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Edit Profile</DialogTitle>
                      <DialogDescription>
                        Perbarui informasi profil Anda
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Input
                          id="name"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          placeholder="Nama lengkap"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          placeholder="email@example.com"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="location">Lokasi</Label>
                        <Input
                          id="location"
                          value={editForm.location}
                          onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                          placeholder="Kota, Provinsi"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                        Batal
                      </Button>
                      <Button onClick={() => {
                        if (!editForm.name || !editForm.email) {
                          toast({
                            title: "Error",
                            description: "Nama dan email harus diisi.",
                            variant: "destructive",
                          });
                          return;
                        }
                        localStorage.setItem("user_name", editForm.name);
                        localStorage.setItem("user_email", editForm.email);
                        localStorage.setItem("user_location", editForm.location);
                        setUserName(editForm.name);
                        setUserEmail(editForm.email);
                        setUserLocation(editForm.location);
                        setIsEditDialogOpen(false);
                        toast({
                          title: "Berhasil!",
                          description: "Profile Anda telah diperbarui.",
                        });
                      }}>
                        Simpan Perubahan
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Postingan</CardDescription>
              <CardTitle className="text-3xl">{userPosts.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Balasan</CardDescription>
              <CardTitle className="text-3xl">
                {userPosts.reduce((acc, post) => acc + post.replies, 0)}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Likes</CardDescription>
              <CardTitle className="text-3xl">
                {userPosts.reduce((acc, post) => acc + post.likes, 0)}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Views</CardDescription>
              <CardTitle className="text-3xl">
                {userPosts.reduce((acc, post) => acc + post.views, 0)}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* User Posts */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Postingan Saya</h2>
          {userPosts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">Anda belum membuat postingan apapun</p>
                <Button onClick={() => navigate("/forum")}>
                  Buat Postingan Pertama
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {userPosts.map((post) => (
                <Card 
                  key={post.id} 
                  className="hover:shadow-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div 
                        className="flex-1 cursor-pointer"
                        onClick={() => navigate(`/forum/${post.id}`)}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getCategoryColor(post.category)}>
                            {post.category}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{post.date}</span>
                        </div>
                        <CardTitle className="text-xl mb-2 hover:text-primary transition-colors">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="mb-3">
                          {post.excerpt}
                        </CardDescription>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-4 w-4" />
                            <span>{post.replies} balasan</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{post.views} dilihat</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{post.likes} suka</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{post.likes} suka</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Activity Summary */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🏆 Achievement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  ⭐
                </div>
                <div>
                  <p className="font-semibold">Kontributor Baru</p>
                  <p className="text-sm text-muted-foreground">Selamat datang di komunitas!</p>
                </div>
              </div>
              {userPosts.length >= 5 && (
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    🎯
                  </div>
                  <div>
                    <p className="font-semibold">Kontributor Aktif</p>
                    <p className="text-sm text-muted-foreground">Sudah membuat 5+ postingan</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📈 Aktivitas Terakhir</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {userPosts.slice(0, 3).map((post) => (
                <div key={post.id} className="text-muted-foreground">
                  • Memposting "{post.title.slice(0, 40)}..."
                </div>
              ))}
              {userPosts.length === 0 && (
                <p className="text-muted-foreground">Belum ada aktivitas</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
