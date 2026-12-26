import React, { useState } from "react";

function AddNews({ onAdd, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    text: "",
    category: "Texnologiya",
    author: "",
    image: "",
    video: "",
  });

  const categories = ["Texnologiya", "Ta'lim", "Kibersport", "Iqtisodiyot"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.text.trim()) return;

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(
      now.getHours()
    ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const newPost = {
      id: Date.now(),
      title: formData.title,
      text: formData.text,
      category: formData.category,
      author: formData.author || "Admin",
      date: formattedDate,
      image:
        formData.image ||
        "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800",
      video: formData.video,
      views: 0,
    };

    onAdd(newPost);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          ➕ Yangi xabar qo'shish
        </h2>
        <button
          onClick={onCancel}
          className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
        >
          Bekor qilish
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Sarlavha (title)
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Masalan: Yangi texnologiya e'lon qilindi"
            required
            className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Kategoriya (category)
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500 bg-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Muallif (author)
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Ismingiz"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Rasm havolasi (image URL)
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Video havolasi (ixtiyoriy, .mp4 URL)
          </label>
          <input
            type="url"
            name="video"
            value={formData.video}
            onChange={handleChange}
            placeholder="https://.../video.mp4"
            className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Xabar matni (text)
          </label>
          <textarea
            name="text"
            value={formData.text}
            onChange={handleChange}
            rows="5"
            placeholder="Yangilikning to'liq matnini kiriting..."
            required
            className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl transition cursor-pointer"
        >
          E'lon qilish
        </button>
      </form>
    </div>
  );
}

export default AddNews;