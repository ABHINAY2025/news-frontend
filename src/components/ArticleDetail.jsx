import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  fetchArticleDetail,
  checkBookmark,
  saveBookmark,
  removeBookmark
} from "../services/newsApi";
import Loader from "../components/Loader";
import { Bookmark } from "lucide-react";

function ArticlePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const link = location.state?.link;
  const source = location.state?.source;

  useEffect(() => {
    if (!link) {
      navigate("/");
      return;
    }

    const loadArticle = async () => {
      const data = await fetchArticleDetail({ link, source });
      setArticle(data);

      const isSaved = await checkBookmark(data.link);
      setSaved(isSaved);

      setLoading(false);
    };

    loadArticle();
  }, [link, source, navigate]);

  const toggleBookmark = async () => {
    if (saving) return;
    setSaving(true);

    try {
      if (saved) {
        await removeBookmark(article.link);
        setSaved(false);
      } else {
        await saveBookmark({
          title: article.title,
          link: article.link,
          image: article.image,
          source: article.source,
          article_date: article.published
        });
        setSaved(true);
      }
    } catch (err) {
      console.error("Bookmark toggle failed", err);
    } finally {
      setTimeout(() => setSaving(false), 300);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 text-sm mb-2"
          >
            ← Back
          </button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {article.title}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {article.source} •{" "}
                {new Date(article.published).toLocaleDateString()}
              </p>
            </div>

            {/* BOOKMARK */}
            <button
              onClick={toggleBookmark}
              disabled={saving}
              title={saved ? "Remove bookmark" : "Save article"}
              className={`relative mt-1 transition-transform duration-200
                ${saved
                  ? "text-yellow-400 scale-110"
                  : "text-gray-400 hover:text-black hover:scale-110"}
              `}
            >
              {saving && (
                <span className="absolute inset-0 rounded-full bg-yellow-300/30 animate-ping" />
              )}

              {saving && !saved && (
                <span className="absolute left-1/2 -top-3 -translate-x-1/2
                                 text-yellow-500 font-bold text-sm animate-bounce">
                  +
                </span>
              )}

              <Bookmark
                size={22}
                fill={saved ? "currentColor" : "none"}
                className="relative z-10"
              />
            </button>
          </div>
        </div>
      </header>

      {/* BODY */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT: ARTICLE */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            {article.image && (
              <img
                src={`http://localhost:5000/proxy-image?url=${encodeURIComponent(
                  article.image
                )}`}
                alt="news"
                className="w-full rounded-xl mb-6"
              />
            )}

            <div className="prose max-w-none text-gray-800 whitespace-pre-line">
              {article.content}
            </div>
          </div>

          {/* RIGHT: ACTIONS */}
          <aside className="lg:col-span-1">
            <div className="sticky top-6 bg-white rounded-xl shadow-sm p-5 space-y-4">

              <h3 className="font-semibold text-gray-800">
                🧠 AI Actions
              </h3>

              <button
                className="w-full bg-blue-600 text-white py-2 rounded-lg
                           hover:bg-blue-700 transition"
              >
                Summarize Article
              </button>

              <button
                className="w-full bg-gray-900 text-white py-2 rounded-lg
                           hover:bg-gray-800 transition"
              >
                Compare With Other Sources
              </button>

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
export default ArticlePage;