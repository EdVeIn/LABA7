import React, { useEffect, useState } from 'react';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('Timer mounted');
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);

    return () => {
      console.log('Timer unmounted');
      clearInterval(id);
    };
  }, []);

  return <p>Секунд с монтирования: {seconds}</p>;
}