# DigitalClass

A classroom and college management platform for students, teachers, heads of department, parents and administrators.

```text
digitalClass/
├── frontend/   React, TypeScript, Vite, Tailwind
├── backend/    Django and Django REST Framework (backend team)
└── docs/
    ├── api-contract.md   what the frontend calls and what it expects back
    └── design/           reference mockups and original artwork
```

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173, choose **Sign in**, and pick a sample account. No backend is needed: by default the app answers its own requests with demo data kept in your browser.

## Connect the backend

1. Run Django on port 8000 with its API under `/api/v1/`.
2. In `frontend/`, create `.env.local` containing `VITE_USE_MOCKS=false`.
3. Restart `npm run dev`. Vite forwards `/api` and `/media` to Django.

Production builds (`npm run build`) use the real API unless `VITE_USE_MOCKS=true` is set.
