import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from "react-router-dom";

function Header() {
 const navigate = useNavigate();

   const handleClick = () => {
    console.log("Inside handleClick")
 navigate("/");
    };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Button color="inherit" onClick={handleClick}>AFFILIATE</Button> 
        </Typography>
        
        <Button color="inherit">Login</Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;