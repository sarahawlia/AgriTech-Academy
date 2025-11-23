import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Home from "./pages/Home";
import Edukasi from "./pages/Edukasi";
import TeknikMenanam from "./pages/TeknikMenanam";
import PemilihanBenih from "./pages/PemilihanBenih";
import Pemupukan from "./pages/Pemupukan";
import PengendalianHama from "./pages/PengendalianHama";
import Berita from "./pages/Berita";
import BeritaDetail from "./pages/BeritaDetail";
import Forum from "./pages/Forum";
import ForumDetail from "./pages/ForumDetail";
import Tentang from "./pages/Tentang";
import Kontak from "./pages/Kontak";
import FAQ from "./pages/FAQ";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/edukasi" element={<Layout><Edukasi /></Layout>} />
            <Route path="/edukasi/teknik-menanam" element={<Layout><TeknikMenanam /></Layout>} />
            <Route path="/edukasi/pemilihan-benih" element={<Layout><PemilihanBenih /></Layout>} />
            <Route path="/edukasi/pemupukan" element={<Layout><Pemupukan /></Layout>} />
            <Route path="/edukasi/pengendalian-hama" element={<Layout><PengendalianHama /></Layout>} />
            <Route path="/berita" element={<Layout><Berita /></Layout>} />
            <Route path="/berita/:id" element={<Layout><BeritaDetail /></Layout>} />
            <Route path="/forum" element={<Layout><Forum /></Layout>} />
            <Route path="/forum/:id" element={<Layout><ForumDetail /></Layout>} />
            <Route path="/tentang" element={<Layout><Tentang /></Layout>} />
            <Route path="/kontak" element={<Layout><Kontak /></Layout>} />
            <Route path="/faq" element={<Layout><FAQ /></Layout>} />
            <Route path="/profile" element={<Layout><Profile /></Layout>} />
            <Route path="*" element={<Layout><NotFound /></Layout>} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
