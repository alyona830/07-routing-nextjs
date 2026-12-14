"use client";

import css from "./NoteDetails.module.css";

interface NoteDetailsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function NoteDetailsError({
  error,
  reset,
}: NoteDetailsErrorProps) {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <p>Could not fetch the note. {error.message}</p>
        <button type="button" className={css.button} onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
