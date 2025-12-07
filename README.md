# Twin Care Analytics Platform

AI-powered twin care tracking and insights platform that helps parents monitor their twins' health, development, and detect parental wellbeing indicators from care patterns.

## Features

### 📊 Comprehensive Tracking
- **Feeding**: Track breast milk, formula, and solid food intake with amounts and timing
- **Sleep**: Monitor nap and night sleep patterns with quality indicators
- **Diapers**: Log wet/dirty diapers with output patterns
- **Growth**: Record weight, length, and head circumference measurements
- **Medicine**: Track medications and supplements
- **Activities**: Log tummy time, sensory play, outdoor time, and more
- **Milestones**: Document physical, cognitive, social, and communication milestones

### 🤖 AI-Powered Insights
- **Pediatric Health Analysis**: Evidence-based insights on feeding, sleep, hydration, and growth
- **Twin Comparison**: Side-by-side analysis to understand each child's unique needs
- **Parental Wellbeing Detection**: Infers stress, sleep deprivation, and support needs from care patterns
- **Activity Recommendations**: Age-appropriate developmental activities
- **Red Flag Detection**: Identifies health concerns requiring medical attention

### 🔄 Data Import
- Import historical data from Huckleberry CSV exports
- Automatic child detection and activity mapping
- Duplicate prevention

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Shadcn/ui patterns
- **Charts**: Recharts
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Anthropic Claude API (3.5 Sonnet)
- **Deployment**: Vercel (recommended)

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Anthropic API key

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd Tandem
npm install
```

### 2. Database Setup

Create a PostgreSQL database and update the connection string:

```bash
cp .env.example .env
```

Edit `.env` and set your database URL:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/twin_care?schema=public"
ANTHROPIC_API_KEY="sk-ant-your-api-key-here"
```

### 3. Initialize Database

Generate Prisma client and push schema to database:

```bash
npm run db:generate
npm run db:push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Importing Data

1. Export your data from Huckleberry app (Settings → Export Data)
2. Go to `/import` page
3. Upload the CSV file
4. Data will be automatically parsed and imported

### Generating AI Insights

1. Go to Dashboard
2. Click "Generate AI Insights"
3. View pediatric health analysis, twin comparisons, and parental wellbeing indicators

### Viewing Analytics

The dashboard provides:
- Today's activity summary for each twin
- Weekly feeding and sleep patterns
- Quick action buttons for logging new activities
- AI-generated insights and recommendations

## Database Schema

### Child
- Basic info: name, birth date, gender
- Linked to user account
- Has many activities

### Activity (Unified Model)
- Type: FEED, DIAPER, SLEEP, GROWTH, MEDICINE, ACTIVITY, MILESTONE
- Timestamps: start time, end time, duration
- Metadata: Flexible JSON for type-specific data
- Notes: Free text

### Analysis
- Stores AI analysis results
- Types: DAILY, WEEKLY, ON_DEMAND, COMPARATIVE
- Includes insights, recommendations, and parental wellbeing indicators

## API Endpoints

### Children
- `GET /api/children?userId=<id>` - List all children
- `POST /api/children` - Create new child

### Activities
- `GET /api/activities?childId=<id>&type=<type>&startDate=<date>&endDate=<date>` - Get activities
- `POST /api/activities` - Log new activity

### Import
- `POST /api/import/csv` - Import Huckleberry CSV

### Analysis
- `POST /api/analysis` - Generate AI analysis
- `GET /api/analysis?userId=<id>` - Get historical analyses

## AI Analysis Types

### Pediatric Health Analysis
Analyzes individual child's:
- Feeding patterns and intake
- Sleep quality and duration
- Hydration status (via diaper output)
- Growth trajectory
- Age-appropriate recommendations

### Twin Comparison
Compares both twins to identify:
- Similar patterns and behaviors
- Differences in needs
- Which twin needs more attention
- Schedule synchronization opportunities

### Parental Wellbeing
Infers parental stress indicators from:
- Night feeding frequency (sleep disruption)
- Feeding burden (frequency, amounts)
- Schedule predictability
- Logging patterns (gaps indicate overwhelm)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `ANTHROPIC_API_KEY`
4. Deploy

The app will automatically:
- Build the Next.js app
- Generate Prisma client
- Deploy serverless functions

### Database Hosting

Recommended options:
- **Vercel Postgres**: Seamless integration
- **Supabase**: Free tier available
- **Railway**: PostgreSQL hosting
- **Neon**: Serverless Postgres

## Development

### Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── dashboard/        # Dashboard page
│   ├── import/           # Import page
│   └── page.tsx          # Homepage
├── components/
│   ├── ui/               # Base UI components
│   └── features/         # Feature-specific components
├── lib/
│   ├── ai/               # AI analysis modules
│   ├── csv/              # CSV parsing
│   ├── db/               # Database client
│   ├── types/            # TypeScript types
│   └── utils/            # Utility functions
└── prisma/
    └── schema.prisma     # Database schema
```

### Running Prisma Studio

To view and edit database data:

```bash
npm run db:studio
```

## Future Enhancements

- [ ] Real-time activity logging with mobile app
- [ ] Push notifications for feeding/sleep reminders
- [ ] Export reports as PDF
- [ ] Integration with pediatrician portals
- [ ] Multi-language support
- [ ] Voice input for hands-free logging
- [ ] Predictive insights (next feeding time, sleep windows)
- [ ] Community features (anonymous twin parent forums)
- [ ] Integration with smart devices (baby monitors, smart scales)

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for parents of twins
