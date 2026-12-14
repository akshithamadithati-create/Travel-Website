# Day 15 – Hotel Search Application

## Project Overview

This project is built using Next.js App Router. It demonstrates API development, hotel searching, React Query, caching, error handling, and server-side data fetching.

## Features

- Hotel search by city.
- Filter hotels by maximum price.
- API returns JSON data based on search filters.
- Artificial API delay of 1.5 seconds.
- Random API failures to test error handling.
- Loading, error, retry, and empty states.
- React Query for client-side data fetching.
- Server Component with 60-second revalidation.
- API key stored securely using environment variables.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- TanStack React Query

## Pages and Data Fetching

| Page / Component | Data Source | Rendering / Fetching | Caching |
|---|---|---|---|
| `/hotels` | `/api/hotels` | Client Component using React Query | `staleTime: 60 seconds` |
| `/hotels/server` | `/api/hotels` | Server Component using fetch | Revalidate every 60 seconds |
| `/api/hotels` | Local hotel data | Next.js Route Handler | API response |

## API Details

**Endpoint:** `/api/hotels`

Supported query parameters:

- `city` – Filter hotels by city.
- `maxPrice` – Filter hotels by maximum price.

Example:

`/api/hotels?city=Goa`

`/api/hotels?maxPrice=3500`

`/api/hotels?city=Goa&maxPrice=4500`

## Environment Variables

The API key is stored in `.env.local`.

Example:

`PARTNER_API_KEY=your_fake_partner_key`

Never commit `.env.local` or expose secret keys in client-side code.

Use `.env.example` to document required environment variables without including actual secrets.

## Running the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

`http://localhost:3000`

## Production Build

```bash
npm run build
```

## Project Structure

```text
src/
 └── app/
     ├── api/
     │   └── hotels/
     │       └── route.ts
     └── hotels/
         ├── page.tsx
         └── server/
             └── page.tsx
```

## Learning Outcomes

- Creating API routes in Next.js.
- Fetching and filtering API data.
- Using React Query.
- Handling loading and error states.
- Managing environment variables.
- Understanding client-side caching and server-side revalidation.
