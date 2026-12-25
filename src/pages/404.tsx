import * as React from "react";
import { Link, type HeadFC } from "gatsby";

const NotFoundPage = () => (
  <main className="mx-auto flex min-h-screen max-w-site flex-col items-start justify-center gap-6 px-6 py-16">
    <p className="text-xs font-bold uppercase tracking-widest text-mint">404</p>
    <h1 className="text-5xl tracking-tight">Page not found</h1>
    <p className="text-muted">The page you’re looking for couldn’t be found.</p>
    <Link className="mt-2 border border-line px-5 py-3 hover:text-mint" to="/">
      Back to home
    </Link>
  </main>
);

export default NotFoundPage;

export const Head: HeadFC = () => (
  <>
    <title>Page not found — William Lin</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  </>
);
