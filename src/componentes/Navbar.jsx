import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import TvIcon from '@mui/icons-material/Tv';

export default function Navbar() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>            
            <TvIcon>
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
            </TvIcon>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            TVMaze Jesús Álvarez
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
