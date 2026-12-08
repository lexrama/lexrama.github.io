import { ThemeProvider } from "./context/ThemeContext";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { Header } from "../src/components/Header";
import { Home } from "./pages/Home";
import { DigitalPage, FilmPage, Photography } from "./pages/Photography";

export default function App() {
  return (
    <ThemeProvider>
      <Router basename={`/${process.env.PUBLIC_URL}`}>
        <Header />
        <Routes>
          <Route path="" element={<Home />} />
          <Route path="photos" element={<Photography />} />
          <Route path="photos/digital" element={<DigitalPage />} />
          <Route path="photos/film" element={<FilmPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
