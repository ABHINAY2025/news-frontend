function ComparisonView({ articles }) {
  if (!articles || articles.length < 2) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl mt-10 p-6">
      <h2 className="text-lg font-semibold text-blue-700 mb-4">
        🧠 News Comparison
      </h2>

      <div className="space-y-2">
        {articles.map((a, index) => (
          <p key={index} className="text-sm text-gray-800">
            <span className="font-semibold">{a.source}:</span>{" "}
            {a.unique_point ||
              "This source presents the story from its own editorial perspective."}
          </p>
        ))}
      </div>
    </div>
  );
}

export default ComparisonView;
