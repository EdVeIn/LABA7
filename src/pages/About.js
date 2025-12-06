import React, { useState } from 'react';
import Timer from '../components/Timer';
import Button from "@mui/material/Button";

export default function About() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h2>О проекте</h2>
      <Button variant="contained" onClick={() => setShow((v) => !v)}>
        {show ? 'Скрыть' : 'Показать'} Таймер
      </Button>
      {show && <Timer />}
    </div>
  );
}