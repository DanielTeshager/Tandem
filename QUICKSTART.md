# Quick Start Guide

Get your Twin Care Analytics platform up and running in minutes.

## Prerequisites

1. **Node.js 18+** - [Download here](https://nodejs.org/)
2. **PostgreSQL database** - Choose one:
   - [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) (easiest, free tier)
   - [Supabase](https://supabase.com/) (free tier with generous limits)
   - [Railway](https://railway.app/) (PostgreSQL hosting)
   - Local PostgreSQL installation
3. **Anthropic API Key** - [Get one here](https://console.anthropic.com/)

## 5-Minute Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Get this from your PostgreSQL provider
DATABASE_URL="postgresql://user:password@host:5432/database"

# Get from https://console.anthropic.com/
ANTHROPIC_API_KEY="sk-ant-your-key-here"
```

### Step 3: Setup Database

```bash
# Generate Prisma client
npm run db:generate

# Create database tables
npm run db:push
```

### Step 4: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## Testing with Sample Data

### Option 1: Use Provided Sample CSV

```bash
# Install tsx if not already installed
npm install

# Run the prototype analysis
npm run test:analysis sample-data/sample-huckleberry.csv
```

This will:
- Parse the sample CSV file
- Generate pediatric health analysis
- Generate parental wellbeing indicators
- Display results in your terminal

### Option 2: Import via Web Interface

1. Go to [http://localhost:3000/import](http://localhost:3000/import)
2. Upload `sample-data/sample-huckleberry.csv`
3. Click "Upload"
4. Navigate to Dashboard to see imported data

## Next Steps

### Import Your Own Data

1. Export your data from Huckleberry:
   - Open Huckleberry app
   - Settings → Export Data
   - Select date range
   - Download CSV

2. Import to Twin Care Analytics:
   - Go to `/import` page
   - Upload your CSV file
   - View in dashboard

### Generate AI Insights

1. After importing data, go to Dashboard
2. Click "Generate AI Insights" button
3. View:
   - Pediatric health analysis
   - Feeding and sleep patterns
   - Parental wellbeing indicators
   - Activity recommendations

## Troubleshooting

### Database Connection Issues

**Error**: `Can't reach database server`

**Solution**: Check your DATABASE_URL:
- Ensure the host, port, username, and password are correct
- If using Vercel Postgres, get the URL from your Vercel dashboard
- Test connection: `psql "your-database-url"`

### API Key Issues

**Error**: `Failed to generate AI analysis`

**Solution**:
- Verify ANTHROPIC_API_KEY is set in `.env`
- Check API key is valid at https://console.anthropic.com/
- Ensure you have credits available

### CSV Import Fails

**Error**: `No valid activities found in CSV`

**Solution**:
- Ensure CSV is in Huckleberry export format
- Check that required columns exist: Baby Name, Activity Type, Start Time
- Try the sample CSV first to verify setup

### Build Errors

**Error**: Module not found

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

## Database Management

### View Data (Prisma Studio)

```bash
npm run db:studio
```

Opens a visual database editor at http://localhost:5555

### Reset Database

```bash
npm run db:push -- --force-reset
```

⚠️ This will delete all data!

## Development Tips

### Project Structure

```
app/
├── api/              # API endpoints
├── dashboard/        # Main dashboard
└── import/           # CSV import page

components/
├── ui/               # Reusable UI components
└── features/         # Feature-specific components

lib/
├── ai/               # AI analysis logic
├── csv/              # CSV parsing
└── db/               # Database client
```

### Adding New Features

1. **API Endpoints**: Add to `app/api/`
2. **UI Components**: Add to `components/ui/` or `components/features/`
3. **Database Changes**:
   - Edit `prisma/schema.prisma`
   - Run `npm run db:push`

### Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `ANTHROPIC_API_KEY` - Claude API key

Optional:
- `NEXT_PUBLIC_APP_URL` - Your app URL (for production)

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repo
   - Add environment variables:
     - `DATABASE_URL`
     - `ANTHROPIC_API_KEY`
   - Deploy!

3. **Set up Database**:
   - Add Vercel Postgres from Vercel dashboard
   - Copy connection string to DATABASE_URL
   - Redeploy

Your app will be live at `https://your-project.vercel.app`

## Support

- **Documentation**: See [README.md](README.md)
- **Issues**: Open on GitHub
- **Sample Data**: Check `sample-data/` folder

---

Happy tracking! 👶👶
