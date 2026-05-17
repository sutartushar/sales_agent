import { Lead, Campaign } from './types';

// In-memory storage (in production, use a database)
let leadsStore: Lead[] = [];
let campaignsStore: Campaign[] = [];

export const leadsDB = {
  // Get all leads
  getAll: (): Lead[] => {
    return [...leadsStore];
  },

  // Get single lead by ID
  getById: (id: string): Lead | undefined => {
    return leadsStore.find(l => l.id === id);
  },

  // Add multiple leads
  addMany: (leads: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>[]): Lead[] => {
    const newLeads = leads.map(lead => ({
      ...lead,
      id: `lead_${Date.now()}_${Math.random()}`,
      status: 'new' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));
    leadsStore = [...leadsStore, ...newLeads];
    return newLeads;
  },

  // Update lead
  update: (id: string, updates: Partial<Lead>): Lead | null => {
    const index = leadsStore.findIndex(l => l.id === id);
    if (index === -1) return null;
    
    leadsStore[index] = {
      ...leadsStore[index],
      ...updates,
      updatedAt: new Date(),
    };
    return leadsStore[index];
  },

  // Delete lead
  delete: (id: string): boolean => {
    const index = leadsStore.findIndex(l => l.id === id);
    if (index === -1) return false;
    leadsStore.splice(index, 1);
    return true;
  },

  // Filter leads by status
  filterByStatus: (status: Lead['status']): Lead[] => {
    return leadsStore.filter(l => l.status === status);
  },

  // Clear all leads
  clear: () => {
    leadsStore = [];
  },
};

export const campaignsDB = {
  // Get all campaigns
  getAll: (): Campaign[] => {
    return [...campaignsStore];
  },

  // Get single campaign
  getById: (id: string): Campaign | undefined => {
    return campaignsStore.find(c => c.id === id);
  },

  // Create campaign
  create: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>): Campaign => {
    const newCampaign: Campaign = {
      ...campaign,
      id: `camp_${Date.now()}_${Math.random()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    campaignsStore = [...campaignsStore, newCampaign];
    return newCampaign;
  },

  // Update campaign
  update: (id: string, updates: Partial<Campaign>): Campaign | null => {
    const index = campaignsStore.findIndex(c => c.id === id);
    if (index === -1) return null;
    
    campaignsStore[index] = {
      ...campaignsStore[index],
      ...updates,
      updatedAt: new Date(),
    };
    return campaignsStore[index];
  },

  // Delete campaign
  delete: (id: string): boolean => {
    const index = campaignsStore.findIndex(c => c.id === id);
    if (index === -1) return false;
    campaignsStore.splice(index, 1);
    return true;
  },
};
