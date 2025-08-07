import React from "react";
import Container from "../components/container";
import { useNavigate } from "react-router-dom";
const LIST = [
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
    endpoint: "tic-tac-toe",
  },
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
    endpoint: "tic-tac-toe",
  },
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
    endpoint: "tic-tac-toe",
  },
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
    endpoint: "tic-tac-toe",
  },
];

export default function Menu() {
  // navigate on button click
  const navigate = useNavigate();
  const handleClick = (endpoint) => {
    navigate(`/game/${endpoint}`);
  };
  return (
    <Container>
      <ul>
        {LIST.map((game) => (
          <li>
            <button
              key={game.gameId}
              onClick={() => handleClick(game.endpoint)}
            >
              {game.name}
            </button>
          </li>
        ))}
      </ul>
    </Container>
  );
}
