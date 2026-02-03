import { useNavigate } from "react-router-dom";

function ProfilePanel({ open, onClose }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    onClose();
    navigate("/");
  };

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
          shadow-xl transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="p-5 border-b">
          <h3 className="font-semibold text-lg">Profile</h3>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <p className="text-sm text-gray-500">Logged in as</p>
            <p className="font-medium">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full text-red-600 border border-red-200
                       py-2 rounded-lg hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default ProfilePanel;
