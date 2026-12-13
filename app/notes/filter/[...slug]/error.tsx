"use client";

import css from "./NotesPage.module.css";

interface NotesErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function NotesError({ error, reset }: NotesErrorProps) {
  return (
    <main className={css.app}>
      <p>Could not fetch the list of notes. {error.message}</p>
      <button type="button" className={css.button} onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
