import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useUiStore } from "./store/uiStore";
import NavBar from "./components/NavBar";
import Catalog from "./pages/Catalog";
import StatusList from "./pages/StatusList";
import ItemDetail from "./pages/ItemDetail";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  // read a single primitive, not the whole store
  const theme = useUiStore((s) => s.theme);

  // sync theme to a class on <html> so the dark: variant applies
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="min-h-screen bg-[#efe6d1] text-[#43392a] dark:bg-[#2b261e] dark:text-[#ece2cd]">
      <NavBar />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/items/:id" element={<ItemDetail />} />
          <Route path="/list/:status" element={<StatusList />} />
          <Route path="/about" element={<About />} />
          {/* catch-all must be last or it matches every url */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
