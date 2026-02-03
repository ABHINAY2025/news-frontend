import { useState } from "react";

function NewsSelector({ onFetch, loading }) {
  const [mode, setMode] = useState("region");
  const [value, setValue] = useState("india");

  return (
    <div className="flex flex-wrap gap-4 items-center mt-4">

      {/* MODE SELECT */}
      <select
        value={mode}
        onChange={(e) => {
          const newMode = e.target.value;
          setMode(newMode);
          setValue(newMode === "region" ? "india" : "sports");
        }}
        className="border rounded-lg px-4 py-2"
        disabled={loading}
      >
        <option value="region">Region / State</option>
        <option value="category">Category</option>
      </select>

      {/* VALUE SELECT */}
      <select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="border rounded-lg px-4 py-2"
        disabled={loading}
      >
        {mode === "region" ? (
          <>
            <option value="india">India</option>
            <option value="world">World</option>
            <option value="telangana">Telangana</option>
            <option value="andhra_pradesh">Andhra Pradesh</option>
            <option value="tamil_nadu">Tamil Nadu</option>
            <option value="karnataka">Karnataka</option>
            <option value="kerala">Kerala</option>
            <option value="maharashtra">Maharashtra</option>
          </>
        ) : (
          <>
            <option value="sports">Sports</option>
            <option value="business">Business</option>
            <option value="science">Science</option>
            <option value="entertainment">Entertainment</option>
            <option value="technology">Technology</option>
            <option value="politics">Politics</option>
            <option value="lifestyle">Lifestyle</option>
          </>
        )}
      </select>

      {/* FETCH BUTTON */}
      <button
        onClick={() => {
          if (!loading) {
            onFetch(mode, value);
          }
        }}
        disabled={loading}
        className={`px-5 py-2 rounded-lg text-white transition
          ${loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"}
        `}
      >
        {loading ? "Loading..." : "Fetch News"}
      </button>

    </div>
  );
}

export default NewsSelector;
