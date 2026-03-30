# 🎬 Echo Pro Marketing - AI-Powered Content Strategy Platform

**Version:** 1.0.0  
**Status:** Production Ready  
**License:** MIT

---

## 📋 Overview

Echo Pro Marketing is a **full-stack SaaS platform** that combines AI-powered content creation with bilingual support, multi-agent intelligence, and enterprise-grade security. It's designed for content creators, marketers, and agencies to generate high-converting marketing strategies, scripts, and visual assets.

### 🎯 Key Features

- **🌐 Bilingual Support:** Full EN/ES localization with language-aware AI personas
- **🤖 Multi-Agent Pipeline:** Planner → Coder → Critic → Responder architecture
- **💰 Credit-Based Billing:** Stripe integration with subscription tiers (Starter/Pro/Enterprise)
- **🎨 Image Generation:** DALL-E 3 integration for thumbnails and graphics
- **📊 Professional Dashboard:** Real-time analytics, credit tracking, and usage monitoring
- **🔐 Enterprise Security:** JWT authentication, password hashing (PBKDF2), multi-tenant isolation
- **📤 Export Functionality:** Markdown and PDF reports with metadata and cost tracking
- **🚀 Production Ready:** Docker containerization, Vercel deployment, comprehensive logging

---

## 🏗️ Architecture

### Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14, React 18, Tailwind CSS, Framer Motion |
| **Backend** | Next.js API Routes, Node.js |
| **Database** | SQLite (dev) / PostgreSQL (production) with Prisma ORM |
| **AI/LLM** | OpenAI (GPT-4, DALL-E 3) |
| **Payments** | Stripe (subscriptions, webhooks) |
| **Authentication** | JWT + bcryptjs |
| **Deployment** | Docker, Vercel, Railway |

### Database Schema

```
Users
├── id (PK)
├── email (unique)
├── password (hashed)
├── name
├── language (en/es)
├── credits (balance)
├── tier (starter/pro/enterprise)
├── createdAt
└── updatedAt

Conversations
├── id (PK)
├── userId (FK)
├── platform (YouTube/Instagram/TikTok/LinkedIn)
├── agentMode (Marketing Strategist/Script Writer/SEO Specialist)
├── brandVoice
├── messages (JSON)
├── totalCost
├── createdAt
└── updatedAt

GeneratedAssets
├── id (PK)
├── userId (FK)
├── conversationId (FK)
├── type (text/image)
├── content (URL or text)
├── costInCredits
├── createdAt
└── updatedAt

Transactions
├── id (PK)
├── userId (FK)
├── type (purchase/usage/refund)
├── amount
├── reason
├── createdAt
└── updatedAt
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** or **pnpm**
- **OpenAI API Key** (for GPT-4 and DALL-E 3)
- **Stripe Account** (for payment processing)
- **PostgreSQL** (for production) or SQLite (for development)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/lovedoctor69179/echo-pro-marketing-full.git
   cd echo-pro-marketing
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API keys
   ```

4. **Initialize the database:**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   ```
   http://localhost:3000
   ```

---

## 🔧 Configuration

### Environment Variables

