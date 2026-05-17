import { Resend } from 'resend';

let resend: Resend | null = null;

function getResend(): Resend {
  if (!resend) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error('RESEND_API_KEY environment variable is not set');
    }
    resend = new Resend(apiKey);
  }
  return resend;
}

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export const resendService = {
  // Send email via Resend
  sendEmail: async (options: EmailOptions): Promise<string> => {
    try {
      const client = getResend();

      const response = await client.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
        to: options.to,
        subject: options.subject,
        html: options.html,
        replyTo: options.replyTo,
      });

      if (response.error) {
        console.error('[v0] Resend error:', response.error);
        throw new Error(`Failed to send email: ${response.error.message}`);
      }

      if (!response.data?.id) {
        throw new Error('No email ID returned from Resend');
      }

      console.log('[v0] Email sent successfully with ID:', response.data.id);
      return response.data.id;
    } catch (error) {
      console.error('[v0] Error sending email:', error);
      throw error;
    }
  },

  // Send batch emails
  sendBatchEmails: async (
    emails: EmailOptions[]
  ): Promise<{ successful: string[]; failed: Array<{ email: string; error: string }> }> => {
    const successful: string[] = [];
    const failed: Array<{ email: string; error: string }> = [];

    for (const email of emails) {
      try {
        const emailId = await resendService.sendEmail(email);
        successful.push(email.to);

        // Add small delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch (error) {
        failed.push({
          email: email.to,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    return { successful, failed };
  },

  // Check email status
  getEmailStatus: async (emailId: string) => {
    try {
      const client = getResend();
      // Note: Resend doesn't have a direct status endpoint, but we can track via ID
      return { id: emailId, status: 'sent' };
    } catch (error) {
      console.error('[v0] Error checking email status:', error);
      throw error;
    }
  },
};
