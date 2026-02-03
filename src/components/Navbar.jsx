import { Bell } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import ProfilePanel from "./ProfilePanel";
import NotificationPanel from "./NotificationPanel";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#f5f5f4] border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* LEFT */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/home")}
          >
            <div className="w-9 h-9 rounded-lg bg-black text-white
                            flex items-center justify-center font-semibold">
              N
            </div>
            <span className="font-semibold text-lg tracking-tight">
              NewsFlow
            </span>
          </div>

          {/* CENTER */}
          <div className="flex items-center gap-10 text-sm text-gray-600">
            <NavItem
              active={location.pathname === "/home"}
              onClick={() => navigate("/home")}
            >
              Home
            </NavItem>

            <NavItem
              active={location.pathname === "/bookmarks"}
              onClick={() => navigate("/bookmarks")}
            >
              Bookmarks
            </NavItem>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">
            {/* NOTIFICATIONS */}
            <IconButton
              onClick={() => {
                setShowNotifications(true);
                setShowProfile(false);
              }}
            >
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5
                              bg-orange-400 rounded-full" />
            </IconButton>

            {/* PROFILE */}
            <button
              onClick={() => {
                setShowProfile(true);
                setShowNotifications(false);
              }}
              className="w-9 h-9 rounded-full bg-gray-300
                         flex items-center justify-center
                         text-sm font-medium"
            >
              A
            </button>
          </div>
        </div>
      </nav>

      {/* PANELS */}
      <NotificationPanel
        open={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      <ProfilePanel
        open={showProfile}
        onClose={() => setShowProfile(false)}
      />
    </>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function NavItem({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative pb-1 transition
        ${active ? "text-black font-medium" : "hover:text-black"}
      `}
    >
      {children}
      {active && (
        <span className="absolute left-0 -bottom-2 w-full h-0.5 bg-black" />
      )}
    </button>
  );
}

function IconButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative text-gray-600 hover:text-black transition"
    >
      {children}
    </button>
  );
}

export default Navbar;
