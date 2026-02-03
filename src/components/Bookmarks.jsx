import { Download, Share2, Trash2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchBookmarks,
  deleteBookmark,
  downloadArticle
} from "../services/newsApi";

function Bookmarks() {
  const navigate = useNavigate();

  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 track action loading per item
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await fetchBookmarks();
      setBookmarks(data);
      setLoading(false);
    }
    load();
  }, []);

  const handleShare = async (article) => {
    if (navigator.share) {
      await navigator.share({
        title: article.title,
        url: article.link,
      });
    } else {
      navigator.clipboard.writeText(article.link);
      alert("Link copied");
    }
  };

  const handleRemove = async (link) => {
    setActionLoading(link);
    await deleteBookmark(link);
    setBookmarks((prev) =>
      prev.filter((item) => item.link !== link)
    );
    setActionLoading(null);
  };

  const handleDownload = async (link) => {
    setActionLoading(link);
    await downloadArticle(link);
    setActionLoading(null);
  };

  /* ---------------- SKELETON ---------------- */

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 mt-6 space-y-4">
        <h1 className="text-2xl font-semibold mb-6">
          Bookmarked News
        </h1>

        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex gap-4 py-4 animate-pulse"
          >
            <div className="w-24 h-16 bg-gray-200 rounded-md" />

            <div className="flex-1 space-y-2">
              <div className="w-24 h-3 bg-gray-200 rounded" />
              <div className="w-full h-4 bg-gray-200 rounded" />
            </div>

            <div className="w-20 h-4 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-5xl mx-auto px-4 mt-6">
      <h1 className="text-2xl font-semibold mb-6">
        Bookmarked News
      </h1>

      {bookmarks.length === 0 ? (
        <p className="text-gray-500">
          No bookmarked articles.
        </p>
      ) : (
        <ul className="divide-y">
          {bookmarks.map((article) => {
            const isBusy = actionLoading === article.link;

            return (
              <li
                key={article.link}
                className="flex gap-4 py-4 items-center"
              >
                {/* IMAGE */}
                <img
                  src={`http://localhost:5000/proxy-image?url=${encodeURIComponent(
                    article.image
                  )}`}
                  alt=""
                  className="w-24 h-16 object-cover rounded-md
                             flex-shrink-0 cursor-pointer"
                  onClick={() =>
                    navigate("/article", {
                      state: {
                        link: article.link,
                        source: article.source
                      }
                    })
                  }
                />

                {/* TITLE */}
                <div
                  className="flex-1 cursor-pointer"
                  onClick={() =>
                    navigate("/article", {
                      state: {
                        link: article.link,
                        source: article.source
                      }
                    })
                  }
                >
                  <p className="text-sm text-gray-500">
                    {article.source}
                  </p>
                  <h3 className="font-medium leading-snug hover:underline">
                    {article.title}
                  </h3>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-4 text-gray-600">
                  {/* DOWNLOAD */}
                  <button
                    onClick={() => handleDownload(article.link)}
                    disabled={isBusy}
                    title="Download"
                    className="hover:text-black disabled:opacity-50"
                  >
                    {isBusy ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Download size={18} />
                    )}
                  </button>

                  {/* SHARE */}
                  <button
                    onClick={() => handleShare(article)}
                    disabled={isBusy}
                    title="Share"
                    className="hover:text-black disabled:opacity-50"
                  >
                    <Share2 size={18} />
                  </button>

                  {/* REMOVE */}
                  <button
                    onClick={() => handleRemove(article.link)}
                    disabled={isBusy}
                    title="Remove bookmark"
                    className="hover:text-red-600 disabled:opacity-50"
                  >
                    {isBusy ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Trash2 size={18} />
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Bookmarks;
