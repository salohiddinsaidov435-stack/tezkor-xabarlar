import React from "react";

function BreakingBanner({ news, onSelect }) {
  if (!news) return null;

  return (
    <div
      onClick={() => onSelect(news.id)}
      className="relative group h-[340px] sm:h-[400px] w-full rounded-3xl overflow-hidden cursor-pointer mb-8 shadow-xl shadow-slate-200/60"
    >
      {/* Fon rasmi */}
      <img
        src={news.image}
        alt={news.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Qorong'u gradient qatlam */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />

      {/* Kontent */}
      <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 bg-rose-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg shadow-rose-600/30">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            Tezkor xabar
          </span>
          <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20">
            {news.category}
          </span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 leading-tight max-w-3xl group-hover:text-rose-200 transition-colors">
          {news.title}
        </h2>

        <p className="text-slate-200 text-sm sm:text-base line-clamp-2 max-w-2xl mb-4">
          {news.text}
        </p>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-300 font-medium">
          <span>✍️ {news.author}</span>
          <span>📅 {news.date}</span>
          <span>👁 {news.views} marta ko'rilgan</span>
        </div>
      </div>
    </div>
  );
}

export default BreakingBanner;