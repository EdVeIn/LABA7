import React, { useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { AuthForms } from './AuthForm';
import { Profile } from './components/Profile';
import PageLayout from './layouts/PageLayout'
import { useTheme } from './theme/ThemeContext';

export default function App() {
  const { theme } = useTheme();

  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return <AuthForms />;
  }

  return (
    <div style={{ fontFamily: 'sans-serif' }} className={`app ${theme}`}>
      <PageLayout />
    </div>
  );
}