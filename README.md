# IT Career Path Assessment

A Next.js web application that helps students discover their ideal IT career path through a 20-question assessment.

## Features

- 🎯 20-question career assessment
- 📊 16 different IT career paths
- 👨‍💼 Admin dashboard with analytics
- 📈 Real-time career path rankings
- 🎓 Year level distribution graphs
- 💾 Vercel Postgres database integration
- 🎨 Modern, responsive UI with Tailwind CSS
- 📱 Fully mobile responsive

## Career Paths Covered

1. Project Manager
2. IT Consultant
3. UI/UX Designer
4. Frontend Developer
5. Backend Developer
6. Full Stack Developer
7. Security Engineer
8. Data Analyst
9. Business Intelligence Analyst
10. Machine Learning Engineer
11. Prompt Engineer
12. Network Administration
13. Offensive (Ethical Hacking / Pen Testing)
14. Defensive (Security Operations / Monitoring)
15. Cloud & IT Infrastructure Specialist
16. DevOps Engineer

## Deployment to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"

### Step 3: Add Vercel Postgres Database

1. In your Vercel project dashboard, go to "Storage" tab
2. Click "Create Database"
3. Select "Postgres"
4. Choose a name (e.g., "it-career-assessment-db") and region
5. Click "Create"
6. Vercel will automatically add these environment variables to your project:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`
   - `POSTGRES_USER`
   - `POSTGRES_HOST`
   - `POSTGRES_PASSWORD`
   - `POSTGRES_DATABASE`

### Step 4: Set Admin Password

1. Go to your project settings in Vercel
2. Navigate to "Environment Variables"
3. Add a new variable:
   - **Name:** `ADMIN_PASSWORD`
   - **Value:** Your secure password (e.g., `admin123` or create a strong password)
4. Click "Save"
5. Redeploy your application (Vercel will prompt you)

### Step 5: Database Initialization

The database table will be created automatically on the first assessment submission. No manual setup required!

## Local Development (Optional)

If you want to test locally:

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file:
```bash
ADMIN_PASSWORD=your-password-here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

**Note:** Local development uses in-memory storage. Data will be lost when the server restarts. Deploy to Vercel for persistent storage.

## Usage

### For Students

1. Visit your deployed URL (e.g., `your-app.vercel.app`)
2. Enter your name and year level
3. Complete the 20-question assessment
4. View your personalized career recommendations

### For Admins

1. Visit `your-app.vercel.app/admin`
2. Enter the admin password you set in Vercel
3. View:
   - Total assessments count
   - Top 3 career paths (podium view)
   - Year level distribution graph
   - Complete career path rankings
   - All assessment results table

## Admin Dashboard Features

- **Real-time Analytics:** Auto-refreshes every 5 minutes
- **Top 3 Podium:** Gold, silver, bronze medals for top career paths
- **Year Level Graph:** Visual bar chart showing student distribution
- **Rankings Table:** All career paths sorted by popularity
- **Results Table:** Complete list of all student assessments with:
  - Student name
  - Year level
  - Top career path
  - Score
  - Submission date/time

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Vercel Postgres
- **Deployment:** Vercel
- **UI Features:** Glass morphism, gradients, animations

## Project Structure

```
├── app/
│   ├── page.tsx                    # Landing page (name + year input)
│   ├── assessment/page.tsx         # 20-question assessment
│   ├── results/page.tsx            # Results page
│   ├── admin/page.tsx              # Admin dashboard
│   └── api/
│       ├── submit/route.ts         # Save assessment results
│       └── admin/results/route.ts  # Fetch admin data
├── lib/
│   ├── questions.ts                # Assessment questions & scoring
│   └── localStore.ts               # In-memory storage (dev only)
└── README.md
```

## Database Schema

The application automatically creates this table on first use:

```sql
CREATE TABLE assessments (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  year_level VARCHAR(50) NOT NULL,
  answers JSONB NOT NULL,
  top_career VARCHAR(255) NOT NULL,
  top_score INTEGER NOT NULL,
  all_scores JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

## Customization

### Modify Questions

Edit `lib/questions.ts` to change questions or adjust career path scoring.

### Change Styling

The app uses Tailwind CSS. Modify classes in component files or update `tailwind.config.js`.

### Add More Career Paths

1. Add the career path to `careerPaths` array in `lib/questions.ts`
2. Update question scoring to include the new path
3. Add description in `app/results/page.tsx`

## Environment Variables

### Required for Production (Vercel)

- `ADMIN_PASSWORD` - Password for admin dashboard access
- `POSTGRES_URL` - Auto-set by Vercel Postgres
- `POSTGRES_PRISMA_URL` - Auto-set by Vercel Postgres
- `POSTGRES_URL_NON_POOLING` - Auto-set by Vercel Postgres
- `POSTGRES_USER` - Auto-set by Vercel Postgres
- `POSTGRES_HOST` - Auto-set by Vercel Postgres
- `POSTGRES_PASSWORD` - Auto-set by Vercel Postgres
- `POSTGRES_DATABASE` - Auto-set by Vercel Postgres

### Optional for Local Development

- `ADMIN_PASSWORD` - Set in `.env.local` for testing admin panel

## Troubleshooting

### Admin Dashboard Shows "Invalid Password"
- Check that `ADMIN_PASSWORD` is set in Vercel environment variables
- Redeploy after adding the variable

### Database Errors
- Ensure Vercel Postgres is properly connected
- Check that all `POSTGRES_*` variables are set
- The table will be created automatically on first submission

### Assessment Not Saving
- Check browser console for errors
- Verify database connection in Vercel logs
- Ensure the API route is accessible

## Support

For issues or questions, please check:
1. Vercel deployment logs
2. Browser console for client-side errors
3. Database connection status in Vercel dashboard

## License

MIT

---

**Ready to deploy!** Follow the steps above to get your IT Career Assessment live on Vercel. 🚀
