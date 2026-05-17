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
import { Loader2, Copy, Send } from 'lucide-react';

export default function EmailGenerator() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState<string>('');
  const [senderName, setSenderName] = useState('');
  const [senderRole, setSenderRole] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [customContext, setCustomContext] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState<{ subject: string; body: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [isSending, setIsSending] = useState(false);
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

  const handleGenerateEmail = async () => {
    if (!selectedLeadId || !senderName || !senderRole || !productDescription) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/generate/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: selectedLeadId,
          senderName,
          senderRole,
          productDescription,
          customContext,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate email');
      }

      setGeneratedEmail({
        subject: result.data.subject,
        body: result.data.body,
      });

      toast({
        title: 'Email generated',
        description: 'Review and send the email below',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to generate email',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendEmail = async () => {
    if (!generatedEmail || !selectedLeadId) return;

    setIsSending(true);
    try {
      const response = await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: selectedLeadId,
          subject: generatedEmail.subject,
          body: generatedEmail.body,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send email');
      }

      toast({
        title: 'Email sent',
        description: 'The email has been sent successfully',
      });

      setGeneratedEmail(null);
      setSelectedLeadId('');
      setSenderName('');
      setSenderRole('');
      setProductDescription('');
      setCustomContext('');
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to send email',
        variant: 'destructive',
      });
    } finally {
      setIsSending(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied',
      description: 'Text copied to clipboard',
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
                  {lead.name} ({lead.email})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name *</label>
            <Input
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="John Smith"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Your Role *</label>
            <Input
              value={senderRole}
              onChange={(e) => setSenderRole(e.target.value)}
              placeholder="Sales Manager"
            />
          </div>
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
            placeholder="Any additional information to personalize the email..."
            rows={2}
          />
        </div>

        <Button
          onClick={handleGenerateEmail}
          disabled={isLoading || !selectedLeadId}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Email'
          )}
        </Button>
      </div>

      {/* Generated Email Preview */}
      {generatedEmail && (
        <div className="space-y-4 border rounded-lg p-4 bg-muted/50">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Generated Email</h3>
            <button
              onClick={() => copyToClipboard(`${generatedEmail.subject}\n\n${generatedEmail.body}`)}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              <Copy className="h-4 w-4" />
              Copy All
            </button>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Subject</label>
            <div className="bg-background border rounded p-3 text-sm cursor-pointer hover:bg-muted" onClick={() => copyToClipboard(generatedEmail.subject)}>
              {generatedEmail.subject}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Body</label>
            <div className="bg-background border rounded p-3 text-sm whitespace-pre-wrap cursor-pointer hover:bg-muted" onClick={() => copyToClipboard(generatedEmail.body)}>
              {generatedEmail.body}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={handleSendEmail}
              disabled={isSending}
              className="flex-1"
            >
              {isSending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send via Gmail
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => setGeneratedEmail(null)}
            >
              Discard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
