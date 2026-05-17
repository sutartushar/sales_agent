# AI Sales Agent - Outbound Sales Pipeline Manager

An intelligent JavaScript/Next.js application that automates outbound sales pipelines using Google Gemini AI for personalized email and LinkedIn message generation, with full Gmail integration for automated email sending.

## Features

- **📧 AI-Powered Email Generation**: Generate personalized, compelling cold emails using Google Gemini
- **💼 LinkedIn Message Generator**: Create tailored LinkedIn connection messages
- **⚡ Full Gmail Integration**: Automated email sending via Gmail API with OAuth2
- **📊 Campaign Tracking**: Monitor campaign progress and lead status in real-time
- **🎯 Lead Management**: Upload, organize, and manage your prospect database
- **🔐 Enterprise-Grade**: TypeScript, secure authentication, production-ready code

## Tech Stack

- **Frontend**: Next.js 16 with React 19, TypeScript, shadcn/ui
- **Backend**: Next.js API Routes, Node.js
- **AI**: Google Gemini API for content generation
- **Email**: Gmail API v1 with OAuth2 authentication
- **Styling**: Tailwind CSS

## Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- Google Gemini API key ([get it here](https://aistudio.google.com/app/apikeys))
- Google Cloud Console project with Gmail API enabled

### Installation

```bash
# Clone the repository (or create a new project)
git clone <repo-url>
cd ai-sales-agent

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### 1. Set Up Gemini API

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikeys)
2. Create a new API key
3. Add to your environment variables:

```bash
GOOGLE_GEMINI_API_KEY=your_key_here
```

### 2. Set Up Gmail API

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable the Gmail API
4. Create OAuth 2.0 credentials (Desktop application type)
5. Add the following environment variables:

```bash
GMAIL_CLIENT_ID=your_client_id
GMAIL_CLIENT_SECRET=your_client_secret
GMAIL_REDIRECT_URI=http://localhost:3000/api/auth/gmail/callback
```

For production, use your deployed URL instead of localhost.

## Usage

### 1. Upload Leads

1. Go to the **Leads** tab
2. Upload a CSV file with your prospects
3. Required columns: `name`, `email`
4. Optional columns: `company`, `position`, `linkedin_url`

**CSV Format Example:**
```csv
name,email,company,position,linkedin_url
John Doe,john@example.com,Acme Corp,CEO,https://linkedin.com/in/johndoe
Jane Smith,jane@example.com,Tech Inc,CTO,https://linkedin.com/in/janesmith
```

### 2. Generate & Send Emails

1. Go to the **Email** tab
2. Select a lead
3. Enter your details and product description
4. Click "Generate Email" to create a personalized email
5. Review and click "Send via Gmail"

### 3. Generate LinkedIn Messages

1. Go to the **LinkedIn** tab
2. Select a lead
3. Enter your details and product description
4. Click "Generate LinkedIn Message"
5. Copy the message and manually send it via LinkedIn (click "Open LinkedIn Profile")

### 4. Track Campaigns

1. Go to the **Campaigns** tab
2. View real-time statistics on:
   - Total leads
   - Emails sent
   - LinkedIn messages sent
   - Engagement status

### 5. Manage Leads

1. Go to the **Manage** tab
2. View all leads with their current status
3. See email drafts, LinkedIn drafts, and engagement information
4. Delete leads as needed

## API Routes

### Leads Management
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Upload leads from CSV
- `GET /api/leads/[id]` - Get specific lead
- `PUT /api/leads/[id]` - Update lead
- `DELETE /api/leads/[id]` - Delete lead

### Email Generation
- `POST /api/generate/email` - Generate personalized email with AI

### LinkedIn Generation
- `POST /api/generate/linkedin` - Generate LinkedIn message with AI

### Email Sending
- `POST /api/email/send` - Send email via Gmail API

### Gmail Authentication
- `GET /api/auth/gmail/callback` - OAuth2 callback handler

## Project Structure

```
app/
├── page.tsx                    # Main dashboard
├── layout.tsx                  # Root layout
└── api/
    ├── leads/
    │   ├── route.ts           # Lead upload & retrieval
    │   └── [id]/route.ts      # Individual lead operations
    ├── generate/
    │   ├── email/route.ts     # Email generation
    │   └── linkedin/route.ts  # LinkedIn message generation
    ├── email/
    │   └── send/route.ts      # Email sending
    └── auth/
        └── gmail/
            └── callback/route.ts  # Gmail OAuth callback

components/
├── lead-upload.tsx            # CSV upload interface
├── lead-management.tsx        # Lead table & management
├── email-generator.tsx        # Email generation UI
├── linkedin-generator.tsx     # LinkedIn message generator
├── campaign-tracker.tsx       # Statistics & tracking
└── settings-panel.tsx         # Configuration panel

lib/
├── types.ts                   # TypeScript interfaces
├── db.ts                      # In-memory lead database
├── gemini.ts                  # Google Gemini AI service
└── gmail.ts                   # Gmail API integration
```

## Key Components Explained

### Lead Database (`lib/db.ts`)
Currently uses in-memory storage. For production, replace with a proper database (Supabase, PostgreSQL, etc.).

### Gemini Service (`lib/gemini.ts`)
- Generates personalized emails using GPT-level AI
- Creates compelling LinkedIn connection messages
- Generates subject lines
- All generation is lazy-loaded to avoid build-time errors

### Gmail Service (`lib/gmail.ts`)
- Handles OAuth2 authentication
- Sends emails via Gmail API
- Supports batch sending with rate limiting

## Deployment

### Deploy to Vercel

```bash
# Push to GitHub
git push origin main



### Production Considerations

1. **Database**: Replace in-memory storage with a real database
2. **Session Management**: Store Gmail tokens securely (database or encryption)
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **Error Handling**: Add comprehensive error tracking (Sentry, etc.)
5. **Monitoring**: Monitor API usage and performance

## Limitations & Future Enhancements

- **Current**: Leads stored in memory (lost on server restart)
- **Future**: Persist to database, add user authentication
- **Current**: Gmail tokens in memory
- **Future**: Secure token storage and refresh handling
- **Current**: Manual LinkedIn sending
- **Future**: LinkedIn API integration for automated sending

## Troubleshooting

### "Gmail not authenticated" error
- Go to Settings tab
- Follow the Gmail setup instructions
- Ensure redirect URI matches your deployment URL

### API key validation errors
- Ensure environment variables are set in Vercel
- Restart the dev server after adding environment variables
- Check that keys are valid and not expired

### Email generation failures
- Verify GOOGLE_GEMINI_API_KEY is set correctly
- Check API quota and rate limits
- Review error logs for detailed messages

# sales_agent
