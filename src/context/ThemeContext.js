import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeArea = ({ children, initialTheme }) => {
  // Criando o estado com o valor inicial vindo da prop (Instrução)
  const [theme, setTheme] = useState(initialTheme);

  return (
    // Passando um objeto com o estado e a função de atualização
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};