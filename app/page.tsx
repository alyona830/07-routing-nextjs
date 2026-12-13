import css from "./Home.module.css";

export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Welcome to NoteHub</h1>
        <p className={css.description}>
          NoteHub is a simple and convenient app for creating and managing
          personal notes.
        </p>
        <p className={css.description}>
          Create notes, add a tag and a short description, and quickly find the
          right note with search and tag filters. Open the Notes page to start
          organizing your thoughts by topic: Todo, Work, Personal, Meeting or
          Shopping.
        </p>
      </div>
    </main>
  );
}
