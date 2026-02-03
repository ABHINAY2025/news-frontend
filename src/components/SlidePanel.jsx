function SlidePanel({ open, onClose, title, children }) {
  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity
          ${open ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* PANEL */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-80 bg-white
                    shadow-xl transition-transform duration-300 ease-in-out
                    ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="p-5 border-b flex justify-between items-center">
          <h3 className="font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </>
  );
}

export default SlidePanel;
