import React, { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useTheme } from '../theme/ThemeContext';
import { Profile } from './Profile';
import Menu from "../components/Menu.js";

export default function Header({ title = "Лабораторные работы" }) {
  
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <AppBar position="fixed" color="primary" enableColorOnDark sx={{height: 75}}>
        <Toolbar>

          <Menu/>

          <Button onClick={toggleTheme} variant="contained" position="relative" sx={{left: 25}}>
            Сменить тему: {theme === 'light' ? 'День' : 'Ночь'}
          </Button>

          <Typography position="" variant="h6" sx={{ flexGrow: 1}} align="center">
            {title}
          </Typography>
      
          <Button variant="contained">
            <NavLink to="/Profile" >
              Профиль
            </NavLink>  
          </Button>

        </Toolbar>
      </AppBar>
    </div>
  );
}