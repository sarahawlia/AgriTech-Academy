import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { submitContact } from "@/lib/api";

const Kontak = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // submit to backend if available
    contactMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMutation = useMutation({
    mutationFn: (payload: typeof formData) => submitContact(payload),
    onSuccess: () => {
      toast({
        title: "Pesan Terkirim!",
        description: "Terima kasih telah menghubungi kami. Kami akan merespons dalam 1-2 hari kerja.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Gagal mengirim",
        description: "Terjadi kesalahan saat mengirim pesan. Silakan coba lagi nanti.",
      });
    }
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Hubungi Kami
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ada pertanyaan, saran, atau ingin berkolaborasi? Kami siap membantu Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center hover-lift">
            <CardHeader>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Email</CardTitle>
              <CardDescription>
                <a href="mailto:info@agritechacademy.id" className="text-primary hover:underline">
                  info@agritechacademy.id
                </a>
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover-lift">
            <CardHeader>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Telepon</CardTitle>
              <CardDescription>
                <a href="tel:+6281234567890" className="text-primary hover:underline">
                  +62 812-3456-7890
                </a>
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center hover-lift">
            <CardHeader>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Alamat</CardTitle>
              <CardDescription>
                Jakarta Selatan, Indonesia
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Kirim Pesan</CardTitle>
                <CardDescription>
                  Isi formulir di bawah ini dan kami akan segera merespons
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Masukkan nama lengkap Anda"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subjek</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="Judul pesan Anda"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tulis pesan Anda di sini..."
                      className="min-h-[150px]"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full gap-2" size="lg">
                    <Send className="h-5 w-5" />
                    Kirim Pesan
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Jam Operasional</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Senin - Jumat</span>
                  <span className="font-medium">08:00 - 17:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sabtu</span>
                  <span className="font-medium">09:00 - 15:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Minggu</span>
                  <span className="font-medium">Tutup</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Media Sosial</CardTitle>
                <CardDescription>
                  Ikuti kami untuk update terbaru
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <a 
                  href="#" 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <Facebook className="h-5 w-5 text-blue-600" />
                  <span className="font-medium">Facebook</span>
                </a>
                <a 
                  href="#" 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <Twitter className="h-5 w-5 text-sky-500" />
                  <span className="font-medium">Twitter</span>
                </a>
                <a 
                  href="#" 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <Instagram className="h-5 w-5 text-pink-600" />
                  <span className="font-medium">Instagram</span>
                </a>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
              <CardHeader>
                <CardTitle>Butuh Bantuan Cepat?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm opacity-90 mb-4">
                  Tim support kami siap membantu Anda melalui WhatsApp
                </p>
                <Button variant="secondary" className="w-full">
                  Chat via WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-12 bg-secondary rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-muted-foreground mb-6">
            Sebelum menghubungi kami, mungkin jawaban Anda sudah ada di halaman FAQ
          </p>
          <a href="/faq">
            <Button variant="outline" size="lg">
              Lihat FAQ
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Kontak;
