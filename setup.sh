#!/bin/bash

# AI Sales Agent - Setup Script
# This script helps configure the AI Sales Agent application

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║        AI Sales Agent - Setup Guide                           ║"
echo "║   Automated Outbound Sales Pipeline with Gemini & Gmail      ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if .env.local exists
if [ -f ".env.local" ]; then
    echo "✓ .env.local already exists"
else
    echo "Creating .env.local from template..."
    cp .env.example .env.local
    echo "✓ Created .env.local"
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║          STEP 1: Get Your Gemini API Key                      ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "1. Visit: https://aistudio.google.com/app/apikeys"
echo "2. Click 'Create API Key'"
echo "3. Copy the key and paste it below"
echo ""
echo "Enter your GOOGLE_GEMINI_API_KEY (or press Enter to skip):"
read -r gemini_key

if [ -n "$gemini_key" ]; then
    # Update .env.local with Gemini key (cross-platform compatible)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        sed -i '' "s/GOOGLE_GEMINI_API_KEY=.*/GOOGLE_GEMINI_API_KEY=$gemini_key/" .env.local
    else
        sed -i "s/GOOGLE_GEMINI_API_KEY=.*/GOOGLE_GEMINI_API_KEY=$gemini_key/" .env.local
    fi
    echo "✓ Added Gemini API key to .env.local"
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║          STEP 2: Set Up Gmail API                             ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "To set up Gmail API:"
echo "1. Go to: https://console.cloud.google.com"
echo "2. Create a new project"
echo "3. Search for 'Gmail API' and enable it"
echo "4. Click 'Create Credentials' → OAuth 2.0 (Desktop app)"
echo "5. Download the credentials JSON file"
echo "6. Extract CLIENT_ID and CLIENT_SECRET"
echo ""

echo "Enter your GMAIL_CLIENT_ID (or press Enter to skip):"
read -r gmail_id

echo "Enter your GMAIL_CLIENT_SECRET (or press Enter to skip):"
read -r gmail_secret

if [ -n "$gmail_id" ] && [ -n "$gmail_secret" ]; then
    if [[ "$OSTYPE" == "darwin"* ]]; then
        sed -i '' "s/GMAIL_CLIENT_ID=.*/GMAIL_CLIENT_ID=$gmail_id/" .env.local
        sed -i '' "s/GMAIL_CLIENT_SECRET=.*/GMAIL_CLIENT_SECRET=$gmail_secret/" .env.local
    else
        sed -i "s/GMAIL_CLIENT_ID=.*/GMAIL_CLIENT_ID=$gmail_id/" .env.local
        sed -i "s/GMAIL_CLIENT_SECRET=.*/GMAIL_CLIENT_SECRET=$gmail_secret/" .env.local
    fi
    echo "✓ Added Gmail credentials to .env.local"
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║          STEP 3: Final Setup                                  ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    pnpm install
    echo "✓ Dependencies installed"
fi

echo ""
echo "✓ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  pnpm dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "For more information, see README.md"
