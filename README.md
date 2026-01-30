# MacroMate 🏋️

Macro nutrition tracker for weightlifters. Track your protein, carbs, fat, and calories with a clean, mobile-first interface.

## Features

- 🎯 **Set daily macro targets** - Customize protein, carbs, fat, and calorie goals
- 🔍 **USDA Food Database** - Search thousands of foods from the USDA FoodData Central
- 📊 **Visual progress tracking** - Beautiful progress bars show your daily intake
- 🍽️ **Meal organization** - Log foods to Breakfast, Lunch, Dinner, or Snacks
- ✏️ **Custom foods** - Create and save your own foods and recipes
- ✅ **Edit/delete entries** - Full control over your food log
- 🔐 **Secure access** - Google OAuth with email allowlist

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (mobile-first)
- **Database:** Neon Postgres + Prisma ORM
- **Auth:** NextAuth.js v5 + Google OAuth
- **Food Data:** USDA FoodData Central API

## Setup

### 1. Clone and Install

```bash
git clone https://github.com/fehays/macromate.git
cd macromate
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

Required environment variables:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Neon Postgres connection string |
| `AUTH_SECRET` | Generate with `openssl rand -base64 32` |
| `AUTH_GOOGLE_ID` | Google OAuth Client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth Client Secret |
| `USDA_API_KEY` | USDA FoodData Central API key |

### 3. Set Up Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push
```

### 4. Add Allowed Emails

Connect to your database and add emails to the allowlist:

```sql
INSERT INTO "AllowedEmail" (id, email) VALUES (gen_random_uuid(), 'your@email.com');
```

Or use Prisma Studio:

```bash
npx prisma studio
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Getting API Keys

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://your-domain.vercel.app/api/auth/callback/google` (production)

### USDA FoodData Central
1. Go to [USDA API Key Signup](https://fdc.nal.usda.gov/api-key-signup.html)
2. Fill out the form
3. Check your email for the API key

### Neon Database
1. Go to [Neon](https://neon.tech)
2. Create a free account
3. Create a new project
4. Copy the connection string

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Color Scheme

| Color | Hex | Use |
|-------|-----|-----|
| Primary | `#DC2626` | Accents, CTAs |
| Secondary | `#1F2937` | Cards, headers |
| Accent | `#F59E0B` | Highlights |
| Background | `#111827` | Page background |
| Text | `#F9FAFB` | Primary text |

## License

MIT
