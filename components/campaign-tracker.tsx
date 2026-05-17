'use client';

import { useState, useEffect } from 'react';
import { Lead } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function CampaignTracker() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchLeads();
    const interval = setInterval(fetchLeads, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await fetch('/api/leads');
      const result = await response.json();
      if (response.ok) {
        setLeads(result.data || []);
      }
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
  };

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    emailDraft: leads.filter(l => l.status === 'email_draft').length,
    emailSent: leads.filter(l => l.status === 'email_sent').length,
    linkedinDraft: leads.filter(l => l.status === 'linkedin_draft').length,
    linkedinSent: leads.filter(l => l.status === 'linkedin_sent').length,
    engaged: leads.filter(l => l.status === 'engaged').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Leads</p>
          <p className="text-3xl font-bold">{stats.total}</p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Emails Sent</p>
          <p className="text-3xl font-bold">{stats.emailSent}</p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">LinkedIn Sent</p>
          <p className="text-3xl font-bold">{stats.linkedinSent}</p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Engaged</p>
          <p className="text-3xl font-bold">{stats.engaged}</p>
        </div>
      </div>

      {/* Progress Breakdown */}
      <div className="border rounded-lg p-4 space-y-4">
        <h3 className="font-semibold">Campaign Progress</h3>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">New Leads</span>
              <Badge variant="outline">{stats.new}</Badge>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gray-500 h-2 rounded-full"
                style={{ width: `${stats.total > 0 ? (stats.new / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">Email Drafts</span>
              <Badge variant="outline">{stats.emailDraft}</Badge>
            </div>
            <div className="w-full bg-yellow-200 rounded-full h-2">
              <div
                className="bg-yellow-500 h-2 rounded-full"
                style={{ width: `${stats.total > 0 ? (stats.emailDraft / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">Emails Sent</span>
              <Badge variant="outline">{stats.emailSent}</Badge>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${stats.total > 0 ? (stats.emailSent / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">LinkedIn Drafts</span>
              <Badge variant="outline">{stats.linkedinDraft}</Badge>
            </div>
            <div className="w-full bg-purple-200 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full"
                style={{ width: `${stats.total > 0 ? (stats.linkedinDraft / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">LinkedIn Sent</span>
              <Badge variant="outline">{stats.linkedinSent}</Badge>
            </div>
            <div className="w-full bg-indigo-200 rounded-full h-2">
              <div
                className="bg-indigo-500 h-2 rounded-full"
                style={{ width: `${stats.total > 0 ? (stats.linkedinSent / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm">Engaged</span>
              <Badge variant="outline">{stats.engaged}</Badge>
            </div>
            <div className="w-full bg-green-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${stats.total > 0 ? (stats.engaged / stats.total) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="border rounded-lg overflow-hidden">
        <div className="bg-muted p-4 border-b">
          <h3 className="font-semibold">Recent Activity</h3>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {leads.length === 0 ? (
            <div className="p-4 text-center text-muted-foreground">
              No leads yet. Upload leads to get started.
            </div>
          ) : (
            <div className="divide-y">
              {leads
                .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
                .slice(0, 10)
                .map((lead) => (
                  <div key={lead.id} className="p-4 hover:bg-muted/50">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium text-sm">{lead.name}</span>
                      <Badge className="text-xs">
                        {lead.status.replace(/_/g, ' ')}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{lead.email}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Updated: {new Date(lead.updatedAt).toLocaleString()}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      <Button onClick={fetchLeads} variant="outline" className="w-full">
        <Loader2 className="h-4 w-4 mr-2" />
        Refresh Stats
      </Button>
    </div>
  );
}
