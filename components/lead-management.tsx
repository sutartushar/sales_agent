'use client';

import { useState, useEffect } from 'react';
import { Lead } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2, ExternalLink } from 'lucide-react';

const statusColors: Record<Lead['status'], string> = {
  'new': 'bg-gray-100 text-gray-800',
  'email_draft': 'bg-yellow-100 text-yellow-800',
  'email_sent': 'bg-blue-100 text-blue-800',
  'linkedin_draft': 'bg-purple-100 text-purple-800',
  'linkedin_sent': 'bg-indigo-100 text-indigo-800',
  'engaged': 'bg-green-100 text-green-800',
};

export default function LeadManagement() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/leads');
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch leads');
      }

      setLeads(result.data);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to fetch leads',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;

    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete lead');
      }

      setLeads(leads.filter(l => l.id !== leadId));
      toast({
        title: 'Lead deleted',
        description: 'The lead has been removed',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to delete lead',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
        <span>Loading leads...</span>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="text-center p-8 border-2 border-dashed border-border rounded-lg">
        <p className="text-muted-foreground">No leads yet. Upload leads to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">
          Total leads: <span className="font-semibold">{leads.length}</span>
        </p>
        <Button variant="outline" size="sm" onClick={fetchLeads}>
          Refresh
        </Button>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-muted border-b">
            <tr>
              <th className="px-4 py-2 text-left font-semibold">Name</th>
              <th className="px-4 py-2 text-left font-semibold">Email</th>
              <th className="px-4 py-2 text-left font-semibold">Company</th>
              <th className="px-4 py-2 text-left font-semibold">Position</th>
              <th className="px-4 py-2 text-left font-semibold">Status</th>
              <th className="px-4 py-2 text-left font-semibold">LinkedIn</th>
              <th className="px-4 py-2 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-muted/50">
                <td className="px-4 py-2 font-medium">{lead.name}</td>
                <td className="px-4 py-2 text-sm">{lead.email}</td>
                <td className="px-4 py-2 text-sm text-muted-foreground">{lead.company}</td>
                <td className="px-4 py-2 text-sm text-muted-foreground">{lead.position}</td>
                <td className="px-4 py-2">
                  <Badge className={statusColors[lead.status]}>
                    {lead.status.replace(/_/g, ' ')}
                  </Badge>
                </td>
                <td className="px-4 py-2">
                  {lead.linkedinUrl ? (
                    <a
                      href={lead.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleDelete(lead.id)}
                    className="text-destructive hover:bg-destructive/10 p-1 rounded"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
