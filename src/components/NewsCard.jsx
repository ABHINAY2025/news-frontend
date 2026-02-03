import { useNavigate } from "react-router-dom";

function NewsCard({ article }) {
  const navigate = useNavigate();

  const handleRead = () => {
    navigate("/article", {
      state: {
        link: article.link,
        source: article.source
      }
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <h3 className="font-semibold text-lg mb-2">{article.title}</h3>

      <div className="text-xs text-gray-500 mb-2 flex justify-between">
        <span>{article.source}</span>
        <span>{new Date(article.published).toLocaleDateString()}</span>
      </div>

      {article.image && (
        <img
          src={`http://localhost:5000/proxy-image?url=${encodeURIComponent(
            article.image
          )}`}
          alt="news"
          className="w-full h-48 object-cover rounded-lg mb-3"
        />
      )}

      <button
        onClick={handleRead}
        className="mt-auto text-blue-600 text-sm font-medium hover:underline text-left"
      >
        Read full article →
      </button>
    </div>
  );
}

export default NewsCard;
