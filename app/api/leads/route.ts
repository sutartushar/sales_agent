import { NextRequest, NextResponse } from 'next/server';
import { leadsDB } from '@/lib/db';
import { ApiResponse, Lead } from '@/lib/types';

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse<Lead[]>>> {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // Parse CSV
    const text = await file.text();
    const lines = text.split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

    const leads = [];
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;

      const values = lines[i].split(',').map(v => v.trim());
      const lead: any = {};

      headers.forEach((header, index) => {
        lead[header] = values[index] || '';
      });

      if (lead.name && lead.email) {
        leads.push({
          name: lead.name,
          email: lead.email,
          company: lead.company || '',
          position: lead.position || '',
          linkedinUrl: lead['linkedin_url'] || lead['linkedin'] || '',
        });
      }
    }

    if (leads.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid leads found in CSV' },
        { status: 400 }
      );
    }

    const addedLeads = leadsDB.addMany(leads);

    return NextResponse.json(
      { success: true, data: addedLeads },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error uploading leads:', error);
    return NextResponse.json(
      { success: false, error: `Failed to upload leads: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse<ApiResponse<Lead[]>>> {
  try {
    const leads = leadsDB.getAll();
    return NextResponse.json(
      { success: true, data: leads },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}