| Variable | Required | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | ✅ | SQLite or PostgreSQL connection string |
| `OPENAI_API_KEY` | ✅ | OpenAI API key for GPT-4 and DALL-E 3 |
| `STRIPE_SECRET_KEY` | ✅ | Stripe secret key for payment processing |
| `STRIPE_PUBLISHABLE_KEY` | ✅ | Stripe publishable key for frontend |
| `JWT_SECRET` | ✅ | Secret key for JWT token signing (min 32 chars) |
| `NEXT_PUBLIC_APP_URL` | ✅ | Application URL (http://localhost:3000 for dev) |
| `NODE_ENV` | ✅ | Environment (development/production) |

### Stripe Webhook Setup

1. Go to **Stripe Dashboard** → **Developers** → **Webhooks**
2. Click **Add Endpoint**
3. **Endpoint URL:** `https://yourdomain.com/api/webhooks/stripe`
4. **Events to send:**
   - `checkout.session.completed`
   - `payment_intent.payment_failed`
   - `customer.subscription.updated`
5. Copy the **Webhook Secret** to `.env.local`

---

## 📊 Features & Usage

### 1. User Authentication

Users can sign up with email/password or OAuth. Passwords are hashed using bcryptjs with PBKDF2.

```bash
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
```

### 2. Bilingual Persona Engine

Select platform, agent mode, and brand voice. AI responds in user's selected language:

- **English:** Direct, action-oriented, FOMO-friendly
- **Spanish:** Trust-based, relational, neutral Latin American Spanish

### 3. Content Generation

Generate marketing strategies, scripts, and copy using the multi-agent pipeline:

```bash
POST /api/generate
{
  "platform": "YouTube",
  "agentMode": "Marketing Strategist",
  "brandVoice": "Direct, aggressive, benefit-driven",
  "prompt": "How to position real estate coaching?"
}
```

### 4. Image Generation

Create thumbnails and graphics using DALL-E 3:

```bash
POST /api/generate/image
{
  "prompt": "YouTube thumbnail for real estate coaching",
  "style": "professional"
}
```

### 5. Credit System

- **Starter Tier:** 1,000 credits/month ($9/month)
- **Pro Tier:** 5,000 credits/month ($29/month)
- **Enterprise Tier:** Unlimited credits ($99/month)

Each API call deducts credits based on token usage.

### 6. Export Reports

Download conversations as Markdown or PDF with metadata:

```bash
GET /api/export/conversation/:id?format=markdown
GET /api/export/conversation/:id?format=pdf
```

---

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t echo-pro-marketing .
```

### Run with Docker Compose

```bash
docker compose up -d
```

### Environment Variables in Docker

Create a `.env.production` file:

```env
NODE_ENV=production
DATABASE_URL=postgresql://user:password@db:5432/echo_pro
OPENAI_API_KEY=sk_live_your_key
STRIPE_SECRET_KEY=sk_live_your_key
JWT_SECRET=your_production_secret_key_min_32_chars
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

```bash
git push origin main
```

### Railway

1. Connect GitHub repository
2. Add environment variables
3. Deploy with one click

### AWS / DigitalOcean

Use the provided Dockerfile for containerized deployment.

---

## 🧪 Testing

### Run Tests

```bash
npm run test
```

### Run Bilingual Tests

```bash
npm run test:bilingual
```

### Load Testing

```bash
npm run test:load
```

---

## 📈 Monitoring & Analytics

- **Real-time Dashboard:** Track usage, credits, and revenue
- **Fiscal Logging:** Every API call logs token usage and cost
- **Error Tracking:** Comprehensive error logging and alerts
- **Performance Metrics:** Response times, throughput, error rates

---

## 🔒 Security

- ✅ **JWT Authentication:** Secure token-based sessions
- ✅ **Password Hashing:** PBKDF2 with bcryptjs
- ✅ **HTTPS Only:** Enforced in production
- ✅ **CORS Protection:** Configured for trusted domains
- ✅ **Rate Limiting:** Per-user API rate limits
- ✅ **SQL Injection Prevention:** Prisma ORM parameterized queries
- ✅ **XSS Protection:** React's built-in XSS prevention
- ✅ **CSRF Tokens:** Implemented on state-changing operations

---

## 🐛 Troubleshooting

### Database Connection Error

```bash
# Ensure DATABASE_URL is correct
npx prisma db push
```

### OpenAI API Errors

- Check API key is valid
- Verify account has sufficient credits
- Check rate limits

### Stripe Webhook Not Triggering

- Verify webhook URL is publicly accessible
- Check webhook secret matches
- Review Stripe logs for errors

---

## 📞 Support

For issues, questions, or feature requests, please open an issue on GitHub or contact support@echopro.marketing

---

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

---

## 🙏 Acknowledgments

Built with ❤️ using Next.js, OpenAI, and Stripe.

---

**Last Updated:** March 30, 2026  
**Maintained by:** Echo Pro Marketing Team
