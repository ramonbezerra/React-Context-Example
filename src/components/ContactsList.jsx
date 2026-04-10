import { ContactItem } from './ContactItem';

// A prop 'theme' foi removida dos parâmetros do componente
export const ContactsList = ({ contacts }) => {
  return contacts.map((contact) => (
    // A prop 'theme' não é mais passada para o ContactItem
    <ContactItem name={contact.name} key={contact.name} />
  ));
};