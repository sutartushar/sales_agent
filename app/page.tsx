'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import LeadUpload from '@/components/lead-upload';
import LeadManagement from '@/components/lead-management';
import EmailGenerator from '@/components/email-generator';
import LinkedInGenerator from '@/components/linkedin-generator';
import CampaignTracker from '@/components/campaign-tracker';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('leads');

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">AI Sales Agent</h1>
          <p className="text-muted-foreground">Automated outbound sales pipeline management</p>
        </div>

        {/* Main Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8">
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="manage">Manage</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="linkedin">LinkedIn</TabsTrigger>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          </TabsList>

          {/* Leads Upload Tab */}
          <TabsContent value="leads" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Upload Leads</CardTitle>
                <CardDescription>
                  Import a CSV file with your prospects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LeadUpload />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Lead Management Tab */}
          <TabsContent value="manage" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Lead Management</CardTitle>
                <CardDescription>
                  View, edit, and organize your leads
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LeadManagement />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Email Generator Tab */}
          <TabsContent value="email" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Email Generator</CardTitle>
                <CardDescription>
                  Generate personalized emails with AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EmailGenerator />
              </CardContent>
            </Card>
          </TabsContent>

          {/* LinkedIn Generator Tab */}
          <TabsContent value="linkedin" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>LinkedIn Messages</CardTitle>
                <CardDescription>
                  Generate personalized LinkedIn connection messages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LinkedInGenerator />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Campaign Tracker Tab */}
          <TabsContent value="campaigns" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Tracker</CardTitle>
                <CardDescription>
                  Monitor campaign performance and delivery status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CampaignTracker />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
