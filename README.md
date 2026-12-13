# 06-notehub-nextjs

Advanced Front-End Engineering with React, module 5: NoteHub on Next.js App
Router.

- `app/page.tsx`: home page
- `app/notes/page.tsx`: SSR prefetch of the notes list, `Notes.client.tsx` keeps
  search, pagination and the create modal
- `app/notes/[id]/page.tsx`: SSR prefetch of one note, `NoteDetails.client.tsx`
  reads the id with `useParams()`
- `app/loading.tsx`, `app/notes/error.tsx`, `app/notes/[id]/error.tsx`: request
  states
- `components/`: `Header`, `Footer`, `TanStackProvider`, `NoteList`, `NoteForm`,
  `Modal`, `Pagination`, `SearchBox`, `EmptyMessage`
- `lib/api.ts`: `fetchNotes`, `fetchNoteById`, `createNote`, `deleteNote`
- `types/note.ts`: `Note`, `NoteTag`, `NewNote`

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_NOTEHUB_TOKEN` to your
NoteHub token (get it in https://notehub-public.goit.study/api/docs), then run
`npm install` and `npm run dev`.
