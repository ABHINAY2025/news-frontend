const categories = [
  "all",
  "politics",
  "technology",
  "sports",
  "business",
  "world",
  "entertainment",
  "science",
  "health"
];

export default function CategoryTabs({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-6 border-b mt-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`pb-3 text-sm capitalize transition
            ${active === cat
              ? "border-b-2 border-black text-black font-medium"
              : "text-gray-500 hover:text-black"}
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
