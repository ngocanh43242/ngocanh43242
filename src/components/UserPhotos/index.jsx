import React from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, Typography, Stack, Divider } from "@mui/material";
import models from "../../modelData/models";

// Duyệt ảnh trong src/images (không có subfolder)
const imagesCtx = require.context("../../images", false, /\.(png|jpe?g|gif)$/);

function fmt(dt) {
  const d = new Date(dt);
  return Number.isNaN(d.getTime()) ? dt : d.toLocaleString();
}

export default function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId) || [];
  const user = models.userModel(userId);

  if (!user) return <Typography>Không tìm thấy người dùng.</Typography>;
  if (!photos.length) return <Typography>Chưa có ảnh nào của {user.first_name}.</Typography>;

  return (
    <Stack spacing={2}>
      {photos.map((p) => {
        // Tìm ảnh theo đúng tên file trong models (vd: "malcolm1.jpg")
        let src;
        try {
          src = imagesCtx(`./${p.file_name}`);
        } catch (e) {
          // Nếu không tìm thấy file, hiển thị alt text
          src = "";
        }

        return (
          <Card key={p._id} variant="outlined">
            <CardContent>
              <Stack spacing={1}>
                <img
                  src={src}
                  alt={p.file_name}
                  style={{ maxWidth: "100%", borderRadius: 8 }}
                />
                <Typography variant="caption">Đăng lúc: {fmt(p.date_time)}</Typography>

                {p.comments && p.comments.length ? (
                  <Stack spacing={1}>
                    <Divider />
                    <Typography variant="subtitle2">Bình luận</Typography>
                    {p.comments.map((c) => (
                      <Stack key={c._id} spacing={0}>
                        <Typography variant="body2">
                          <Link to={`/users/${c.user._id}`} style={{ textDecoration: "none" }}>
                            {c.user.first_name} {c.user.last_name}
                          </Link>
                          {" • "}
                          <span style={{ opacity: 0.7 }}>{fmt(c.date_time)}</span>
                        </Typography>
                        <Typography variant="body2">{c.comment}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                ) : (
                  <Typography variant="body2" sx={{ opacity: 0.7 }}>
                    Chưa có bình luận.
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </Card>
        );
      })}
    </Stack>
  );
}
