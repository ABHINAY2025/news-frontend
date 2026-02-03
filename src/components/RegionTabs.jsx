const regions = [
  { id: "india", label: "India" },
  { id: "telangana", label: "Telangana" },
  { id: "karnataka", label: "Karnataka" },
  { id: "maharashtra", label: "Maharashtra" },
  { id: "tamil_nadu", label: "Tamil Nadu" },
];

export default function RegionTabs({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mt-6">
      {regions.map((r) => (
        <button
          key={r.id}
          onClick={() => onChange(r.id)}
          className={`px-4 py-1.5 rounded-full text-sm transition
            ${active === r.id
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
          `}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
