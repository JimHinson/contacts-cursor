const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage (in production, use a database)
let contacts = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0123',
    company: 'Tech Corp',
    position: 'Software Engineer',
    nextContactDate: '2024-01-15',
    howWeMet: 'LinkedIn connection',
    lastMeetingContent: 'Discussed potential collaboration on AI projects. He mentioned interest in machine learning applications for healthcare.',
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@startup.io',
    phone: '+1-555-0456',
    company: 'StartupCo',
    position: 'CEO',
    nextContactDate: '2024-01-20',
    howWeMet: 'Industry conference',
    lastMeetingContent: 'Pitched our new product idea. She was very interested and wants to schedule a follow-up meeting with her team.',
    createdAt: '2024-01-02T14:30:00Z',
    updatedAt: '2024-01-02T14:30:00Z'
  }
];

// Routes

// Get all contacts
app.get('/api/contacts', (req, res) => {
  res.json(contacts);
});

// Get contact by ID
app.get('/api/contacts/:id', (req, res) => {
  const contact = contacts.find(c => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({ error: 'Contact not found' });
  }
  res.json(contact);
});

// Create new contact
app.post('/api/contacts', (req, res) => {
  const {
    name,
    email,
    phone,
    company,
    position,
    nextContactDate,
    howWeMet,
    lastMeetingContent
  } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const newContact = {
    id: uuidv4(),
    name,
    email,
    phone: phone || '',
    company: company || '',
    position: position || '',
    nextContactDate: nextContactDate || '',
    howWeMet: howWeMet || '',
    lastMeetingContent: lastMeetingContent || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  contacts.push(newContact);
  res.status(201).json(newContact);
});

// Update contact
app.put('/api/contacts/:id', (req, res) => {
  const contactIndex = contacts.findIndex(c => c.id === req.params.id);
  if (contactIndex === -1) {
    return res.status(404).json({ error: 'Contact not found' });
  }

  const {
    name,
    email,
    phone,
    company,
    position,
    nextContactDate,
    howWeMet,
    lastMeetingContent
  } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  contacts[contactIndex] = {
    ...contacts[contactIndex],
    name,
    email,
    phone: phone || '',
    company: company || '',
    position: position || '',
    nextContactDate: nextContactDate || '',
    howWeMet: howWeMet || '',
    lastMeetingContent: lastMeetingContent || '',
    updatedAt: new Date().toISOString()
  };

  res.json(contacts[contactIndex]);
});

// Delete contact
app.delete('/api/contacts/:id', (req, res) => {
  const contactIndex = contacts.findIndex(c => c.id === req.params.id);
  if (contactIndex === -1) {
    return res.status(404).json({ error: 'Contact not found' });
  }

  contacts.splice(contactIndex, 1);
  res.status(204).send();
});

// Search contacts
app.get('/api/contacts/search/:query', (req, res) => {
  const query = req.params.query.toLowerCase();
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(query) ||
    contact.email.toLowerCase().includes(query) ||
    contact.company.toLowerCase().includes(query) ||
    contact.position.toLowerCase().includes(query)
  );
  res.json(filteredContacts);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
