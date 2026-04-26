SAVORLY
Recipe App with Telegram Bot Import
Technical Specification  |  v1.0  |  2025

1. Project Overview
Savorly is a mobile-first SPA (Single Page Application) for discovering, saving, and sharing recipes. The key differentiator is a Telegram bot integration that allows users to submit recipe text and video to the bot, which parses and structures the content and pushes it into the app automatically.

Primary goal of this project:
•	Demonstrate production-quality frontend skills for a Junior Frontend Developer position
•	Show clean React architecture, component design, state management, and API integration
•	Deliver a visually polished, responsive UI consistent with the provided design reference

2. Technology Stack
2.1 Frontend
Category	Technology	Purpose
Framework	React 18	Core UI framework, component model, hooks
Language	JavaScript (ES2022+)	Primary language; JSDoc for type hints where needed
Type Hints	JSDoc annotations	Inline @param/@returns docs on hooks and services — no build step needed
Routing	React Router v6	SPA navigation, protected routes, lazy loading
State Management	Zustand	Lightweight global state for auth, user data, recipes
Server State	TanStack Query (React Query)	API data fetching, caching, pagination, invalidation
Styling	Tailwind CSS v3	Utility-first CSS, consistent design tokens
UI Components	shadcn/ui	Accessible, unstyled base components built on Radix UI
Animations	Framer Motion	Page transitions, shimmer skeletons, modal animations
Forms	React Hook Form + Zod	Performant forms with schema-based validation
HTTP Client	Axios	API calls, interceptors for auth token injection
Icons	Lucide React	Clean open-source icon set
Build Tool	Vite	Fast dev server and optimized production builds

Note on JavaScript vs TypeScript:
The project is written in JavaScript. To maintain code clarity and catch errors early, all custom hooks, API service functions, and Zustand store slices must include JSDoc annotations (@param, @returns, @typedef). This approach demonstrates awareness of typing without requiring a full TypeScript setup.

2.2 Backend
The backend is a separate service. Its full implementation is outside the frontend scope, but must expose all API endpoints described in Section 5. Recommended stack:
Category	Technology	Purpose
Runtime	Node.js 20 + Express	REST API server
Language	JavaScript (ES2022+)	Consistent with frontend language choice
Database	PostgreSQL 15	Primary relational data store
ORM	Prisma	Type-safe DB access, migrations
Authentication	JWT (access + refresh tokens)	Stateless auth, token rotation
File Storage	Cloudinary	Recipe images and video storage
Telegram Bot	Telegraf.js	Bot framework for Node.js
Containerization	Docker + Docker Compose	Reproducible dev and prod environments
Reverse Proxy	Nginx	Static file serving, SSL termination, API proxying

3. Frontend Architecture
3.1 Project Structure
Feature-based folder structure (not layer-based):
•	src/features/ — self-contained feature modules (auth, recipes, profile, telegram)
•	src/shared/ — reusable UI components, hooks, utils, constants
•	src/app/ — router, providers, global layout
•	src/api/ — Axios instance, API service functions grouped by domain

