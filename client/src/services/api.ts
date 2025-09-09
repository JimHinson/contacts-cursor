import axios from 'axios';
import { Contact, ContactFormData } from '../types/Contact';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contactService = {
  // Get all contacts
  getAllContacts: async (): Promise<Contact[]> => {
    const response = await api.get('/contacts');
    return response.data;
  },

  // Get contact by ID
  getContactById: async (id: string): Promise<Contact> => {
    const response = await api.get(`/contacts/${id}`);
    return response.data;
  },

  // Create new contact
  createContact: async (contactData: ContactFormData): Promise<Contact> => {
    const response = await api.post('/contacts', contactData);
    return response.data;
  },

  // Update contact
  updateContact: async (id: string, contactData: ContactFormData): Promise<Contact> => {
    const response = await api.put(`/contacts/${id}`, contactData);
    return response.data;
  },

  // Delete contact
  deleteContact: async (id: string): Promise<void> => {
    await api.delete(`/contacts/${id}`);
  },

  // Search contacts
  searchContacts: async (query: string): Promise<Contact[]> => {
    const response = await api.get(`/contacts/search/${encodeURIComponent(query)}`);
    return response.data;
  },
};
