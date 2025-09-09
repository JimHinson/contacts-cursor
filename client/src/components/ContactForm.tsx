import React, { useState, useEffect } from 'react';
import { Contact, ContactFormData } from '../types/Contact';

interface ContactFormProps {
  contact?: Contact | null;
  onSubmit: (contactData: ContactFormData) => void;
  onCancel: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ contact, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    nextContactDate: '',
    howWeMet: '',
    lastMeetingContent: ''
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        company: contact.company,
        position: contact.position,
        nextContactDate: contact.nextContactDate,
        howWeMet: contact.howWeMet,
        lastMeetingContent: contact.lastMeetingContent
      });
    }
  }, [contact]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (formData.nextContactDate && isNaN(Date.parse(formData.nextContactDate))) {
      newErrors.nextContactDate = 'Please enter a valid date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <div className="contact-form">
      <h2 className="form-title">
        {contact ? 'Edit Contact' : 'Add New Contact'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter full name"
            />
            {errors.name && <span style={{ color: 'red', fontSize: '12px' }}>{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter email address"
            />
            {errors.email && <span style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="company" className="form-label">
              Company
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter company name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="position" className="form-label">
              Position
            </label>
            <input
              type="text"
              id="position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter job title/position"
            />
          </div>

          <div className="form-group">
            <label htmlFor="nextContactDate" className="form-label">
              Next Contact Date
            </label>
            <input
              type="date"
              id="nextContactDate"
              name="nextContactDate"
              value={formData.nextContactDate}
              onChange={handleChange}
              className="form-input"
              min={getTodayDate()}
            />
            {errors.nextContactDate && <span style={{ color: 'red', fontSize: '12px' }}>{errors.nextContactDate}</span>}
          </div>

          <div className="form-group full-width">
            <label htmlFor="howWeMet" className="form-label">
              How We Met
            </label>
            <input
              type="text"
              id="howWeMet"
              name="howWeMet"
              value={formData.howWeMet}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., LinkedIn, Conference, Mutual friend, etc."
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="lastMeetingContent" className="form-label">
              Last Meeting/Discussion Content
            </label>
            <textarea
              id="lastMeetingContent"
              name="lastMeetingContent"
              value={formData.lastMeetingContent}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Describe what you discussed in your last meeting or conversation..."
              rows={4}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {contact ? 'Update Contact' : 'Add Contact'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
