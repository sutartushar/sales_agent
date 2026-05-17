# ⚡ Quick Start Checklist

## ✅ Pre-Launch Checklist

Before using the AI Sales Agent, complete these steps:

### 1. API Key Setup (5 minutes)
- [ ] Get Gemini API key from https://aistudio.google.com/app/apikeys
- [ ] Get Resend API key from https://resend.com/api-keys
- [ ] Copy credentials to .env.local

```bash
# .env.local should contain:
GOOGLE_GEMINI_API_KEY=xxx
RESEND_API_KEY=xxx
RESEND_FROM_EMAIL=noreply@yourdomain.com
```

### 2. Start Application (2 minutes)
```bash
# Terminal 1: Start dev server
pnpm dev

# Open http://localhost:3000 in browser
```

### 3. Upload Sample Leads (3 minutes)
1. Go to "Leads" tab
2. Create CSV file with at least 2 prospects:
   ```csv
   name,email,company,position,linkedin_url
   John Doe,john@example.com,Acme Corp,CEO,https://linkedin.com/in/johndoe
   Jane Smith,jane@example.com,Tech Inc,CTO,https://linkedin.com/in/janesmith
   ```
3. Upload CSV file
4. See "Leads uploaded successfully" message

### 4. Generate First Email (2 minutes)
1. Go to "Email" tab
2. Select a lead
3. Enter:
   - Your Name: "Jane Smith"
   - Your Role: "Sales Manager"
   - Product Description: "SaaS platform for sales automation"
4. Click "Generate Email"
5. Review the generated email
6. Click "Send Email" (Resend will send automatically)

### 5. Check Email Sent (1 minute)
1. After clicking "Send Email", check the lead status changes to "email_sent"
2. Email is automatically sent via Resend (no authentication needed)
3. Check your email inbox if using a real email address

### 6. Generate LinkedIn Message (2 minutes)
1. Go to "LinkedIn" tab
2. Select a lead
3. Enter your name and product description
4. Click "Generate LinkedIn Message"
5. Review generated message
6. Click "Open LinkedIn Profile"
7. Copy message and send manually

### 7. Monitor Campaign (1 minute)
1. Go to "Campaigns" tab
2. See real-time statistics
3. View lead status breakdown
4. Check recent activity feed

## 🎯 First 15 Minutes Guide

**Minutes 0-5**: Setup
- Get API keys (Gemini + Resend)
- Add to .env.local
- Run `pnpm dev`

**Minutes 5-8**: Upload
- Create sample CSV
- Upload to "Leads" tab
- See leads appear

**Minutes 8-12**: Generate
- Go to "Email" tab
- Generate personalized email
- Send with Resend (automatic)

**Minutes 12-15**: Monitor
- Check "Campaigns" tab
- See analytics
- Celebrate! 🎉

## 📋 File Checklist

All these files have been created for you:

### Configuration
- [ ] .env.example - Template for environment variables
- [ ] setup.sh - Interactive setup script

### Documentation
- [ ] README.md - Complete user guide
- [ ] IMPLEMENTATION.md - Technical architecture
- [ ] BUILD_SUMMARY.md - Project overview
- [ ] PROJECT_COMPLETE.md - Full feature summary
- [ ] QUICKSTART.md - This file!

### Application Code
- [ ] app/page.tsx - Main dashboard
- [ ] app/layout.tsx - Root layout
- [ ] 6 React components (email, linkedin, leads, etc.)
- [ ] 6 API routes (generate, send, upload, etc.)
- [ ] 4 utility services (db, gemini, resend, types)

## 🚀 Next Steps

After first 15 minutes:

1. **Customize for Your Business**
   - Edit Gemini prompts in `lib/gemini.ts`
   - Adjust email templates
   - Customize lead fields

2. **Test More Features**
   - Upload 10+ leads
   - Generate multiple emails
   - Track campaign progress
   - Test analytics

3. **Deploy to Vercel** (optional but recommended)
   ```bash
   git add .
   git commit -m "AI Sales Agent"
   git push origin main
   # Then import to Vercel at vercel.com/new
   ```

4. **Prepare for Production**
   - Set up database (Supabase, PostgreSQL)
   - Add user authentication
   - Replace in-memory storage
   - Add security measures

## ❓ Troubleshooting

### "Cannot find module '@google/generative-ai'"
```bash
# Re-install dependencies
pnpm install
pnpm dev
```

### "GOOGLE_GEMINI_API_KEY is not set"
- Check .env.local has the key
- Restart dev server after adding
- Verify key is not empty

### "RESEND_API_KEY is not set"
- Go to https://resend.com/api-keys
- Copy your API key
- Add to .env.local
- Restart dev server

### "Email not sending"
- Check RESEND_API_KEY is valid
- Verify RESEND_FROM_EMAIL is set
- Check recipient email format is valid
- Check Resend free tier limit (100/day)

### "CSV upload failed"
- Check columns: name, email (required)
- Other columns are optional
- Max file size: 10MB

## 📞 Support

1. Check README.md for detailed setup
2. Review IMPLEMENTATION.md for technical help
3. Look at console logs for errors
4. Check environment variables
5. Review Resend and Google API documentation

## ✨ Key Shortcuts

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Run production build locally
pnpm start

# Check for errors
pnpm build

# Format code
pnpm format

# Type check
pnpm type-check
```

## 🎓 Learning Resources

**Included Documentation**
- README.md - How to use the app
- IMPLEMENTATION.md - How it works internally
- BUILD_SUMMARY.md - What was built
- PROJECT_COMPLETE.md - Full feature list

**External Resources**
- [Google Gemini API](https://ai.google.dev)
- [Resend Email API](https://resend.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)

## 🎉 You're Ready!

Everything is set up and ready to go. Start with the **First 15 Minutes Guide** above and you'll be:
- ✅ Generating AI emails
- ✅ Sending via Resend (free, 100/day)
- ✅ Tracking campaigns
- ✅ Managing sales pipeline

Good luck! 🚀

---

For more details, see README.md or PROJECT_COMPLETE.md
