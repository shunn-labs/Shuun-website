import { useEffect, useState } from "react";
import { Reveal } from "../components/Reveal";
import { ArrowRightIcon } from "../components/icons/Icons";
import {
  USERINFO_URL,
  internalApps,
  signInUrl,
  signOutUrl,
} from "../data/apps";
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
    <main className="min-h-svh bg-paper pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
            Team access
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] font-semibold text-fg-on-paper">
            Shunn Labs apps
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-on-paper-muted">
            One Google sign-in opens every internal tool. Access is limited to
            approved accounts.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {session.state === "loading" && (
              <p className="text-sm text-fg-on-paper-muted">
                Checking sign-in…
              </p>
            )}
            {session.state === "signed-out" && (
              <a
                href={signInUrl(here)}
                className="group inline-flex items-center gap-2 rounded-full bg-leaf px-7 py-3.5 text-sm font-semibold text-leaf-ink transition-colors hover:bg-leaf-strong"
              >
                Sign in with Google
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            )}
            {session.state === "signed-in" && (
              <>
                <p className="text-sm text-fg-on-paper">
                  Signed in as{" "}
                  <span className="font-semibold">{session.email}</span>
                </p>
                <a
                  href={signOutUrl(here)}
                  className="rounded-full border border-fg-on-paper/15 px-4 py-2 text-sm font-medium text-fg-on-paper-muted transition-colors hover:text-fg-on-paper"
                >
                  Sign out
                </a>
              </>
            )}
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {internalApps.map((app) => (
            <li key={app.url}>
              <Reveal>
                <a
                  href={
                    session.state === "signed-in" ? app.url : signInUrl(app.url)
                  }
                  className="group block h-full rounded-3xl border border-fg-on-paper/10 bg-paper p-7 transition-colors hover:border-leaf"
                >
                  <h2 className="flex items-center justify-between text-xl font-semibold text-fg-on-paper">
                    {app.name}
                    <ArrowRightIcon className="h-5 w-5 text-leaf transition-transform group-hover:translate-x-0.5" />
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-fg-on-paper-muted">
                    {app.description}
                  </p>
                  <p className="mt-5 font-mono text-[11px] tracking-wide text-leaf">
                    {new URL(app.url).host}
                  </p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
