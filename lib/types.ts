// Lead interface
export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  position: string;
  linkedinUrl?: string;
  status: 'new' | 'email_draft' | 'email_sent' | 'linkedin_draft' | 'linkedin_sent' | 'engaged';
  emailDraft?: string;
  linkedinDraft?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Campaign interface
export interface Campaign {
  id: string;
  name: string;
  description?: string;
  leads: string[]; // Array of lead IDs
  emailTemplate?: string;
  linkedinTemplate?: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  sentCount: number;
  openCount: number;
  clickCount: number;
  responseCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Gmail Message interface
export interface GmailMessage {
  to: string;
  subject: string;
  body: string;
  html?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
