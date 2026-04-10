import './App.css';
import React, { useContext } from 'react'; // Importando useContext
import { ContactsSection } from './components/ContactsSection';
import { ThemeArea, ThemeContext } from './context/ThemeContext'; // Importando Context e Wrapper
import { ThemeSwitcher } from './components/ThemeSwitcher'; // Importando o Switcher

const family = [{ name: 'Finn the Human' }, { name: 'Jake the Dog' }];
const friends = [{ name: 'Marceline' }, { name: 'Princess Bubblegum' }];

const App = () => {
  // Recuperando o tema global para aplicar a classe na div principal (Instrução 5)
  const { theme } = useContext(ThemeContext);

  return (
    // Aplicando o nome da classe dinamicamente: theme-light ou theme-dark
    <div className={`theme-${theme}`}>
      <h1>Contacts</h1>

      {/* Renderizando o seletor global logo após o h1 (Instrução 5) */}
      <ThemeSwitcher />

      <ThemeArea initialTheme="light">
        <ContactsSection contacts={family} name="Family" />
      </ThemeArea>

      <ThemeArea initialTheme="dark">
        <ContactsSection contacts={friends} name="Friends" />
      </ThemeArea>
    </div>
  );
};

export default App;