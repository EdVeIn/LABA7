import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

export default function Lab1() {
  const [count, setCount] = useState(0);
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Лабораторная работа 1: Обычный счётчик нажатий</Typography>
      <Typography>Пример: кнопка-счетчик.</Typography>
      <Stack direction="row" spacing={1} alignItems="center">
        <Button variant="contained" onClick={() => setCount((c) => c + 1)}>
          Нажато: {count}
        </Button>
        <Button variant="outlined" disabled={count === 0} onClick={() => setCount(0)}>
          Сбросить
        </Button>
      </Stack>
    </Stack>
  );
}