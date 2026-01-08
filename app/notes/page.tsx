
import { QueryClient, HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";

import NotesPageClient from "./Notes.client";



export default async function NotesPage() {
  const page = 1;
  const query = '';

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['notes', query, page],
    queryFn: () => fetchNotes(query, page),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesPageClient initialPage={page} initialQuery={query}/>
      
    </HydrationBoundary>
  );
}
