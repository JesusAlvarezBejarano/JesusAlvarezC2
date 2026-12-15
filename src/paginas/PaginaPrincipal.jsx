import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import Tarjeta from "./../componentes/Tarjeta.jsx";

export default function PaginaPrincipal() {
  const [palabra, setPalabra] = useState("");
  const [show, setShow] = useState([]);
  async function eventoBuscar() {
    if (!palabra.trim()) return;

    const respuesta = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(palabra)}
    `,
    );

    const data = await respuesta.json();
    const listaShows = data.map((item) => item.show);
    setShow(listaShows);
  }

  function eventoLimpiar() {
    setPalabra("");
    setShow([]);
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        "& > :not(style)": {
          m: 1,
          width: 1000,
        },
      }}
    >
      <Paper elevation={6}>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Buscador de series y televisión
        </Typography>
        <Stack spacing={0.5} direction="row">
          <TextField
            fullWidth
            id="outlined-basic"
            label="Buscar"
            variant="outlined"
            value={palabra}
            onChange={(e) => setPalabra(e.target.value)}
          />
          <Button onClick={eventoBuscar} variant="contained">
            <SearchIcon></SearchIcon>Buscar
          </Button>
          <Button
            onClick={eventoLimpiar}
            variant="outlined"
            style={{ borderColor: "#ff000070", color: "#ff000070" }}
          >
            <CloseIcon style={{ color: "#ff000070" }}></CloseIcon>Limpiar
          </Button>
        </Stack>
      </Paper>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "center",
          maxWidth: 1000,
        }}
      >
        {show.map((show) => (
          <Tarjeta key={show.id} show={show} />
        ))}
      </Box>
    </Box>
  );
}
