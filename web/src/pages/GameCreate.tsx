import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createGame } from "../api";

export default function GameCreate() {
  const nav = useNavigate();
  const [sport, setSport] = useState("Basketball");
  const [title, setTitle] = useState("Pickup Game");
  const [location, setLocation] = useState("Local Park");
  const [startsAt, setStartsAt] = useState(() => {
    // default: 2 hours from now in local datetime-local format
    const d = new Date(Date.now() + 2 * 60 * 60 * 1000);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  });
  const [maxPlayers, setMaxPlayers] = useState(10);
  const [err, setErr] = useState("");

  return (
    <div>
      <h2>Create Game</h2>

      <div style={{ display: "grid", gap: 10, maxWidth: 420 }}>
        <input value={sport} onChange={(e) => setSport(e.target.value)} placeholder="Sport" />
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" />
        <input value={startsAt} onChange={(e) => setStartsAt(e.target.value)} type="datetime-local" />
        <input
          value={maxPlayers}
          onChange={(e) => setMaxPlayers(Number(e.target.value))}
          type="number"
          min={2}
          max={200}
          placeholder="Max players"
        />

        <button
          onClick={async () => {
            setErr("");
            try {
              const game = await createGame({
                sport,
                title,
                location,
                // convert datetime-local to ISO string
                starts_at: new Date(startsAt).toISOString(),
                max_players: maxPlayers,
              });

              nav(`/games/${game.id}`);
            } catch (e: any) {
              setErr(e?.message ?? String(e));
            }
          }}
        >
          Create
        </button>

        {err && <div>{err}</div>}
      </div>
    </div>
  );
}