import React from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, Typography, Stack, Button } from "@mui/material";
import models from "../../modelData/models";

export default function UserDetail() {
  const { userId } = useParams();
  const user = models.userModel(userId);

  if (!user) return <Typography>Không tìm thấy người dùng.</Typography>;

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>
        <Stack spacing={0.5} sx={{ mb: 2 }}>
          <Typography><b>Location:</b> {user.location}</Typography>
          <Typography><b>Occupation:</b> {user.occupation}</Typography>
          <Typography><b>About:</b> {user.description}</Typography>
        </Stack>
        <Button component={Link} to={`/photos/${user._id}`} variant="contained">
          Xem ảnh của {user.first_name}
        </Button>
      </CardContent>
    </Card>
  );
}
