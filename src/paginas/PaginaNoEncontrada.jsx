import './PaginaNoEncontrada.css';
import { useNavigate } from "react-router-dom";

export default function PaginaNoEncontrada() {
const navigate = useNavigate();

  function VolverInicio() {
    navigate(`/`);
  }

  return (
    <>
    <h1>Error 404</h1>
    <p>Página no encontrada</p>
    <button onClick={VolverInicio}>Volver a Inicio</button>
    </>
  );

}