3.2 Key Architectural Principles
•	SPA with client-side routing — no full page reloads
–	React Router v6 with lazy-loaded route components (React.lazy + Suspense)
–	Animated page transitions via Framer Motion
•	Separation of concerns
–	UI components are purely presentational — no direct API calls inside JSX
–	All data fetching lives in custom hooks using TanStack Query
–	Business logic extracted into service functions, not written inline in components
•	DRY (Don't Repeat Yourself)
–	Shared UI primitives in src/shared/components
–	Common hooks (useAuth, usePagination, useDebounce) reused across features
–	Constants and config values kept in dedicated files, never hardcoded inline
•	Single Responsibility — each component and hook has one clear job
•	Prop types validation — PropTypes package used on every component

4. Application Screens
All screens share the same bottom navigation bar (Home, Favorites, Add, Categories, Profile) and follow the visual style defined in the design reference: white background, sage green accent (#7D9C3B), 16px card radius.

Screen	Content & Features
Registration / Login	Email + password sign-up, social login placeholders (Google/Apple UI only), form validation via Zod, JWT token stored in httpOnly cookie via backend, redirect to Home on success
Home	Greeting with user avatar, search bar with debounced input (300ms), 2-row category icon grid, horizontal trending recipes carousel with skeleton loading state
All Recipes	Filterable list by category pill tabs, infinite scroll pagination via TanStack Query, each row: thumbnail, name, time, star rating
Recipe Detail	Hero image, dish name, description, stats row (time / difficulty / servings), ingredient list with macronutrient tags (Protein / Fat / Carbs), Rate Recipe CTA button
User Profile	Avatar, name, bio, stats (added / saved / following), tab switcher: My Recipes / Saved / From Telegram, recipe grid with Telegram badge overlay on imported items, Edit Profile button
Telegram Import Modal	Bottom sheet on new bot import, Telegram icon, recipe preview card with shimmer skeleton, Add to my recipes / Discard actions

5. API Contracts
All endpoints are REST over HTTPS. Base URL: /api/v1. Protected routes require Authorization: Bearer <token> header. All responses follow the shape: { data, error, meta }.

5.1 Auth
•	POST /auth/register — { name, email, password } → { user, accessToken }
•	POST /auth/login — { email, password } → { user, accessToken }
•	POST /auth/refresh — { refreshToken } → { accessToken }
•	POST /auth/logout — invalidates refresh token

5.2 Recipes
•	GET /recipes?category=&page=&limit= — paginated recipe list
•	GET /recipes/:id — single recipe with full ingredient list
•	POST /recipes — create recipe (multipart/form-data: fields + image)
•	POST /recipes/:id/rate — { rating: 1–5 }
•	GET /recipes/trending — top 10 by combined rating + recency score

5.3 User
•	GET /users/me — current user profile
•	PATCH /users/me — update name, bio, avatar
•	GET /users/me/saved — saved recipes list
•	POST /users/me/saved/:recipeId — save recipe
•	DELETE /users/me/saved/:recipeId — unsave recipe

5.4 Telegram Integration
•	GET /telegram/recipes?status=pending — recipes queued from the bot
•	POST /telegram/recipes/:id/approve — move from queue to user recipes
•	DELETE /telegram/recipes/:id — discard queued recipe

6. Telegram Bot Flow
The Telegram bot acts as a data ingestion layer — a separate Node.js microservice running Telegraf.js.

6.1 User Flow
•	User links their Savorly account to the bot via /start (generates a one-time token)
•	User sends the bot a text message containing a recipe in any free-form format
•	Bot sends the raw text to an LLM API (e.g. OpenAI GPT-4o) with a structured extraction prompt
•	LLM returns JSON: { title, description, ingredients[], steps[], cookingTime, servings, difficulty }
•	User optionally sends a video — bot uploads it to Cloudinary and attaches the URL
•	Structured recipe is POSTed to /api/v1/telegram/ingest with the linked user ID
•	Recipe appears in the app under Profile → From Telegram tab with a pending badge
•	User reviews and approves or discards it via the Telegram Import Modal

6.2 Bot Commands
•	/start — account linking flow
•	/help — usage instructions
•	/cancel — abort current recipe submission

7. Code Quality Requirements
7.1 Tooling
•	ESLint with eslint-plugin-react and eslint-plugin-react-hooks
•	Prettier for consistent formatting (printWidth: 100, singleQuote: true)
•	jsconfig.json with checkJs: true — enables VS Code JS type checking without TypeScript compiler
•	Husky + lint-staged — runs ESLint and Prettier check on every commit

7.2 JavaScript Standards
•	ES2022+ syntax — optional chaining (?.), nullish coalescing (??), async/await throughout
•	No var — only const and let, preferring const
•	Destructuring for props and hook returns
•	JSDoc annotations required on all custom hooks, Zustand store actions, and API service functions
•	PropTypes validation on every React component that receives props

7.3 React Best Practices
•	Functional components only — no class components
•	Custom hooks for all side effects and stateful logic (useRecipes, useAuth, useDebounce)
•	Memoization only where profiled as needed (React.memo, useMemo, useCallback)
•	Avoid prop drilling — use Zustand for cross-tree state, composition for local state
•	Keys on all list items — never use array index as key for dynamic lists
•	Error boundaries at route level to gracefully handle runtime errors

7.4 Naming & Structure
•	PascalCase for components, camelCase for functions, variables, and hooks
•	Named exports for all components — no default exports except route entry files
•	One component per file — file name matches component name exactly
•	No business logic inside JSX — extract to handler functions and custom hooks

7.5 Security
•	No sensitive data in localStorage — httpOnly cookies handle auth tokens
•	All user-generated content escaped before render — never use dangerouslySetInnerHTML
•	Protected routes redirect unauthenticated users to /login
•	API errors handled globally via Axios response interceptor
•	All environment variables via .env files — never commit secrets to git

8. Design Requirements
8.1 Visual Style
•	Light theme only, white backgrounds (#FFFFFF), sage green primary (#7D9C3B)
•	Typography: Inter or system sans-serif, bold headings, regular body
•	Card radius: 16px. Input radius: 12px. Button radius: 12px
•	Bottom navigation bar fixed on mobile: Home / Favorites / Add / Categories / Profile

8.2 Responsive Design
•	Mobile-first — base styles target 375px viewport
•	Breakpoints via Tailwind: sm (640px), md (768px) for tablet adaptation
•	No horizontal scroll on any screen

8.3 Loading & Empty States
•	Skeleton screens (shimmer animation) for all async data — no raw spinners
•	Empty state with illustration and CTA for: no recipes, no saved, no Telegram imports
•	Error state with retry button for all failed API requests

8.4 Animations
•	Page transitions: fade + slight vertical slide via Framer Motion
•	Telegram Import Modal: slide-up bottom sheet with backdrop
•	Recipe cards: subtle scale on hover/tap (scale 1.02)
•	Skeleton shimmer: CSS keyframe animation, left-to-right gradient sweep

9. Infrastructure & Deployment
•	Docker Compose: frontend (Vite preview), backend (Express), PostgreSQL, Nginx
•	Nginx serves the built frontend static files and proxies /api/* → backend container
•	Environment separation: .env.development and .env.production
•	GitHub Actions CI: lint → build on every push to main branch
•	Frontend deployed to Vercel or Netlify (static build output from Vite)
•	Backend deployed to Railway or Render (Docker container support)

10. Deliverables
•	GitHub repository with clean commit history using conventional commits (feat:, fix:, chore:)
•	README.md: project overview, local setup guide, environment variables list, architecture notes
•	All 6 screens from Section 4 fully implemented and matching the design reference
•	Working Telegram bot connected to the backend
•	Live demo URL (Vercel/Netlify frontend + Railway/Render backend)
•	(Optional) Storybook for shared UI components to demonstrate component isolation

Savorly — Technical Specification  |  v1.0  |  2025
