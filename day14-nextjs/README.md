# Travel Explorer – Next.js

## Project Overview

Travel Explorer is a travel website built using Next.js, TypeScript, and Tailwind CSS. Users can explore destinations, view destination details, and add destinations to their wishlist.

## Features

- Destinations listing using local JSON data.
- Dynamic destination pages using URL slugs.
- Static page generation using `generateStaticParams()`.
- Custom 404 page for unknown destinations.
- Wishlist functionality using React state and localStorage.
- Hotel price page configured with Incremental Static Regeneration (ISR).
- Responsive layout with header and footer.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Local JSON data
- Browser localStorage

## Pages and Rendering Modes

| Page | Rendering Mode | Why? |
|---|---|---|
| Home (`/`) | Static | Displays the main travel explorer page with mostly fixed content. |
| Destinations (`/destinations`) | Static | Displays destination data from a local JSON file. |
| Destination Details (`/destinations/[slug]`) | Static Generation (SSG) | Pages are generated at build time using `generateStaticParams()`. |
| Not Found (`/_not-found`) | Static | Displays a predefined message for unknown destinations. |
| Hotels (`/hotels`) | ISR | The page is configured to revalidate every 60 seconds using `revalidate = 60`. |

**Note:** The WishlistButton is a Client Component because it uses React state, effects, and localStorage.

## Project Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Project Structure

```text
src/
 ├── app/
 │    ├── destinations/
 │    │    ├── [slug]/
 │    │    │    └── page.tsx
 │    │    ├── not-found.tsx
 │    │    └── page.tsx
 │    ├── hotels/
 │    │    └── page.tsx
 │    ├── globals.css
 │    ├── layout.tsx
 │    └── page.tsx
 ├── components/
 │    └── WishlistButton.tsx
 ├── data/
 │    └── destinations.json
 ├── lib/
 │    └── destinations.ts
 └── types/
      └── destination.ts
```

## Author

Travel Explorer – Day 14 Next.js Assignment
