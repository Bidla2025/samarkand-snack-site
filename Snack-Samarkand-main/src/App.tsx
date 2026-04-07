import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Home from "@/pages/Home";
import MenuPage from "@/pages/MenuPage";

function NotFound() {
  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center text-center px-4">
      <div>
        <div className="text-6xl mb-6">🍽️</div>
        <h1 className="font-display text-3xl text-white font-bold mb-3">Page introuvable</h1>
        <p className="text-white/60 mb-8">Cette page n'existe pas, mais notre menu est toujours là pour vous!</p>
        <a
          href="/"
          className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-semibold px-6 py-3 rounded-full hover:bg-brand-gold-light transition-colors"
        >
          ← Retour à l'accueil
        </a>
      </div>
    </div>
  );
}

function Layout() {
  const location = useLocation();
  const isMenuPage = location.pathname === "/menu";
  return (
    <>
      {!isMenuPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
      <Toaster
        position="bottom-center"
        theme="dark"
        toastOptions={{
          style: {
            background: "#1A1A1A",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
          },
        }}
      />
    </BrowserRouter>
  );
}
