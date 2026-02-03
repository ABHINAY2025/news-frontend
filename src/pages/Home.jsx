import { useEffect } from "react";
import { useNews } from "../context/NewsContext";
import NewsCard from "../components/NewsCard";
import SkeletonGrid from "../components/SkeletonGrid";
import RegionTabs from "../components/RegionTabs";
import CategoryTabs from "../components/CategoryTabs";
import HeroSlider from "../components/HeroSlider";

function Home() {
  // 🔑 EVERYTHING comes from context now
  const {
    articles,
    loading,
    loadNews,
    region,
    category,
  } = useNews();

  // 🔒 Initial load ONLY if nothing is loaded yet
  useEffect(() => {
    if (articles.length === 0) {
      loadNews("region", region);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4">

      {/* HERO SECTION */}
      {!loading && articles.length > 0 && (
        <HeroSlider articles={articles.slice(0, 3)} />
      )}

      {/* REGION FILTER */}
      <RegionTabs
        active={region}
        onChange={(r) => loadNews("region", r)}
      />

      {/* CATEGORY FILTER */}
      <CategoryTabs
        active={category}
        onChange={(c) => loadNews("category", c)}
      />

      {/* CONTENT */}
      {loading ? (
        <SkeletonGrid />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {articles.map((article) => (
            <NewsCard
              key={`${article.source}-${article.link}`}
              article={article}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;