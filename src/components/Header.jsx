import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.tsx";

const navLink =
  "no-underline text-muted hover:text-ink bg-transparent border-none p-0 cursor-pointer font-mono text-sm";

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToExperience = () => {
    const go = () =>
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(go, 50);
    } else {
      go();
    }
  };

  return (
    <header className="max-w-3xl mx-auto px-6 pt-8 pb-4 flex items-baseline justify-between gap-6">
      <Link to="/" className="no-underline text-2xl">
        alexa. ✨
      </Link>
      <nav className="flex items-baseline gap-5">
        <button onClick={scrollToExperience} className={navLink}>
          work
        </button>
        <Link
          to="/photos"
          className={`${navLink} ${
            location.pathname.startsWith("/photos") ? "!text-ink" : ""
          }`}
        >
          photos
        </Link>
        <button
          onClick={toggleTheme}
          className={navLink}
          aria-label="Toggle theme"
        >
          {theme === "light" ? "dark" : "light"}
        </button>
      </nav>
    </header>
  );
};
