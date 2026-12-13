import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/notes";
import NoteDetails from "@/components/NoteDetails/NoteDetails";
import css from "@/components/NoteDetails/NoteDetails.module.css";

interface NoteDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function NoteDetailsPage({
  params,
}: NoteDetailsPageProps) {
  const { id } = await params;

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <main className={css.main}>
      <div className={css.container}>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <NoteDetails id={id} />
        </HydrationBoundary>
      </div>
    </main>
  );
}
