# Meal Atlas (Next.js 16 App Router)

Modern food gallery web app built with **Next.js 16**, using TheMealDB API.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- framer-motion
- Zustand
- Axios
- TanStack Query (React Query)

## Main Features

- Ingredient gallery with responsive card grid and hover animations
- Ingredient search with 300ms debounce (client-side filter)
- Meals list by ingredient with smooth transitions
- Meal detail page with:
  - hero image
  - title/category/area
  - full instructions
  - recipe list (ingredient + measurement)
  - embedded YouTube tutorial (if available)
- Skeleton loading state on every async page
- Error boundaries (`error.tsx`) and route loading files (`loading.tsx`)
- Metadata API for SEO per page

## Routes

- `/ingredients`
- `/ingredients/[ingredient]`
- `/meals/[id]`

## Project Structure

```bash
app/
  ingredients/
    page.tsx
    loading.tsx
    error.tsx
    [ingredient]/
      page.tsx
      loading.tsx
      error.tsx
  meals/
    [id]/
      page.tsx
      loading.tsx
      error.tsx
  layout.tsx
  page.tsx

components/
  ingredients/
  meals/
  meal-detail/
  layout/
  providers/
  shared/
  ui/

hooks/
  queries/
  use-debounce.ts

lib/
  api/
  types/

stores/
  use-app-store.ts
```

## API Endpoints Used

- `${NEXT_PUBLIC_MEALDB_API_BASE_URL}/list.php?i=list`
- `${NEXT_PUBLIC_MEALDB_API_BASE_URL}/filter.php?i={ingredient-name}`
- `${NEXT_PUBLIC_MEALDB_API_BASE_URL}/lookup.php?i={meal-id}`
- `${NEXT_PUBLIC_MEALDB_INGREDIENT_IMAGE_BASE_URL}/{ingredient-name}.png`
- `${NEXT_PUBLIC_YOUTUBE_EMBED_BASE_URL}/{youtube-video-id}`

## Requirements

- Node.js 20+
- npm 10+

## Environment Variables

Create `.env` in the project root with:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_MEALDB_API_BASE_URL=https://www.themealdb.com/api/json/v1/1
NEXT_PUBLIC_MEALDB_INGREDIENT_IMAGE_BASE_URL=https://www.themealdb.com/images/ingredients
NEXT_PUBLIC_YOUTUBE_EMBED_BASE_URL=https://www.youtube.com/embed
```

## How To Run

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Open app

```bash
http://localhost:3000
```

## Production Build Check

```bash
npm run build
npm run start
```

## Notes for Audit

- Environment variables are required (see section above).
- API URLs are centralized in `.env` (no hardcoded API URL in app code).
- Data fetching is fully client-driven with React Query + Axios.
- All search behavior is client-side and case-insensitive with debounce.
