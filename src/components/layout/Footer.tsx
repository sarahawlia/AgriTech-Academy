import { Sprout, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <Sprout className="h-6 w-6" />
              <span>AgriTech Academy</span>
            </div>
            <p className="text-sm opacity-90">
              Platform edukasi pertanian modern untuk meningkatkan produktivitas dan kesejahteraan petani Indonesia.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Menu Utama</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Beranda</Link></li>
              <li><Link to="/edukasi" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Edukasi</Link></li>
              <li><Link to="/berita" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Berita</Link></li>
              <li><Link to="/forum" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Forum</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Modul Edukasi</h3>
            <ul className="space-y-2">
              <li><Link to="/edukasi/teknik-menanam" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Teknik Menanam</Link></li>
              <li><Link to="/edukasi/pemilihan-benih" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Pemilihan Benih</Link></li>
              <li><Link to="/edukasi/pemupukan" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Pemupukan</Link></li>
              <li><Link to="/edukasi/pengendalian-hama" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Pengendalian Hama</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm opacity-90">
                <Mail className="h-4 w-4" />
                <span>info@agritechacademy.id</span>
              </li>
              <li className="flex items-center gap-2 text-sm opacity-90">
                <Phone className="h-4 w-4" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2 text-sm opacity-90">
                <MapPin className="h-4 w-4" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-90 hover:opacity-100 transition-opacity">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-90">
          <p>&copy; 2024 AgriTech Academy. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};
