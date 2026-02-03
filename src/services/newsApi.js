import axios from "axios";

const BASE_URL = "http://localhost:5000";

/* =========================
   USER HELPER
========================= */
const getUser = () => {
  const raw = localStorage.getItem("user");
  if (!raw) throw new Error("User not logged in");
  return JSON.parse(raw);
};

/* =========================
   REGION / STATE NEWS
========================= */
export const fetchNewsByRegion = async (region, signal) => {
  const res = await axios.post(
    `${BASE_URL}/rss-news`,
    { region },
    { signal }
  );
  return res.data.articles;
};

export const fetchNewsByCategory = async (category, signal) => {
  const res = await axios.post(
    `${BASE_URL}/rss-news/category`,
    { category },
    { signal }
  );
  return res.data.articles;
};

/* =========================
   ARTICLE DETAIL
========================= */
export const fetchArticleDetail = async ({ link, source }) => {
  const res = await axios.post(`${BASE_URL}/article-detail`, {
    link,
    source,
  });
  return res.data.article;
};

/* =========================
   BOOKMARK APIs
========================= */

/**
 * ✔ Works using existing GET /bookmark
 * ✔ No backend change required
 */
export const checkBookmark = async (link) => {
  const user = JSON.parse(localStorage.getItem("user"));

  const res = await fetch(`${BASE_URL}/bookmark/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      link,
      user_id: user._id
    })
  });

  if (!res.ok) return false;
  const data = await res.json();
  return data.saved;
};

/**
 * ✔ POST /bookmark
 */
export const saveBookmark = async (article) => {
  const user = getUser();

  await fetch(`${BASE_URL}/bookmark`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...article,
      user_id: user._id,
    }),
  });
};

/**
 * ✔ DELETE /bookmark (WITH user_id)
 */
export const removeBookmark = async (link) => {
  const user = getUser();

  await fetch(`${BASE_URL}/bookmark`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      link,
      user_id: user._id,
    }),
  });
};

/* =========================
   FETCH ALL BOOKMARKS
========================= */
export const fetchBookmarks = async () => {
  const user = getUser();

  const res = await fetch(
    `${BASE_URL}/bookmark?user_id=${user._id}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch bookmarks");
  }

  const data = await res.json();
  return data.data || [];
};

/**
 * Alias kept (used by UI)
 */
export const deleteBookmark = async (link) => {
  return removeBookmark(link);
};

/* =========================
   DOWNLOAD
========================= */
export const downloadArticle = async (link) => {
  const res = await fetch(`${BASE_URL}/download`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ link }),
  });

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "article.html";
  a.click();

  window.URL.revokeObjectURL(url);
};

/* =========================
   AUTH
========================= */
export const loginUser = async ({ email, password }) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed");
  return data.user;
};

export const registerUser = async ({ name, email, password }) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Registration failed");
  return data.user;
};
