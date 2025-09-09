import React, { useState, useEffect } from 'react';
import { Contact } from './types/Contact';
import { contactService } from './services/api';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import Header from './components/Header';
import './App.css';

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.position.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredContacts(filtered);
    }
  }, [contacts, searchQuery]);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await contactService.getAllContacts();
      setContacts(data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleDeleteContact = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await contactService.deleteContact(id);
        await loadContacts();
      } catch (error) {
        console.error('Error deleting contact:', error);
      }
    }
  };

  const handleFormSubmit = async (contactData: any) => {
    try {
      if (editingContact) {
        await contactService.updateContact(editingContact.id, contactData);
      } else {
        await contactService.createContact(contactData);
      }
      setShowForm(false);
      setEditingContact(null);
      await loadContacts();
    } catch (error) {
      console.error('Error saving contact:', error);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="App">
      <Header 
        onAddContact={handleAddContact}
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />
      
      <main className="main-content">
        {showForm ? (
          <ContactForm
            contact={editingContact}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        ) : (
          <ContactList
            contacts={filteredContacts}
            loading={loading}
            onEditContact={handleEditContact}
            onDeleteContact={handleDeleteContact}
          />
        )}
      </main>
    </div>
  );
}

export default App;
