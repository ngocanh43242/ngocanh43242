import React from "react";
import { List, ListItemButton, ListItemText, Paper, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import models from "../../modelData/models";

export default function UserList() {
  const users = models.userListModel();
  const location = useLocation();

  return (
    <Paper variant="outlined" sx={{ p: 1 }}>
      <Typography variant="subtitle2" sx={{ px: 2, pt: 1, pb: 1 }}>
        Danh sách người dùng
      </Typography>
      <List dense>
        {users.map((u) => (
          <ListItemButton
            key={u._id}
            component={Link}
            to={`/users/${u._id}`}
            selected={location.pathname === `/users/${u._id}`}
          >
            <ListItemText primary={`${u.first_name} ${u.last_name}`} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
}
