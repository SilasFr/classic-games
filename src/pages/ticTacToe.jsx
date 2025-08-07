import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Container from "../components/container";

export default function TicTacToe() {
  const initGrid = [
    [" ", " ", " "],
    [" ", " ", " "],
    [" ", " ", " "],
  ];
  const [grid, setGrid] = useState(initGrid);
  const [player, setPlayer] = useState(1); //player1 = x, player2 = 2
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    const checkWinner = () => {
      const winningCoordinates = [
        [
          [0, 0],
          [0, 1],
          [0, 2],
        ],
        [
          [1, 0],
          [1, 1],
          [1, 2],
        ],
        [
          [2, 0],
          [2, 1],
          [2, 2],
        ],
        [
          [0, 0],
          [1, 0],
          [2, 0],
        ],
        [
          [0, 1],
          [1, 1],
          [2, 1],
        ],
        [
          [0, 2],
          [1, 2],
          [2, 2],
        ],
        [
          [2, 0],
          [2, 1],
          [2, 2],
        ],
        [
          [0, 0],
          [1, 1],
          [2, 2],
        ],
        [
          [2, 0],
          [1, 1],
          [0, 2],
        ],
      ];
      let q = [];
      for (let set of winningCoordinates) {
        for (let pair of set) {
          const [i, j] = [pair[0], pair[1]];
          if (grid[i][j] === " ") break;
          q.push(grid[i][j]);
        }
        if (q.length > 0 && q[0] !== " " && q[0] === q[1] && q[0] === q[2]) {
          return true;
        } else q = [];
      }
      return false;
    };
    // check for winner
    if (checkWinner()) {
      setWinner(grid[0][0] === "x" ? 1 : 2);
    }
  }, [grid]);

  const handleClick = ({ i, j }) => {
    if (grid[i][j] === " ") {
      const value = player === 1 ? "x" : "o";
      setGrid([...grid], (grid[i][j] = value));
      setPlayer((prev) => (prev === 1 ? 2 : 1));
    } else {
      return alert("O quadrado selecionado já foi marcado!");
    }
  };

  const handleRestart = () => {
    setWinner(null);
    setGrid(initGrid);
    return;
  };

  if (winner)
    return (
      <Container>
        <h1>Winner! Congratulations Player {winner}</h1>
        <RestartButton onClick={handleRestart}>Restart</RestartButton>
      </Container>
    );
  return (
    <Container>
      <h1>Tic Tac Toe</h1>
      <div>
        <RestartButton onClick={handleRestart}>Restart</RestartButton>
      </div>
      <div>
        <Grid>
          {grid.map((row, i) => {
            return (
              <div className="row">
                {row.map((col, j) => (
                  <Cell
                    name={[i, j]}
                    key={`${i}${j}`}
                    onClick={() => handleClick({ i, j })}
                    className={grid[i][j] === " " && "hide-text"}
                  >
                    {grid[i][j] === " " ? "q" : grid[i][j]}
                  </Cell>
                ))}
              </div>
            );
          })}
        </Grid>
      </div>
      <footer>
        <h3>{player=== 1 && <span>&gt;</span>} Player 1: x</h3>
        <h3>{player=== 2 && <span>&gt;</span>} Player 2: o</h3>
      </footer>
    </Container>
  );
}

const Grid = styled.div`
  min-width: 120px;
  min-height: 120px;
  margin: auto;
  border: 1px solid #000;
  border-radius: 8px;
  .row {
    height: 80px;
  }
  overflow: hidden;
  .hide-text {
    color: transparent;
  }
`;

const Cell = styled.button`
  width: 80px;
  height: 80px;
  margin: 0;
  padding: 0;
`;

const RestartButton = styled.button`
  margin: 10px 0;
`;
