import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';
import { NOTES_PER_PAGE, fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';

// fetch fresh notes on every request instead of at build time
export const dynamic = 'force-dynamic';

export default async function Notes() {
  const queryClient = new QueryClient();

  // same key as the first client query: empty search, page 1
  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1],
    queryFn: () => fetchNotes({ page: 1, perPage: NOTES_PER_PAGE, search: '' }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
