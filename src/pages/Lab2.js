import React from "react";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";

export default function Lab2() {
  const [value, setValue] = React.useState("");
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Лабораторная работа 2: Крутая строчка ввода</Typography>
      {/* <label>
        Введите текст:
        <input label="Введите текст" value={value}  onChange={(e) => setValue(e.target.value)} fullWidth />
        <p>Состояние компонента обновляется при вводе!</p>
      </label> */}
      <TextField label="Введите текст" value={value}  onChange={(e) => setValue(e.target.value)}  helperText="Состояние компонента обновляется при вводе"  fullWidth />
      <Typography>Текущее значение: {value || "—"}</Typography>
    </Stack>
  );
}