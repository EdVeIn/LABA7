import React from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Header from "../components/Header.js";
import Menu from "../components/Menu.js";
import Content from "../components/Content.js";
import Footer from "../components/Footer.js";

export default function PageLayout() {
  return (
    <Box sx={{ display: "flex", minHeight: 1}}>
      {/* <Menu /> */}
      <Header />
      <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1,  padding: 5}}>
        <Toolbar />
        <main className="content">
          <Content />
        </main>
        <Footer />
      </Box>
    </Box >
  );
}
