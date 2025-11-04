import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import models from "../../modelData/models";

function titleFromRoute(pathname) {
  if (pathname.startsWith("/photos/")) {
    const userId = pathname.split("/")[2];
    const user = models.userModel(userId);
    return user ? `Photos of ${user.first_name} ${user.last_name}` : "Photos";
  }
  if (pathname.startsWith("/users/")) {
    const userId = pathname.split("/")[2];
    const user = models.userModel(userId);
    return user ? `${user.first_name} ${user.last_name}` : "User details";
  }
  if (pathname.startsWith("/users")) return "Users";
  return "Photo Sharing";
}

export default function TopBar() {
  const { pathname } = useLocation();
  const title = titleFromRoute(pathname);

  return (
    <AppBar position="fixed" color="primary" elevation={1}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" noWrap>Trương Gia Bách_B22DCAT024</Typography>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{title}</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
