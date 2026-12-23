import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

/** Catch-all for unknown paths. */
export function NotFoundPage() {
  useDocumentTitle("Page not found — Shunn Labs");

  return (
    <main className="relative grid min-h-svh place-items-center bg-forest px-5 text-white">
      <Photo
          name="eroded-soil"
          eager
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
      <div className="relative max-w-lg text-center">
        <p className="figure">404</p>
        <h1 className="title-2 mt-8">Page not found</h1>
        <p className="mt-3 text-lg">
          That URL doesn't exist. It may have moved, or the link may be out of
          date.
        </p>
        <Link to="/" className="btn btn-marigold mt-7">
          Back to home
        </Link>
      </div>
    </main>
  );
}
