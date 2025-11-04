import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Box, CssBaseline, Grid, Toolbar } from "@mui/material";
import TopBar from "./components/TopBar";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";

export default function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <TopBar />
      <Toolbar />
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <UserList />
          </Grid>
          <Grid item xs={12} md={9}>
            <Routes>
              <Route
                path="/users"
                element={<div>Chọn một người dùng ở bên trái để xem chi tiết.</div>}
              />
              <Route path="/users/:userId" element={<UserDetail />} />
              <Route path="/photos/:userId" element={<UserPhotos />} />
              <Route
                path="*"
                element={<div>Trang không tồn tại. Về <Link to="/users">/users</Link></div>}
              />
            </Routes>
          </Grid>
        </Grid>
      </Box>
    </BrowserRouter>
  );
}
