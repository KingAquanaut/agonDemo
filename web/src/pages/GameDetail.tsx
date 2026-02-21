import { useParams } from "react-router-dom";

// This page is a placeholder for the game detail view. 
// It currently just displays the game ID from the URL, but it can be expanded to show more details about the game as needed.
export default function GameDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>Game Detail</h2>
      <p>Game ID: {id}</p>
    </div>
  );
}