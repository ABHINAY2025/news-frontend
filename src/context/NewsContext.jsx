import { createContext, useContext, useRef, useState } from "react";
import {
  fetchNewsByRegion,
  fetchNewsByCategory,
} from "./../services/newsApi";

const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 NEW: persist filters globally
  const [region, setRegion] = useState("telangana");
  const [category, setCategory] = useState("all");

  const controllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const loadNews = async (mode, value) => {
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    const requestId = ++requestIdRef.current;
    setLoading(true);

    try {
      let data = [];

      if (mode === "region") {
        setRegion(value);
        setCategory("all");
        data = await fetchNewsByRegion(value, controller.signal);
      } else {
        setCategory(value);
        data = await fetchNewsByCategory(value, controller.signal);
      }

      if (requestId === requestIdRef.current) {
        setArticles(data);
      }
    } catch (err) {
      if (err?.code !== "ERR_CANCELED") {
        console.error(err);
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  return (
    <NewsContext.Provider
      value={{
        articles,
        loading,
        region,
        category,
        loadNews,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};


export const useNews = () => useContext(NewsContext);
