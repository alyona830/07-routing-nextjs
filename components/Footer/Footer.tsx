import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.wrap}>
        <p>Developed by</p>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">
          NoteHub Team
        </a>
        <p>{new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
