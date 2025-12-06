import React from "react";
import { NavLink } from 'react-router-dom';
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button"

const drawerWidth = 220;

export default function Menu() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <Button variant="contained" onClick={toggleDrawer(true)} sx={{background: "#005edaff", width:10, height:40  }} size="large">
        ≡
      </Button>

      <Drawer anchor="left" open={open} onClose={toggleDrawer(false)} sx={{ width: drawerWidth, flexShrink: 0, "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box",},}}>
        <Toolbar />
        <Typography variant="h3" sx={{ px: 2, pt: 1, color: "text.primary" }}>
          Меню
        </Typography>
        <Divider />
        <nav>
          <Button variant="text" onClick={toggleDrawer(false)}>
            <NavLink to="/" end>
              Главная
            </NavLink>
          </Button>

          <Divider />
          <Button onClick={toggleDrawer(false)}>
            <NavLink to="/lab1">
              Считальник
            </NavLink>
          </Button>

          <Button onClick={toggleDrawer(false)}>
            <NavLink to="/lab2">
              Лабораторная 2
            </NavLink>
          </Button>

          <Button onClick={toggleDrawer(false)}>
            <NavLink to="/lab3">
              Лабораторная 3
            </NavLink>
          </Button>

          <Divider />
          <Button onClick={toggleDrawer(false)}>
            <NavLink to="/about">
              О проекте
            </NavLink>
          </Button>

          <Divider />
          <Button onClick={toggleDrawer(false)}>
            <NavLink to="/feedback">
              Отзывы
            </NavLink>
          </Button>
        </nav>
      </Drawer>
    </>
  );
}