export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  nextContactDate: string;
  howWeMet: string;
  lastMeetingContent: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  nextContactDate: string;
  howWeMet: string;
  lastMeetingContent: string;
}
