import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import CounterPage from '../pages/CounterPage';
import Lab1 from '../pages/Lab1';
import Lab2 from '../pages/Lab2';
import Lab3 from '../pages/Lab3';
import { Feedback } from '../pages/Feedback';
import { Profile } from '../components/Profile';

export default function Content() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      {/* <Route path="/counter" element={<CounterPage />} /> */}
      <Route path="/lab1" element={<Lab1 />} />
      <Route path="/lab2" element={<Lab2 />} />
      <Route path="/lab3" element={<Lab3 />} />
      <Route path="/Feedback" element={<Feedback />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="*" element={<div>404: Страница не найдена</div>} />
    </Routes>
  );
}