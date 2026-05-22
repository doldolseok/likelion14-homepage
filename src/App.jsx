import { BrowserRouter, Routes, Route } from "react-router-dom";
import styled from "styled-components";
import HeaderContainer from "./assets/components/Header.jsx";
import FooterContaier from "./assets/components/Footer.jsx";
import Members from "./page/Members.jsx";
import Recruit from "./page/Recruit.jsx";
import Project from "./page/Project.jsx";
import Login from "./page/Login.jsx";

const MainContent = styled.div`
    flex: 1;
`;

function App() {
  return (
    <BrowserRouter>
      <HeaderContainer />
      <MainContent>
        <Routes>
          <Route path="/" element={<Members />} />
          <Route path="/members" element={<Members />} />
          <Route path="/recruit" element={<Recruit />} />
          <Route path="/project" element={<Project />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </MainContent>
      <FooterContaier />
    </BrowserRouter>
  );
}

export default App;