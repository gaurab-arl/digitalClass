# DigitalClass frontend

```text
src/
├── app/          App.tsx (providers, sign-in guard) and pages.ts (every route and menu entry)
├── components/
│   ├── ui/       Buttons, fields, tables, dialogs, tabs. No business logic.
│   ├── layout/   Sidebar, top bar, search
│   ├── ResourcePage.tsx   List, search, filter, add, edit, delete and export for any collection
│   └── charts/            Scatter, bars and the attendance map
├── features/     One folder per area of the product: classroom, attendance, fees, ...
│   ├── home/     One home page per role, built from small panels
│   ├── auth/     Sign in (/login), sign up (/signup), reset (/forgot-password)
│   ├── landing/  The public page
│   ├── notes/    Notes with chat, quiz, cards and summary. engine.ts runs them in demo mode
│   ├── path/     The learning path
│   ├── insights/ Students at risk and hard topics, for staff
│   └── assistant/ Quiz and lesson drafting for teachers
├── lib/          api.ts (requests), query.ts (loading and saving data), format.ts (dates, money)
├── mocks/        Demo data and a stand-in for the Django API
├── styles/       Colour tokens for light and dark
└── types/        The shape of everything the API returns
```

## How a page gets its data

```tsx
const { items } = useAll<Notice>('/notices/')                    // a short list
const query = usePage<Student>('/students/', { page, search })   // one page of a long list
const { send, pending, error } = useSend()                       // any change
await send('POST', '/notices/', values, 'Notice published')
```

After a change, everything on screen refreshes. Field errors from Django arrive in `error.fields`.

## Design rules

- Greys carry the layout. Blue means you can act on it. Green, amber and red only report a status.
- No pictures or gradients inside the workspace. The hero art stays on the landing and sign-in pages.
- Put the action in the row it affects. Send people to another page only when the job needs more room.

## Common tasks

| To | Do this |
| --- | --- |
| Add a page | Create it in `features/`, then add one line to `app/pages.ts` with the roles that can open it |
| Add a management table | Use `ResourcePage`. `features/academics/TermsPage.tsx` is the shortest example |
| Change a colour | Edit the tokens at the top of `styles/index.css` |
| Add an endpoint before Django has it | Add a `route(...)` in `mocks/server.ts` and a row in `docs/api-contract.md` |

Hiding a button by role is only a convenience. Django must check permissions on every request.

## Commands

`npm run dev`, `npm run typecheck`, `npm run build`, `npm run preview`
