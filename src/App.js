import styled from "styled-components";
import "./App.css";
import Menu from "./pages/menu";

function App() {
  return (
    <Wrapper className="App">
      <Menu />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  height: 100vh;
  display: flex;
  background-color: #ffedd9ff;
`;

export default App;
