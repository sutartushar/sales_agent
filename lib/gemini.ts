import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI: GoogleGenerativeAI | null = null;

function getGenAI(): GoogleGenerativeAI {
  if (!genAI) {
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GOOGLE_GEMINI_API_KEY environment variable is not set');
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
}

interface EmailGenerationParams {
  leadName: string;
  company: string;
  position: string;
  senderName: string;
  senderRole: string;
  productDescription: string;
  customContext?: string;
}

interface LinkedInGenerationParams {
  leadName: string;
  company: string;
  position: string;
  senderName: string;
  productDescription: string;
  customContext?: string;
}

export const geminiService = {
  // Generate personalized email
  generateEmail: async (params: EmailGenerationParams): Promise<string> => {
    try {
      const model = getGenAI().getGenerativeModel({ model: 'gemini-pro' });

      const prompt = `You are an expert sales copywriter. Generate a compelling, personalized cold email for the following prospect:

Prospect Details:
- Name: ${params.leadName}
- Company: ${params.company}
- Position: ${params.position}

Sender Details:
- Name: ${params.senderName}
- Role: ${params.senderRole}

Product/Service:
${params.productDescription}

${params.customContext ? `Additional Context:\n${params.customContext}` : ''}

Requirements:
- Keep the email to 3-4 paragraphs
- Make it personal and relevant to their role
- Include a clear, non-pushy call-to-action
- Use professional but friendly tone
- Do NOT include subject line, just the body
- Do NOT include greetings or sign-offs

Generate the email body only:`;

      const result = await model.generateContent(prompt);
      const response = result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating email:', error);
      throw new Error(`Failed to generate email: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Generate personalized LinkedIn message
  generateLinkedInMessage: async (params: LinkedInGenerationParams): Promise<string> => {
    try {
      const model = getGenAI().getGenerativeModel({ model: 'gemini-pro' });

      const prompt = `You are an expert in LinkedIn outreach and networking. Generate a compelling, personalized LinkedIn connection message for the following prospect:

Prospect Details:
- Name: ${params.leadName}
- Company: ${params.company}
- Position: ${params.position}

Sender Details:
- Name: ${params.senderName}

Product/Service:
${params.productDescription}

${params.customContext ? `Additional Context:\n${params.customContext}` : ''}

Requirements:
- Keep the message to 2-3 sentences maximum (LinkedIn character limits apply)
- Make it personal and relevant to their role
- Mention something specific about their work or industry
- Include a clear reason for connecting
- Use professional but authentic tone
- No emojis or excessive punctuation
- Do NOT include greetings like "Hi" or sign-offs, just the message body

Generate only the message body:`;

      const result = await model.generateContent(prompt);
      const response = result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating LinkedIn message:', error);
      throw new Error(`Failed to generate LinkedIn message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Generate email subject lines
  generateEmailSubject: async (leadName: string, company: string, topic: string): Promise<string> => {
    try {
      const model = getGenAI().getGenerativeModel({ model: 'gemini-pro' });

      const prompt = `Generate a compelling, personalized email subject line for a cold email to ${leadName} at ${company} about ${topic}. 

Requirements:
- Keep it under 60 characters
- Make it relevant to their company/industry
- Include personalization element
- Avoid spam trigger words
- Return only the subject line, nothing else`;

      const result = await model.generateContent(prompt);
      return result.response.text().trim();
    } catch (error) {
      console.error('Error generating subject:', error);
      throw new Error(`Failed to generate subject line: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },
};
