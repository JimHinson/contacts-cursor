import React from 'react';
import { Contact } from '../types/Contact';
import { format } from 'date-fns';

interface ContactListProps {
  contacts: Contact[];
  loading: boolean;
  onEditContact: (contact: Contact) => void;
  onDeleteContact: (id: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({
  contacts,
  loading,
  onEditContact,
  onDeleteContact
}) => {
  if (loading) {
    return (
      <div className="loading">
        Loading contacts...
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <h3>No contacts found</h3>
        <p>Start by adding your first contact to get started!</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not set';
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <div key={contact.id} className="contact-card">
          <div className="contact-header">
            <h3 className="contact-name">{contact.name}</h3>
            <div className="contact-actions">
              <button
                onClick={() => onEditContact(contact)}
                className="action-button edit-button"
                title="Edit contact"
              >
                ✏️
              </button>
              <button
                onClick={() => onDeleteContact(contact.id)}
                className="action-button delete-button"
                title="Delete contact"
              >
                🗑️
              </button>
            </div>
          </div>

          <div className="contact-info">
            <div className="contact-field">
              <strong>Email:</strong>
              <span>{contact.email}</span>
            </div>
            {contact.phone && (
              <div className="contact-field">
                <strong>Phone:</strong>
                <span>{contact.phone}</span>
              </div>
            )}
            {contact.company && (
              <div className="contact-field">
                <strong>Company:</strong>
                <span>{contact.company}</span>
              </div>
            )}
            {contact.position && (
              <div className="contact-field">
                <strong>Position:</strong>
                <span>{contact.position}</span>
              </div>
            )}
          </div>

          {contact.nextContactDate && (
            <div className="next-contact">
              <div className="next-contact-label">Next Contact</div>
              <div className="next-contact-date">
                {formatDate(contact.nextContactDate)}
              </div>
            </div>
          )}

          {contact.howWeMet && (
            <div className="how-we-met">
              <div className="how-we-met-label">How We Met</div>
              <div className="how-we-met-content">{contact.howWeMet}</div>
            </div>
          )}

          {contact.lastMeetingContent && (
            <div className="last-meeting">
              <div className="last-meeting-label">Last Meeting</div>
              <div className="last-meeting-content">{contact.lastMeetingContent}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ContactList;
