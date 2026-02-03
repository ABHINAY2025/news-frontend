import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import ArticlePage from "./components/ArticleDetail";
import Bookmarks from "./components/Bookmarks";
import Login from "./pages/Login";

/* 🔒 Route Guard */
function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user");
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  const location = useLocation();

  // ❌ Hide navbar on login page
  const hideNavbar = location.pathname === "/";

  return (
    <div className="min-h-screen bg-white">
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* 🔓 Public */}
        <Route path="/" element={<Login />} />

        {/* 🔒 Protected */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/article"
          element={
            <ProtectedRoute>
              <ArticlePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookmarks"
          element={
            <ProtectedRoute>
              <Bookmarks />
            </ProtectedRoute>
          }
        />

        {/* ❌ Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
