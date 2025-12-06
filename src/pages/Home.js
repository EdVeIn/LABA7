import React, { useEffect, useState } from 'react';
import Button from "@mui/material/Button";

export default function Home() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    document.title = `Home value: ${value}`;
  }, [value]);

  return (
    <div>
      <h2>Главная</h2>
      <p>Пример useState/useEffect — обновление title</p>
      <Button variant="contained" onClick={() => setValue((v) => v + 1)}>Увеличить локальное значение</Button>
    </div>
  );
}