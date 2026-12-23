import { useEffect, useState } from "react";
import { ArrowRightIcon } from "../components/icons/Icons";
import {
  USERINFO_URL,
  internalApps,
  signInUrl,
  signOutUrl,
} from "../data/apps";
import { Photo } from "../components/Photo";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

type Session =
  | { state: "loading" }
  | { state: "signed-out" }
  | { state: "signed-in"; email: string };

/**
 * Front door to the internal apps. The page itself is public; the apps are
 * gated by the shared Google sign-in at auth.shunnlabs.in, which this page
 * asks (with the session cookie) who is signed in.
 */
export function AppsPage() {
  useDocumentTitle("Apps — Shunn Labs");
  const [session, setSession] = useState<Session>({ state: "loading" });
  const here = window.location.href;

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(USERINFO_URL, { credentials: "include", signal: ctrl.signal })
      .then(async (res) => {
        if (!res.ok) return setSession({ state: "signed-out" });
        const body = (await res.json()) as { email?: string; user?: string };
        setSession({
          state: "signed-in",
          email: body.email ?? body.user ?? "signed in",
        });
      })
      .catch((err: unknown) => {
        if ((err as Error).name !== "AbortError")
          setSession({ state: "signed-out" });
      });
    return () => ctrl.abort();
  }, []);

  return (
    <main>
      <section className="bleed panel relative bg-forest text-white">
        <Photo
          name="canopy"
          eager
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-forest/95 via-forest/65 to-forest/20"
        />
        <div className="wrap relative pt-28 pb-20">
          <h1 className="title-1">Shunn Labs apps</h1>
          <p className="mt-5 max-w-xl text-lg leading-normal">
            One Google sign-in opens every internal tool. Access is limited to
            approved accounts.
          </p>
          <div
            className="mt-8 flex min-h-12 flex-wrap items-center gap-4"
            aria-live="polite"
          >
            {session.state === "loading" && <p>Checking sign-in…</p>}
            {session.state === "signed-out" && (
              <a href={signInUrl(here)} className="btn btn-marigold">
                Sign in with Google
                <ArrowRightIcon className="h-5 w-5" />
              </a>
            )}
            {session.state === "signed-in" && (
              <>
                <p>
                  Signed in as{" "}
                  <span className="font-semibold">{session.email}</span>
                </p>
                <a href={signOutUrl(here)} className="btn btn-line">
                  Sign out
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      <ul className="wrap grid py-14 lg:py-20 gap-4 lg:gap-6 md:grid-cols-2">
        {internalApps.map((app) => (
          <li key={app.url}>
            <a
              href={session.state === "signed-in" ? app.url : signInUrl(app.url)}
              className="group panel block h-full bg-card p-7 sm:p-10"
            >
              <h2 className="title-3 flex items-center justify-between gap-4 group-hover:text-moss">
                {app.name}
                <ArrowRightIcon className="h-6 w-6 shrink-0 text-moss" />
              </h2>
              <p className="mt-3 text-muted">{app.description}</p>
              <p className="mt-3 text-moss underline-offset-4 group-hover:underline">
                {new URL(app.url).host}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
