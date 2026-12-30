# circlo
Everything goes around.

# Circlo (milestone 1)
Homepage with sample data. Needs Node.js 20.9 or newer.

    npm install
    npm run dev     # http://localhost:3000
    npm run build

No environment variables are needed yet. The Supabase milestone will add
NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.
Never put the service role key in a NEXT_PUBLIC_ variable.

Deploy: push to GitHub, then import the repository in Vercel.
