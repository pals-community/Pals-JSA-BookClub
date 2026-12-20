# Pals - JSA Book Club

Rate every comic on the reading order of The Comics Pals JSA book club.

**Live site:** https://comicpals-jsa-the-book-club.vercel.app/

## Screenshots

<img width="1903" height="917" alt="image" src="https://github.com/user-attachments/assets/4653411a-882d-4b4c-af24-c2815290bf20" />

<img width="1905" height="915" alt="image" src="https://github.com/user-attachments/assets/da7b1982-cd9d-4d8c-be30-042242ddb4b4" />

## Features

- **Rate the reading order** — score each comic on the shelf and see the club average and number of votes.
- **Club code** — members enter their name and, to save a rating, the club code.
- **Previously in the DCU** — a recap to catch up on the story.

## Framework

[ultra-light-js](https://www.npmjs.com/package/ultra-light-js)

## Dependencies

- [@upstash/redis](https://www.npmjs.com/package/@upstash/redis)
- [express](https://www.npmjs.com/package/express)

## Run locally

```bash
pnpm install
pnpm dev
```

Ratings need the variables listed in `.env.example`.
