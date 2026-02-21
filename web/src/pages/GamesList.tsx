import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listGames } from "../api";
import type { Game } from "../api";

// This page displays a list of upcoming games. 
// It fetches the games from the API when the component mounts and handles any errors that may occur during the fetch.
export default function GamesList() {
  const [games, setGames] = useState<Game[]>([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        setGames(await listGames());
      } catch (e: any) {
        setErr(e?.message ?? String(e));
      }
    })();
  }, []);

  return (
    <div>
      <h2>Upcoming Games</h2>
      {err && <div>{err}</div>}
      {!err && games.length === 0 && <div>No upcoming games yet.</div>}

      <ul style={{ display: "grid", gap: 10, padding: 0, listStyle: "none" }}>
        {games.map((g) => (
          <li key={g.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
            <div><b>{g.title}</b> ({g.sport})</div>
            <div>{new Date(g.starts_at).toLocaleString()}</div>
            <div>{g.location}</div>
            <div>{g.players_count} / {g.max_players} players</div>
            <Link to={`/games/${g.id}`}>View</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}