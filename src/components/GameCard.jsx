import { Link } from "react-router-dom";
import "../styles/card.css";

export default function GameCard({ game }) {
  const imageUrl = game.background_image;

  return (
    <div className="game-card">
      <Link to={`/game/${game.id}`} className="game-card-link">
        <img src={imageUrl} alt={game.name} />

        <div className="card-content">
          <h3>{game.name}</h3>

          <div className="meta-score">
            {game.metacritic ? (
              <span className="meta-badge">{game.metacritic}</span>
            ) : (
              <span className="meta-none">N/A</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
