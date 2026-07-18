import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <p className="section-kicker">404 · Signal lost</p>
      <h1>This page is outside the system.</h1>
      <p>The portfolio route you followed does not exist or is not public.</p>
      <Link className="button button--light" href="/">Return home <span aria-hidden="true">→</span></Link>
    </main>
  );
}
