# Mental skills assessment

Small **Expo (React Native)** app for the 30-question mental skills inventory from *The Triathlete’s Training Bible* (Joe Friel). Each item uses a 1–6 scale (Never → Always); the app shows per-area **totals** and **1–5 ratings** using the book’s scoring bands.

## Run

```bash
npm install
npm start
```

Then open the dev client in a simulator, device (Expo Go), or the web build (`npm run web`).

## Customize

- Question text: `src/data/questions.ts`
- How questions map to **Motivation**, **Confidence**, **Thought habits**, **Focus**, and **Visualization**: `src/data/categories.ts`

## Stack

Expo, TypeScript, React Navigation (native stack).
