# Interview Vault - Project Workflow

## Step 1: Application Entry Point
**File:** `src/app/layout.tsx:61-112`

RootLayout wraps entire app with providers in order:
1. **ReduxProvider** - State management, persists language preference
2. **AuthProvider** - Google OAuth via NextAuth
3. **AppThemeProvider** - Dark/light theme with `next-themes`
4. **Navbar** - Top navigation with auth buttons and toggles

## Step 2: Page Routing (App Router)
Pages use file-based routing under `src/app/`:
- `/page.tsx` (Home) → AppLayout → Hero + Features
- `/add/page.tsx` → AppLayout → QuestionForm (create mode)
- `/questions/page.tsx` → AppLayout → Question list
- `/questions/[id]/page.tsx` → AppLayout → Single question view
- `/questions/[id]/edit/page.tsx` → AppLayout → QuestionForm (edit mode)
- `/favorites/page.tsx` → AppLayout → Favorite questions

## Step 3: Create Question Flow
1. **QuestionForm** (`src/components/forms/QuestionForm.tsx:36`) - User fills form
2. **questionService.create()** (`src/services/question.service.ts:29-45`) - Calls API
3. **POST /api/questions** (`src/app/api/questions/route.ts:58-116`) - Validates auth
4. **getAuthUserEmail()** (`src/lib/auth-user.ts:4`) - Extracts user email
5. **/api/translate** (`src/app/api/translate/route.ts`) - Gemini AI translation
6. **Question.create()** (`src/models/Question.ts:90-98`) - Saves to MongoDB

## Step 4: Read Questions Flow
1. Questions page fetches via **questionService.getAll()**
2. API route **GET /api/questions** validates user
3. MongoDB query filters by `userEmail`
4. Returns questions sorted by `createdAt: -1`

## Step 5: Authentication Flow
1. Navbar shows "Google Login" button
2. `signIn("google")` triggers OAuth popup
3. **NextAuth** (`src/auth.ts`) handles Google provider
4. Session stored in secure cookies
5. `getAuthUserEmail()` reads session in API routes

## Step 6: Translation Flow
1. QuestionForm calls **questionService.translate()**
2. POST `/api/translate` sends to **Gemini 2.5 Flash**
3. Prompt: English question/answer → Bengali translation
4. Returns `{ questionBn, answerBn }` JSON
5. Saved alongside original question

## Step 7: State Management
**Redux Store** (`src/redux/store.ts`):
- Single slice: `language` (manages en/bn toggle)
- Uses `redux-persist` for localStorage persistence

**LanguageSlice** (`src/redux/features/languageSlice.ts`):
- `LanguageToggle` component in Navbar
- Switches UI language instantly

## Step 8: Database Connection
**MongoDB** (`src/lib/mongodb.ts:32-46`):
- Singleton pattern prevents connection re-creation
- Cached in `global.mongoose`
- All API routes import `connectDB()` before queries