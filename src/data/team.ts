export interface TeamMember {
  name: string
  /** Shown under the name: the member's expertise, or "Advisor". No job titles yet. */
  label: string
  /** Optional one-line background, shown under the label. */
  background?: string
  /** Full LinkedIn profile URL; the whole card links to it when set. */
  linkedin?: string
  /** Omitted where we have no photo — the card falls back to an initial. */
  photo?: string
}

export const team: TeamMember[] = [
  { name: 'Somnath Halder', label: 'Electronics & Robotics', background:"CEO", linkedin: 'https://www.linkedin.com/in/somnath194/', photo: '/team/somnath.jpg' },
  { name: 'Manish Kumar', label: 'Business Management', background:"", linkedin: 'https://www.linkedin.com/in/manishrajbhagat/', photo: '/team/manish.jpg' },
  { name: 'Aryan', label: 'AI & Software', background:"", photo: '/team/aryan.jpeg' },
  { name: 'Kaushik Reddy Beenupati', label: 'Marketing', background:"", linkedin: 'https://www.linkedin.com/in/kaushik-reddy-b-500166a9/', photo: '/team/kaushik.jpg' },
  {
    name: 'Santos Kumar Das',
    label: 'Advisor',
    // background: 'Professor, Electronics & Communication, NIT Rourkela',
    linkedin: 'https://www.linkedin.com/in/santos-kumar-das-01a6a1b/',
    photo: '/team/santos.jpg',
  },
]
