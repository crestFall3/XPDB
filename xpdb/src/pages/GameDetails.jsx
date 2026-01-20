import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/detail.css";

const API_KEY = "1702112a68cc41488f7f009b355042fb";

export default function GameDetails() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    const fetchGame = async () => {
      const res = await fetch(
        `https://api.rawg.io/api/games/${id}?key=${API_KEY}`
      );
      const data = await res.json();
      setGame(data);
    };

    const fetchScreens = async () => {
      const res = await fetch(
        `https://api.rawg.io/api/games/${id}/screenshots?key=${API_KEY}`
      );
      const data = await res.json();
      setScreenshots(data.results || []);
    };

    const fetchTrailer = async () => {
      const res = await fetch(
        `https://api.rawg.io/api/games/${id}/movies?key=${API_KEY}`
      );
      const data = await res.json();
      // trailers array -> take the first one
      if (data.results && data.results.length > 0) {
        setTrailer(data.results[0].data.max);
      }
    };

    fetchGame();
    fetchScreens();
    fetchTrailer();
  }, [id]);

  useEffect(() => {
    if (game) {
      document.title = `${game.name} - GameDB`;
    }
  }, [game]);

  if (!game) return <div className="page-container"><p>Loading...</p></div>;

  const bg = game.background_image_additional || game.background_image;

  return (
    <div
      className="details-bg"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="details-overlay">
        <div className="details-container">

          <div className="details-left">
            <img
              className="details-image"
              src={game.background_image}
              alt={game.name}
            />

            <div className="meta">
              <p><strong>Released:</strong> {game.released || "N/A"}</p>
              <p><strong>Rating:</strong> {game.rating || "N/A"}</p>
              <p><strong>Metacritic:</strong> {game.metacritic || "N/A"}</p>
              <p><strong>Developers:</strong> 
                {game.developers?.map(d => d.name).join(", ") || "N/A"}
              </p>
              <p><strong>Platforms:</strong> 
                {game.platforms?.map(p => p.platform.name).join(", ")}
              </p>
              <p><strong>Genres:</strong> 
                {game.genres?.map(g => g.name).join(", ")}
              </p>
            </div>
          </div>

          <div className="details-right">
            <h2>{game.name}</h2>

            <p className="description">{game.description_raw}</p>

            {/* TRAILER SECTION */}
            {trailer && (
              <div className="trailer-section">
                <h3>Trailer</h3>
                <video
                  controls
                  className="trailer-video"
                  src={trailer}
                />
              </div>
            )}

            {/* SCREENSHOTS */}
            {screenshots.length > 0 && (
              <div className="screenshots">
                {screenshots.map((ss) => (
                  <img key={ss.id} src={ss.image} alt="" />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
