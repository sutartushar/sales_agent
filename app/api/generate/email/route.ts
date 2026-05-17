import { NextRequest, NextResponse } from 'next/server';
import { geminiService } from '@/lib/gemini';
import { leadsDB } from '@/lib/db';
import { ApiResponse } from '@/lib/types';

interface EmailGenerationRequest {
  leadId: string;
  senderName: string;
  senderRole: string;
  productDescription: string;
  customContext?: string;
}

interface EmailGenerationResponse {
  leadId: string;
  subject: string;
  body: string;
}

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse<EmailGenerationResponse>>> {
  try {
    const body: EmailGenerationRequest = await req.json();
    const { leadId, senderName, senderRole, productDescription, customContext } = body;

    if (!leadId || !senderName || !senderRole || !productDescription) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const lead = leadsDB.getById(leadId);
    if (!lead) {
      return NextResponse.json(
        { success: false, error: 'Lead not found' },
        { status: 404 }
      );
    }

    console.log('[v0] Generating email for:', lead.name);

    // Generate subject and body in parallel
    const [subject, emailBody] = await Promise.all([
      geminiService.generateEmailSubject(lead.name, lead.company, productDescription),
      geminiService.generateEmail({
        leadName: lead.name,
        company: lead.company,
        position: lead.position,
        senderName,
        senderRole,
        productDescription,
        customContext,
      }),
    ]);

    // Update lead with draft
    const emailDraft = `Subject: ${subject}\n\n${emailBody}`;
    leadsDB.update(leadId, {
      emailDraft,
      status: 'email_draft',
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          leadId,
          subject,
          body: emailBody,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error generating email:', error);
    return NextResponse.json(
      { success: false, error: `Failed to generate email: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}
