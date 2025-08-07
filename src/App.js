import { BrowserRouter, Route, Routes } from "react-router-dom";
import styled from "styled-components";
import "./App.css";
import Menu from "./pages/menu";
import TicTacToe from "./pages/ticTacToe";

function App() {
  return (
    <Wrapper className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/game/tic-tac-toe" element={<TicTacToe />} />
        </Routes>
      </BrowserRouter>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  height: 100vh;
  display: flex;
  background-color: #ffedd9ff;
`;

export default App;
