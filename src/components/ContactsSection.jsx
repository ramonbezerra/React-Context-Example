import React, { useContext } from 'react';
import { ContactsList } from './ContactsList';
import { ThemeSwitcher } from './ThemeSwitcher';
import { ThemeContext } from '../context/ThemeContext';

export const ContactsSection = ({ contacts, name }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`theme-${theme}`}>
      <h2>{name}</h2>
      {/* Renderizado imediatamente após a tag h2 (Instrução) */}
      <ThemeSwitcher />
      <ContactsList contacts={contacts} />
    </div>
  );
};