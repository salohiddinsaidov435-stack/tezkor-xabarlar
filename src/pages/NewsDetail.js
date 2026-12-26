import React from "react";

function NewsDetail({ news, onBack }) {
  return (
    <article className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 max-w-4xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition cursor-pointer"
      >
        ← Orqaga qaytish
      </button>

      <div className="mb-3">
        <span className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
          {news.category}
        </span>
      </div>

      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 leading-tight">
        {news.title}
      </h2>

      <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500 mb-6 pb-4 border-b border-slate-100">
        <span>✍️ {news.author}</span>
        <span>📅 {news.date}</span>
        <span>👁 {news.views} marta ko'rilgan</span>
      </div>

      {news.video ? (
        <div className="mb-6 rounded-2xl overflow-hidden shadow-md bg-black">
          <video
            src={news.video}
            poster={news.image}
            controls
            className="w-full max-h-[450px]"
          >
            Brauzeringiz videoni qo'llab-quvvatlamaydi.
          </video>
        </div>
      ) : (
        <img
          src={news.image}
          alt={news.title}
          className="w-full max-h-[420px] object-cover rounded-2xl mb-6"
        />
      )}

      <p className="text-base md:text-lg text-slate-700 leading-relaxed">
        {news.text}
      </p>
    </article>
  );
}

export default NewsDetail;