import React from 'react';
import { ContactsList } from './ContactsList';
import { ThemeSwitcher } from './ThemeSwitcher'; // Importação do novo componente

export const ContactsSection = ({ contacts, name }) => {
  return (
    <div>
      <h2>{name}</h2>
      {/* Renderizado imediatamente após a tag h2 (Instrução) */}
      <ThemeSwitcher />
      <ContactsList contacts={contacts} />
    </div>
  );
};