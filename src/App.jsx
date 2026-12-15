import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./componentes/Navbar.jsx";
import PaginaPrincipal from "./paginas/PaginaPrincipal.jsx";
import PaginaDetalles from "./paginas/PaginaDetalles.jsx";
import PaginaNoEncontrada from "./paginas/PaginaNoEncontrada.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PaginaPrincipal />} />
        <Route path="/show/:id" element={<PaginaDetalles />} />
        <Route path="*" element={<PaginaNoEncontrada />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
