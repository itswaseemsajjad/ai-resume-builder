# AI Resume Builder

Build professional, ATS-optimized resumes with GPT-4o AI assistance and export to PDF.

## Features
- AI content enhancement with GPT-4o (experience descriptions, summaries)
- PDF export with @react-pdf/renderer
- Secure authentication with NextAuth.js
- SQLite database via Prisma ORM
- 5-step guided resume builder
- Clean, professional PDF template

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite via Prisma
- **AI**: OpenAI GPT-4o
- **PDF**: @react-pdf/renderer
- **Auth**: NextAuth.js

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` and add:
- `OPENAI_API_KEY` — from https://platform.openai.com/api-keys
- `NEXTAUTH_SECRET` — any random 32+ character string
- `NEXTAUTH_URL` — http://localhost:3000

### 3. Initialize database
```bash
npm run db:push
```

### 4. Start development server
```bash
npm run dev
```

Open http://localhost:3000, register an account, and start building your resume!

## Usage
1. Register/Login
2. Click "New Resume"
3. Fill in 5 steps: Personal Info -> Experience -> Education -> Skills -> Summary
4. Use AI buttons to enhance content
5. Preview and download as PDF
