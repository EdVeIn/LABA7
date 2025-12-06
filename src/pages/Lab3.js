import React from "react";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export default function Lab3() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Лабораторная 3: Вывод различных пояснений</Typography>
      <Alert severity="info">
        Эта страница отображается при переходе по маршруту /pages/lab3 с помощью react-router-dom.
      </Alert>
    </Stack>
  );
}