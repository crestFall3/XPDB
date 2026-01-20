import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import Pagination from "../components/Pagination";

const API_KEY = "1702112a68cc41488f7f009b355042fb";

export default function SearchResults() {
  const { query } = useParams(); // get search query from URL
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    document.title = `Search: "${query}" - GamePulse`;
  }, [query]);

  useEffect(() => {
    const fetchSearch = async () => {
      const res = await fetch(
        `https://api.rawg.io/api/games?key=${API_KEY}&search=${encodeURIComponent(query)}&page=${page}`
      );
      const data = await res.json();
      setGames(data.results);
      setTotalPages(Math.ceil(data.count / data.results.length));
    };
    if (query) fetchSearch();
  }, [query, page]);

  return (
    <div className="page-container">
      <h2>Search Results for "{query}"</h2>
      <div className="games-grid">
        {games.map(game => <GameCard key={game.id} game={game} />)}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
