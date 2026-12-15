import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function PaginaDetalles() {
  const { id } = useParams();
  const [episodios, setEpisodios] = useState([]);

  useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${id}/episodes`)
      .then((respuesta) => respuesta.json())
      .then((data) => setEpisodios(data));
  }, []);

  if (!episodios) {
    return <p>Cargando episodios ...</p>;
  }

  return (
    <>
      {episodios.map((episodio) => (
        <p>{episodio.name}</p>
      ))}
    </>
  );
}
