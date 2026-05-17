'use client';

import { useState, useEffect } from 'react';
import { Lead } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy, ExternalLink } from 'lucide-react';

export default function LinkedInGenerator() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [senderName, setSenderName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [customContext, setCustomContext] = useState('');
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setIsLoadingLeads(true);
    try {
      const response = await fetch('/api/leads');
      const result = await response.json();
      setLeads(result.data || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch leads',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingLeads(false);
    }
  };

  const handleGenerateMessage = async () => {
    if (!selectedLeadId || !senderName || !productDescription) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/generate/linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: selectedLeadId,
          senderName,
          productDescription,
          customContext,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate message');
      }

      setGeneratedMessage(result.data.message);

      toast({
        title: 'Message generated',
        description: 'Review the message and send it on LinkedIn',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to generate message',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOnLinkedIn = () => {
    const selectedLead = leads.find(l => l.id === selectedLeadId);
    if (!selectedLead) return;

    if (selectedLead.linkedinUrl) {
      window.open(selectedLead.linkedinUrl, '_blank');
      toast({
        title: 'Opening LinkedIn',
        description: 'Visit their profile and send the message manually',
      });
    } else {
      toast({
        title: 'No LinkedIn URL',
        description: 'This lead does not have a LinkedIn URL',
        variant: 'destructive',
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied',
      description: 'Message copied to clipboard',
    });
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="space-y-4 border-b pb-6">
        <div>
          <label className="block text-sm font-medium mb-2">Select Lead *</label>
          <Select value={selectedLeadId} onValueChange={setSelectedLeadId} disabled={isLoadingLeads}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a lead..." />
            </SelectTrigger>
            <SelectContent>
              {leads.map((lead) => (
                <SelectItem key={lead.id} value={lead.id}>
                  {lead.name} ({lead.company})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Your Name *</label>
          <Input
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="John Smith"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Product/Service Description *</label>
          <Textarea
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            placeholder="Describe your product or service..."
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Additional Context (Optional)</label>
          <Textarea
            value={customContext}
            onChange={(e) => setCustomContext(e.target.value)}
            placeholder="Any additional information to personalize the message..."
            rows={2}
          />
        </div>

        <Button
          onClick={handleGenerateMessage}
          disabled={isLoading || !selectedLeadId}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate LinkedIn Message'
          )}
        </Button>
      </div>

      {/* Generated Message Preview */}
      {generatedMessage && (
        <div className="space-y-4 border rounded-lg p-4 bg-muted/50">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Generated LinkedIn Message</h3>
            <button
              onClick={() => copyToClipboard(generatedMessage)}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              <Copy className="h-4 w-4" />
              Copy
            </button>
          </div>

          <div className="bg-background border rounded p-4 text-sm whitespace-pre-wrap cursor-pointer hover:bg-muted" onClick={() => copyToClipboard(generatedMessage)}>
            {generatedMessage}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded p-3 text-sm text-blue-800">
            <p className="font-semibold mb-1">💡 Next Steps:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Copy the message above</li>
              <li>Click &apos;Send on LinkedIn&apos; to open their profile</li>
              <li>Send them a connection request</li>
              <li>In your connection message, paste the generated text</li>
            </ol>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={handleSendOnLinkedIn}
              className="flex-1"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open LinkedIn Profile
            </Button>
            <Button
              variant="outline"
              onClick={() => setGeneratedMessage(null)}
            >
              Discard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
