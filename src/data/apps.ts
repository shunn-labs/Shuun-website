/**
 * Where the shared Google sign-in lives and which internal apps it unlocks.
 * Everything sits under .shunnlabs.in so one session cookie covers it all;
 * see deploy/auth/README.md.
 */
export const AUTH_ORIGIN = 'https://auth.shunnlabs.in'

export interface InternalApp {
  name: string
  url: string
  description: string
}

export const internalApps: InternalApp[] = [
  {
    name: 'Satellite analytics',
    url: 'https://satellite.shunnlabs.in',
    description:
      'Field reports, multi-standard land eligibility checks and coordinate search from satellite imagery.',
  },
  {
    name: 'Canopy survey',
    url: 'https://canopy.shunnlabs.in',
    description:
      'Photogrammetry pipeline: upload drone images, build orthomosaics and run tree census jobs.',
  },
]

/** Sign in with Google, then come back to `returnTo`. */
export const signInUrl = (returnTo: string) =>
  `${AUTH_ORIGIN}/oauth2/start?rd=${encodeURIComponent(returnTo)}`

/** Clear the shared session, then come back to `returnTo`. */
export const signOutUrl = (returnTo: string) =>
  `${AUTH_ORIGIN}/oauth2/sign_out?rd=${encodeURIComponent(returnTo)}`

export const USERINFO_URL = `${AUTH_ORIGIN}/oauth2/userinfo`
