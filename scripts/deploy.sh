#!/bin/bash

# Deployment script for Vercel

echo "🚀 Starting deployment to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local file not found. Please create it with your environment variables."
    echo "📝 Copy from .env.local.example and add your API keys."
    exit 1
fi

# Build the project first
echo "🔨 Building the project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Deploy to Vercel
    echo "🌐 Deploying to Vercel..."
    vercel --prod
    
    echo "🎉 Deployment completed!"
    echo "📱 Don't forget to set your environment variables in Vercel dashboard:"
    echo "   - NEXT_PUBLIC_GEMINI_API_KEY"
else
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi