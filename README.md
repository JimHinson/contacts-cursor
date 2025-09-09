# Contact Management Application

A comprehensive contact management application built with React, TypeScript, and Node.js/Express. This application helps you keep track of your professional contacts with detailed information about how you met them and your last interactions.

## Features

- **Contact Storage**: Store comprehensive contact information including name, email, phone, company, and position
- **Next Contact Date**: Track when you should follow up with each contact
- **How We Met**: Record how you initially connected with each contact
- **Last Meeting Content**: Store detailed notes about your most recent interaction
- **Search & Filter**: Quickly find contacts by name, email, company, or position
- **Modern UI**: Beautiful, responsive interface with intuitive user experience
- **CRUD Operations**: Create, read, update, and delete contacts seamlessly

## Tech Stack

### Frontend
- React 18 with TypeScript
- Modern CSS with responsive design
- Axios for API communication
- Date-fns for date formatting

### Backend
- Node.js with Express
- RESTful API design
- CORS enabled for cross-origin requests
- UUID for unique contact IDs

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd contacts.cursor
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 3000).

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Alternative: Manual Setup

If you prefer to set up the servers separately:

1. **Backend Server**
   ```bash
   cd server
   npm install
   npm run dev
   ```

2. **Frontend Client** (in a new terminal)
   ```bash
   cd client
   npm install
   npm start
   ```

## Usage

### Adding a New Contact
1. Click the "Add Contact" button in the header
2. Fill in the contact details:
   - **Name** and **Email** are required fields
   - **Phone**, **Company**, and **Position** are optional
   - **Next Contact Date** helps you track follow-ups
   - **How We Met** records your initial connection
   - **Last Meeting Content** stores notes about recent interactions
3. Click "Add Contact" to save

### Editing a Contact
1. Click the edit button (✏️) on any contact card
2. Modify the information as needed
3. Click "Update Contact" to save changes

### Deleting a Contact
1. Click the delete button (🗑️) on any contact card
2. Confirm the deletion in the popup dialog

### Searching Contacts
- Use the search bar in the header to find contacts by name, email, company, or position
- The search is real-time and updates as you type

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get a specific contact
- `POST /api/contacts` - Create a new contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact
- `GET /api/contacts/search/:query` - Search contacts

## Data Model

Each contact includes the following fields:

```typescript
interface Contact {
  id: string;                    // Unique identifier
  name: string;                  // Contact's full name
  email: string;                 // Email address
  phone: string;                 // Phone number (optional)
  company: string;               // Company name (optional)
  position: string;              // Job title/position (optional)
  nextContactDate: string;       // When to follow up (optional)
  howWeMet: string;             // How you initially connected (optional)
  lastMeetingContent: string;    // Notes from last interaction (optional)
  createdAt: string;            // Creation timestamp
  updatedAt: string;            // Last update timestamp
}
```

## Project Structure

```
contacts.cursor/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript type definitions
│   │   └── App.tsx         # Main application component
│   └── package.json
├── server/                 # Node.js backend
│   ├── index.js           # Express server
│   └── package.json
├── package.json           # Root package.json with scripts
└── README.md
```

## Customization

### Styling
The application uses modern CSS with a clean, professional design. You can customize the appearance by modifying the styles in `client/src/App.css`.

### Adding New Fields
To add new contact fields:
1. Update the `Contact` interface in `client/src/types/Contact.ts`
2. Modify the backend API in `server/index.js`
3. Update the `ContactForm` component in `client/src/components/ContactForm.tsx`
4. Update the `ContactList` component to display the new field

## Future Enhancements

Potential features for future development:
- Database integration (PostgreSQL, MongoDB, etc.)
- Contact categories/tags
- Export/import functionality
- Contact photo uploads
- Email integration
- Calendar integration for follow-ups
- Contact analytics and insights

## License

This project is licensed under the MIT License.
