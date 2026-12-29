import React, { useState, useEffect, useCallback } from "react";
import NewsCard from "./components/NewsCard";
import BreakingBanner from "./components/BreakingBanner";
import NewsDetail from "./pages/NewsDetail";
import AddNews from "./pages/AddNews";
import SnowEffect from "./components/SnowEffect";
import Snowman from "./components/Snowman";
import FestiveDecoration from "./components/FestiveDecoration";
import FestiveLottie from "./components/FestiveLottie";

const API_KEY =
  process.env.REACT_APP_GNEWS_API_KEY || "64a6d29cd1ca031d0604e181fafca790";

const SNOWMAN_LOTTIE_SRC = "/animations/snowman.lottie";
const GARLAND_LOTTIE_SRC = "/animations/garland.lottie";

const CATEGORY_MAP = {
  Barchasi: "technology",
  Texnologiya: "technology",
  "Ta'lim": "science",
  Kibersport: "sports",
  Iqtisodiyot: "business",
};

function App() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState("home");
  const [activeNewsId, setActiveNewsId] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [useLottieSnowman, setUseLottieSnowman] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const categories = [
    "Barchasi",
    "Texnologiya",
    "Ta'lim",
    "Kibersport",
    "Iqtisodiyot",
  ];

  const fetchFromGNews = useCallback(async (category, signal) => {
    setLoading(true);
    setError(null);

    try {
      const apiCategory = CATEGORY_MAP[category] || "technology";
      const url = `https://gnews.io/api/v4/top-headlines?category=${encodeURIComponent(
        apiCategory
      )}&lang=en&max=10&apikey=${encodeURIComponent(API_KEY)}`;

      const response = await fetch(url, { signal });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const apiMsg =
          Array.isArray(data?.errors) && data.errors.length > 0
            ? data.errors.join(", ")
            : data?.message || `HTTP ${response.status}`;
        throw new Error(`GNews API xatosi: ${apiMsg}`);
      }

      if (!Array.isArray(data.articles) || data.articles.length === 0) {
        throw new Error("GNews API dan yangilik qaytmadi.");
      }

      const formatted = data.articles.map((article, index) => ({
        id: `${category}-${index + 1}`,
        title: article.title,
        text:
          article.content ||
          article.description ||
          "To'liq matn mavjud emas.",
        url: article.url,
        category: category === "Barchasi" ? "Texnologiya" : category,
        author: article.source?.name || "GNews",
        date: article.publishedAt
          ? article.publishedAt.replace("T", " ").slice(0, 16)
          : new Date().toISOString().replace("T", " ").slice(0, 16),
        image:
          article.image ||
          "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800",
        views: Math.floor(Math.random() * 1500) + 100,
      }));

      setNewsList(formatted);
    } catch (err) {
      if (err.name === "AbortError") return;
      setNewsList([]);
      setError(err.message || "API dan ma'lumot olib bo'lmadi.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchFromGNews(selectedCategory, controller.signal);
    return () => controller.abort();
  }, [selectedCategory, fetchFromGNews]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowTopBtn(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectNews = (id) => {
    setNewsList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, views: (item.views || 0) + 1 } : item
      )
    );
    setActiveNewsId(id);
    setCurrentPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddNews = (newPost) => {
    setNewsList((prev) => [newPost, ...prev]);
    setCurrentPage("home");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeNews = newsList.find((item) => item.id === activeNewsId);

  const trendingNews = [...newsList]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);

  const filteredNews = newsList.filter((item) =>
    (item.title || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const bgImageUrl = `${process.env.PUBLIC_URL || ""}/winter-bg.jpg`;

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-slate-100"
          : "bg-gradient-to-br from-slate-50 via-white to-rose-50/40 text-slate-900"
      }`}
    >
      <SnowEffect />

      {useLottieSnowman ? (
        <div className="fixed bottom-1 right-2 z-40 pointer-events-none">
          <FestiveLottie
            src={SNOWMAN_LOTTIE_SRC}
            className="w-28 h-28 sm:w-32 sm:h-32"
          />
        </div>
      ) : (
        <Snowman />
      )}

      {darkMode && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0 bg-center bg-no-repeat opacity-50"
            style={{
              backgroundImage: `url("${bgImageUrl}")`,
              backgroundSize: "cover",
            }}
          />
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[2px]" />
        </div>
      )}

      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-rose-600 via-orange-500 to-amber-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {newsList.length > 0 && (
        <div className="relative z-10 bg-slate-900/90 backdrop-blur-md text-white py-2 overflow-hidden border-b border-slate-800/80">
          <div className="flex items-center max-w-6xl mx-auto px-4">
            <span className="shrink-0 bg-rose-600 text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded mr-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              LIVE
            </span>
            <div className="overflow-hidden flex-1">
              <div className="animate-marquee gap-10 text-xs font-medium text-slate-300">
                {[...newsList, ...newsList].map((item, idx) => (
                  <span
                    key={`${item.id}-${idx}`}
                    onClick={() => handleSelectNews(item.id)}
                    className="hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    • {item.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
          darkMode
            ? "bg-slate-950/70 border-slate-800/80"
            : "bg-white/80 border-slate-200/70"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div
            onClick={() => setCurrentPage("home")}
            className="relative flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-orange-500 flex items-center justify-center text-white text-xl shadow-lg shadow-rose-500/30 group-hover:rotate-6 transition-transform">
              ⚡
            </div>
            <div>
              <h1
                className={`text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${
                  darkMode
                    ? "from-white to-rose-400"
                    : "from-slate-900 to-rose-600"
                }`}
              >
                TEZKOR XABARLAR
              </h1>
              <p className="text-[11px] font-medium text-slate-400 -mt-1">
                So'nggi va ishonchli yangiliklar
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {currentPage === "home" && (
              <div className="relative flex-1 sm:w-60">
                <FestiveDecoration
                  width={255}
                  height={56}
                  dropLeft={34}
                  dropRight={34}
                  className="absolute -top-3 -left-1 z-20"
                />
                <input
                  type="text"
                  placeholder="Yangilik qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-4 pr-10 py-2.5 text-sm rounded-xl outline-none transition-all border ${
                    darkMode
                      ? "bg-slate-900/80 border-slate-800 text-white placeholder-slate-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10"
                      : "bg-slate-100/80 border-transparent focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10"
                  }`}
                />
                <span className="absolute right-3.5 top-2.5 text-slate-400 text-sm">
                  🔍
                </span>
              </div>
            )}

            <div className="relative">
              <FestiveDecoration
                width={56}
                height={52}
                dropLeft={34}
                dropRight={34}
                className="absolute -top-3 -left-1 z-20"
              />
              <button
                onClick={() => setDarkMode(!darkMode)}
                title={darkMode ? "Kunduzgi rejim" : "Tungi rejim"}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 text-yellow-400 hover:bg-slate-800"
                    : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
            </div>

            <div className="relative">
              <FestiveDecoration
                width={155}
                height={56}
                dropLeft={34}
                dropRight={34}
                className="absolute -top-3 -left-1 z-20"
              />
              <button
                onClick={() =>
                  setCurrentPage(currentPage === "add" ? "home" : "add")
                }
                className="px-5 py-2.5 text-sm font-bold bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-700 hover:to-orange-600 text-white rounded-xl shadow-lg shadow-rose-500/25 active:scale-95 transition-all cursor-pointer"
              >
                {currentPage === "add" ? "← Bosh sahifa" : "+ Xabar qo'shish"}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {currentPage === "add" && (
          <AddNews
            onAdd={handleAddNews}
            onCancel={() => setCurrentPage("home")}
          />
        )}

        {currentPage === "detail" && activeNews && (
          <NewsDetail
            news={activeNews}
            onBack={() => setCurrentPage("home")}
          />
        )}

        {currentPage === "home" && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="text-xl font-extrabold flex items-center gap-2">
                <span className="w-2 h-6 rounded-full bg-gradient-to-b from-rose-600 to-orange-500 inline-block" />
                So'nggi yangiliklar
              </h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-md shadow-rose-600/25"
                        : darkMode
                        ? "bg-slate-900/80 text-slate-300 border border-slate-800 hover:bg-slate-800"
                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {loading && (
              <div className="space-y-8 animate-pulse">
                <div className="h-[340px] w-full rounded-3xl bg-slate-800" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((n) => (
                      <div key={n} className="h-80 rounded-3xl bg-slate-800" />
                    ))}
                  </div>
                  <div className="lg:col-span-4 h-80 rounded-3xl bg-slate-800" />
                </div>
              </div>
            )}

            {!loading && error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-6 rounded-3xl text-center max-w-lg mx-auto my-10">
                <p className="font-bold text-lg mb-2">⚠️ GNews API xatosi</p>
                <p className="text-sm mb-4">{error}</p>
                <button
                  onClick={() => fetchFromGNews(selectedCategory)}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold cursor-pointer"
                >
                  Qayta urinish
                </button>
              </div>
            )}

            {!loading && !error && newsList.length > 0 && (
              <>
                <div className="relative pt-5">
                  <FestiveLottie
                    src={GARLAND_LOTTIE_SRC}
                    className="absolute -top-6 -left-2 z-30 w-56 h-32"
                  />
                  <FestiveLottie
                    src={GARLAND_LOTTIE_SRC}
                    className="absolute -top-6 -right-2 z-30 w-56 h-32 scale-x-[-1]"
                  />
                  <BreakingBanner
                    news={newsList[0]}
                    onSelect={handleSelectNews}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {filteredNews.length > 0 ? (
                        filteredNews.map((item) => (
                          <NewsCard
                            key={item.id}
                            news={item}
                            onSelect={handleSelectNews}
                            darkMode={darkMode}
                          />
                        ))
                      ) : (
                        <div
                          className={`col-span-full text-center py-16 rounded-3xl border ${
                            darkMode
                              ? "bg-slate-900/80 border-slate-800"
                              : "bg-white border-slate-100"
                          }`}
                        >
                          <p className="text-4xl mb-3">🧐</p>
                          <p className="font-semibold text-lg text-slate-400">
                            Qidiruv bo'yicha yangilik topilmadi.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <aside className="lg:col-span-4">
                    <div
                      className={`sticky top-24 p-6 rounded-3xl border backdrop-blur-md ${
                        darkMode
                          ? "bg-slate-900/80 border-slate-800/80"
                          : "bg-white border-slate-100 shadow-md shadow-slate-200/40"
                      }`}
                    >
                      <h3 className="text-lg font-extrabold mb-5 flex items-center gap-2">
                        <span className="text-rose-500">🔥</span> Ko'p o'qilganlar
                      </h3>

                      <div className="space-y-5">
                        {trendingNews.map((item, index) => (
                          <div
                            key={item.id}
                            onClick={() => handleSelectNews(item.id)}
                            className="flex gap-4 items-start group cursor-pointer"
                          >
                            <span className="text-3xl font-black text-rose-500/30 group-hover:text-rose-500 transition-colors leading-none">
                              0{index + 1}
                            </span>
                            <div className="flex-1">
                              <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">
                                {item.category}
                              </span>
                              <h4
                                className={`text-sm font-bold leading-snug mt-0.5 group-hover:text-rose-500 transition-colors ${
                                  darkMode ? "text-slate-100" : "text-slate-800"
                                }`}
                              >
                                {item.title}
                              </h4>
                              <p className="text-xs text-slate-400 mt-1.5">
                                👁 {item.views} marta ko'rilgan
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </aside>
                </div>
              </>
            )}
          </>
        )}
      </main>

      {showTopBtn && (
        <button
          onClick={scrollToTop}
          title="Tepaga qaytish"
          className="fixed bottom-28 right-3 z-50 w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-600 to-orange-500 text-white shadow-lg shadow-rose-500/40 flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition-all cursor-pointer"
        >
          ↑
        </button>
      )}

      <footer
        className={`relative z-10 mt-16 border-t py-6 text-center text-sm ${
          darkMode
            ? "border-slate-800/80 bg-slate-950/60 text-slate-400"
            : "border-slate-200/70 bg-white/60 text-slate-500"
        }`}
      >
        © {new Date().getFullYear()}{" "}
        <span className="font-bold text-rose-500">Tezkor Xabarlar</span>. Barcha
        huquqlar himoyalangan.
      </footer>
    </div>
  );
}

export default App; 


