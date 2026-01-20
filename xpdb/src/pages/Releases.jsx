import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import Pagination from "../components/Pagination";

const API_KEY = "1702112a68cc41488f7f009b355042fb";

export default function Releases() {
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    document.title = "New Releases - GameDB";

    const fetchReleases = async () => {
      // get games released in last 3 months
      const now = new Date();
      const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
      const dateFrom = threeMonthsAgo.toISOString().split("T")[0];
      const dateTo = now.toISOString().split("T")[0];

      const res = await fetch(
        `https://api.rawg.io/api/games?key=${API_KEY}&dates=${dateFrom},${dateTo}&ordering=-released&page=${page}`
      );
      const data = await res.json();
      setGames(data.results);
      setTotalPages(Math.ceil(data.count / data.results.length));
    };

    fetchReleases();
  }, [page]);

  return (
    <div className="page-container">
      <h2>New Releases</h2>
      <div className="games-grid">
        {games.map((g) => <GameCard key={g.id} game={g} />)}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
