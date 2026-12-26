import React from "react";

function NewsCard({ news, onSelect, darkMode }) {
  return (
    <div
      onClick={() => onSelect(news.id)}
      className={`group rounded-3xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col border hover:-translate-y-1.5 ${
        darkMode
          ? "bg-slate-900/90 border-slate-800 hover:border-rose-500/50 hover:shadow-2xl hover:shadow-rose-500/10"
          : "bg-white border-slate-100 shadow-md shadow-slate-200/50 hover:shadow-2xl hover:shadow-rose-500/10"
      }`}
    >
      {/* Rasm qismi */}
      <div className="relative h-52 overflow-hidden bg-slate-800">
        <img
          src={news.image}
          alt={news.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
        {/* Nozik qorong'u gradient qatlam */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-rose-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {news.category}
        </span>

        {news.video && (
          <span className="absolute top-4 right-4 bg-rose-600/90 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
            ▶ Video
          </span>
        )}
      </div>

      {/* Matn qismi */}
      <div className="p-5 flex flex-col flex-1">
        <h3
          className={`text-lg font-extrabold mb-2 leading-snug transition-colors group-hover:text-rose-500 ${
            darkMode ? "text-slate-100" : "text-slate-900"
          }`}
        >
          {news.title}
        </h3>
        <p
          className={`text-sm mb-5 line-clamp-2 flex-1 leading-relaxed ${
            darkMode ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {news.text}
        </p>

        {/* Pastki ma'lumotlar */}
        <div
          className={`flex items-center justify-between text-xs font-medium pt-4 border-t ${
            darkMode
              ? "border-slate-800 text-slate-400"
              : "border-slate-100 text-slate-400"
          }`}
        >
          <div
            className={`flex items-center gap-2 ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-white flex items-center justify-center font-bold text-[10px]">
              {news.author.charAt(0).toUpperCase()}
            </span>
            <span className="truncate max-w-[110px]">{news.author}</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span>👁 {news.views}</span>
            <span>{news.date.split(" ")[0]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;