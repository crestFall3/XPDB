import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import Pagination from "../components/Pagination";

const API_KEY = "1702112a68cc41488f7f009b355042fb";

export default function Trending() {
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    document.title = "Trending Games - GameDB";

    const fetchTrending = async () => {
      // trending = ordering by "-added" (recently added/popular)
      const res = await fetch(
        `https://api.rawg.io/api/games?key=${API_KEY}&ordering=-added&page=${page}`
      );
      const data = await res.json();
      setGames(data.results);
      setTotalPages(Math.ceil(data.count / data.results.length));
    };

    fetchTrending();
  }, [page]);

  return (
    <div className="page-container">
      <h2>Trending Games</h2>
      <div className="games-grid">
        {games.map((g) => <GameCard key={g.id} game={g} />)}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
