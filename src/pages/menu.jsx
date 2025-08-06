import React from "react";
import Container from "../components/container";
const LIST = [
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
  },
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
  },
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
  },
  {
    name: "Jogo Da Velha",
    gameId: 0,
    description: "lorem ipsum dolor sit amet",
  },
];

export default function Menu() {
  // list the games available
  return (
    <Container>
      <ul>
        {LIST.map((game) => (
          <li >
            <button key={game.gameId}>{game.name}</button>
          </li>
        ))}
      </ul>
    </Container>
  );
}
