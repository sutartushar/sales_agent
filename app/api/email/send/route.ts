import { NextRequest, NextResponse } from 'next/server';
import { resendService } from '@/lib/resend';
import { leadsDB } from '@/lib/db';
import { ApiResponse } from '@/lib/types';

interface SendEmailRequest {
  leadId: string;
  subject: string;
  body: string;
}

interface SendEmailResponse {
  success: boolean;
  messageId?: string;
  leadId: string;
}

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse<SendEmailResponse>>> {
  try {
    const body: SendEmailRequest = await req.json();
    const { leadId, subject, body: emailBody } = body;

    if (!leadId || !subject || !emailBody) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'Resend API key not configured. Please add RESEND_API_KEY to environment variables.' },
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

    console.log('[v0] Sending email to:', lead.email);

    const messageId = await resendService.sendEmail({
      to: lead.email,
      subject,
      html: emailBody.replace(/\n/g, '<br />'),
    });

    // Update lead status
    leadsDB.update(leadId, {
      status: 'email_sent',
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          success: true,
          messageId,
          leadId,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { success: false, error: `Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}
