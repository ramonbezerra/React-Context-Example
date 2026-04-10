import { createRoot } from 'react-dom/client';
import App from './ContactsApp';
// Importação do wrapper para prover o contexto globalmente
import { ThemeArea } from './context/ThemeContext';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  /* Envolvendo a aplicação com o tema inicial "light" conforme a instrução */
  <ThemeArea initialTheme="light">
    <App />
  </ThemeArea>
);