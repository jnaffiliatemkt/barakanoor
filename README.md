# Baraka Noor

নামাজ শিক্ষা, কুরআন তিলাওয়াত, হাদিস, দোয়া, কিবলা, বুকমার্ক/অগ্রগতি ও এআই সহায়তা এক জায়গায়।

## Local run

```bash
npm run check
npm start
```

`npm start` uses `npx serve` to preview the static files locally. The AI endpoint (`/api/ai`) runs as a Vercel serverless function; for local AI testing use Vercel's local dev flow if available.

## Vercel deploy

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel as a new project.
3. Framework preset: Other / static output from the project root.
4. Add this environment variable in Vercel if AI help should work:

```text
GROQ_API_KEY
```

Do not commit the key value to GitHub. Without `GROQ_API_KEY`, the site still loads and the AI box shows a clear Bengali unavailable message.

## Data sources

- Prayer times and Hijri date: Aladhan API
- Quran text/translation and audio: AlQuran Cloud / Islamic Network CDN
- Hadith Bengali + Arabic editions: fawazahmed0 hadith-api via jsDelivr CDN

Bookmarks, progress, reciter choice, and Quran listening position are saved in the visitor's browser localStorage.
