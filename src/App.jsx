import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Home from "./paginas/home/home";
import SalaRotacao from "./paginas/salarotacao/salarotacao";
import PaginaPadrao from "./components/PaginaPadrao/PaginaPadrao";
import PersonagemRecomendado from "./paginas/personagemRecomendado/personagemRecomendado";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaPadrao />}>
          <Route index element={<Home />} />
          <Route path="/salarotacao" element={<SalaRotacao />} />
          <Route path="/personagemRecomendado" element={<PersonagemRecomendado />} />
        </Route>
        <Route path="*" element={<div>Erro 404 - Página não encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
