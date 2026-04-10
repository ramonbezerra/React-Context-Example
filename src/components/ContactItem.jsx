import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export const ContactItem = ({ name }) => {
  // Destructuring para extrair apenas a propriedade theme (Instrução)
  const { theme } = useContext(ThemeContext);
  let currentLocation = null;

  return (
    <div className={`contact-item ${theme}`}>
      {name}
    </div>
  );
};