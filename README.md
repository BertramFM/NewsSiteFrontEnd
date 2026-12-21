# NewsAggregator+ Frontend

A React frontend project for my NewsAggregator backend project, which collects news articles and makes it quicker to get an overview of articles of a certain topic for a specific period of time.

**Deployed:** https://newssite.codeshow.dk

**Backend repo:** https://github.com/BertramFM/NewsAggregator (API deployed at https://news.codeshow.dk, CORS-restricted to the frontend)

## What the project does

1. New articles are fetched regularly from The Guardian and stored.
2. Each article gets a short English summary and a sentiment score from -1 (negative) to 1 (positive).
3. For each topic, a shared summary is made for a day or a week.
4. Users subscribe to the topics and frequency they want to follow and read the summaries on the digests page.

Good to know:
- Summaries and sentiment are made by an AI (Google Gemini) and can contain errors.
- No user data is ever sent to the AI, only the text of the articles.
- Articles can be read without logging in. Full text, subscriptions and digests require an account.
- Users only see summaries made after they started subscribing.

## Pages

| Route | Access | Description |
| --- | --- | --- |
| `/` | ANYONE | Start page |
| `/articles` | ANYONE | All articles with topic filter |
| `/login`, `/register` | ANYONE | Login and sign-up |
| `/about` | ANYONE | About the project |
| `/articles/:id` | USER | Full article with AI summary and sentiment |
| `/digests` | USER | The user's digests with topic filter |
| `/subscriptions` | USER | Subscribe to and unsubscribe from topics |

If you try to open a protected route without being logged in, you are redirected to `/login`.

## Tech

React, React Router, Vite and CSS Modules. Login uses a JWT stored in `localStorage`.

## Deployment

A push to `main` triggers GitHub Actions, which builds the project and syncs `dist/` to the droplet with rsync. Caddy serves the files over HTTPS.
