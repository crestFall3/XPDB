import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import Trending from "./pages/Trending";
import Releases from "./pages/Releases";
import GameDetails from "./pages/GameDetails";
import Footer from "./components/Footer";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/releases" element={<Releases />} />
        <Route path="/search/:query" element={<SearchResults />} />
        <Route path="/game/:id" element={<GameDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
