import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll on route change
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    // Scroll on first page load (refresh)
    window.addEventListener("load", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
    return () => {
      window.removeEventListener("load", () => {
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    };
  }, []);

  return null;
};

export default ScrollToTop;
