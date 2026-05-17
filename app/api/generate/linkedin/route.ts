import { NextRequest, NextResponse } from 'next/server';
import { geminiService } from '@/lib/gemini';
import { leadsDB } from '@/lib/db';
import { ApiResponse } from '@/lib/types';

interface LinkedInGenerationRequest {
  leadId: string;
  senderName: string;
  productDescription: string;
  customContext?: string;
}

interface LinkedInGenerationResponse {
  leadId: string;
  message: string;
}

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse<LinkedInGenerationResponse>>> {
  try {
    const body: LinkedInGenerationRequest = await req.json();
    const { leadId, senderName, productDescription, customContext } = body;

    if (!leadId || !senderName || !productDescription) {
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

    console.log('[v0] Generating LinkedIn message for:', lead.name);

    const message = await geminiService.generateLinkedInMessage({
      leadName: lead.name,
      company: lead.company,
      position: lead.position,
      senderName,
      productDescription,
      customContext,
    });

    // Update lead with draft
    leadsDB.update(leadId, {
      linkedinDraft: message,
      status: 'linkedin_draft',
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          leadId,
          message,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error generating LinkedIn message:', error);
    return NextResponse.json(
      { success: false, error: `Failed to generate LinkedIn message: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}
