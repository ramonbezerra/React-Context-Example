import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export const ThemeSwitcher = () => {
  // Recuperando o estado e a função de atualização do contexto
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    // Lógica de alternância com ternário (Instrução)
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <button onClick={toggleTheme}>
      Theme is currently: {theme}
    </button>
  );
};