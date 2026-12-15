import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import { useNavigate } from "react-router-dom";

export default function Tarjeta({ show }) {
  const navigate = useNavigate();

  function irADetalles() {
    navigate(`/show/${show.id}`);
  }

  if (!show) return null;

  const img = show.image?.medium;

  return (
    <Card variant="outlined" sx={{ maxWidth: 450 }}>
      <CardActionArea>
        <CardMedia component="img" height="310" image={img} alt={show.name} />
        <CardContent>
          <Typography
            gutterBottom
            sx={{ color: "text.secondary", fontSize: 13 }}
          >
            {show.genres?.join(",") || "Sin género"}
          </Typography>
          <Typography variant="h6" component="div" noWrap>
            {show.name}
          </Typography>
          <Typography sx={{ color: "text.secondary", mt: 1 }}>
            Puntuación: {show.rating?.average || "N/A"}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button
          size="small"
          target="_blank"
          rel="noopener"
          onClick={irADetalles}
        >
          Ver más
        </Button>
      </CardActions>
    </Card>
  );
}
