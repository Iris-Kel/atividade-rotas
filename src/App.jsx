import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Home from "./paginas/home/home";
import SalaRotacao from "./paginas/salarotacao/salarotacao";
import Contatos from "./paginas/contatos/contatos";
import Menu from "./components/Menu/Menu";
import Banner from "./components/Banner/Banner";

const App = () => {
  return (
    <BrowserRouter>
      <Menu />
      <Banner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/salarotacao" element={<SalaRotacao />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="*" element={<div>Erro 404 - Página não encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
