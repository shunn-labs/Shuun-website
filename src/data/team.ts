export interface TeamMember {
  name: string
  /** Shown under the name: the member's role or expertise. */
  label: string
  /** Optional one-line background, shown under the label. */
  background?: string
  /** Full LinkedIn profile URL; the whole card links to it when set. */
  linkedin?: string
  /** Omitted where we have no photo — the card falls back to an initial. */
  photo?: string
  /**
   * The square of the photo to show, in the photo's own pixels. Framed to
   * match Somnath's: eyes about 34% of the way down, chin about 62%. Manish's
   * photo is too tight for that, so it is shown as wide as it goes.
   */
  crop?: { left: number; top: number; size: number; photoWidth: number }
}

export const team: TeamMember[] = [
  { name: 'Somnath Halder', label: 'CEO', background: 'Electronics, Robotics & AI', linkedin: 'https://www.linkedin.com/in/somnath194/', photo: '/team/somnath.jpg', crop: { left: 9, top: 9, size: 621, photoWidth: 640 } },
  { name: 'Manish Kumar', label: 'Business Management', background:"", linkedin: 'https://www.linkedin.com/in/manishrajbhagat/', photo: '/team/manish.jpg', crop: { left: 0, top: 0, size: 622, photoWidth: 640 } },
  // Hidden from the site for now.
  // { name: 'Aryan', label: 'AI & Software', background:"", photo: '/team/aryan.jpeg', crop: { left: 4, top: 192, size: 1102, photoWidth: 1242 } },
  { name: 'Kaushik Reddy Beenupati', label: 'Marketing', background:"", linkedin: 'https://www.linkedin.com/in/kaushik-reddy-b-500166a9/', photo: '/team/kaushik.jpg', crop: { left: 25, top: 41, size: 585, photoWidth: 640 } },
  {
    name: 'Santos Kumar Das',
    label: 'Advisor',
    // background: 'Professor, Electronics & Communication, NIT Rourkela',
    linkedin: 'https://www.linkedin.com/in/santos-kumar-das-01a6a1b/',
    photo: '/team/santos.jpg', crop: { left: 10, top: 11, size: 411, photoWidth: 423 },
  },
]
