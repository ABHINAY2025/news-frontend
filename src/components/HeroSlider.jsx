import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HeroSlider({ articles }) {
  const navigate = useNavigate();

  const slides = articles.filter(a => a.image).slice(0, 3);
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  if (slides.length === 0) return null;

  const article = slides[index];

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
      setFade(true);
    }, 300);
  };

  const prev = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + slides.length) % slides.length);
      setFade(true);
    }, 300);
  };

  // 🔁 AUTO LOOP
  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mt-6">

      {/* HERO */}
      <div
        onClick={() =>
          navigate("/article", {
            state: { link: article.link, source: article.source },
          })
        }
        className="relative h-[380px] rounded-2xl overflow-hidden cursor-pointer"
      >
        {/* IMAGE */}
        <img
          src={`http://localhost:5000/proxy-image?url=${encodeURIComponent(
            article.image
          )}`}
          alt=""
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-all duration-700 ease-in-out
            ${fade ? "opacity-100 scale-105" : "opacity-0 scale-100"}
          `}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/10" />

        {/* TEXT */}
        <div
          className={`
            absolute bottom-8 left-8 max-w-xl text-white
            transition-all duration-700
            ${fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <p className="text-xs uppercase mb-2 opacity-80">
            {article.source}
          </p>
          <h1 className="text-3xl font-serif leading-snug">
            {article.title}
          </h1>
          <p className="text-sm mt-2 opacity-80">
            {new Date(article.published).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* ⬅ LEFT */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2
                   w-12 h-12 rounded-full
                   bg-black/50 hover:bg-black/70
                   text-white text-2xl
                   flex items-center justify-center
                   backdrop-blur transition"
      >
        ‹
      </button>

      {/* ➡ RIGHT */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2
                   w-12 h-12 rounded-full
                   bg-black/50 hover:bg-black/70
                   text-white text-2xl
                   flex items-center justify-center
                   backdrop-blur transition"
      >
        ›
      </button>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setFade(false);
              setTimeout(() => {
                setIndex(i);
                setFade(true);
              }, 300);
            }}
            className={`h-2 rounded-full transition-all
              ${i === index ? "w-6 bg-black" : "w-2 bg-gray-300"}
            `}
          />
        ))}
      </div>
    </div>
  );
}
