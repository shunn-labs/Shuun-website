export interface NavItem {
  label: string
  to: string
}

export const navItems: NavItem[] = [
  { label: 'Problem', to: '/#problem' },
  { label: 'Solution', to: '/#solution' },
  { label: 'Offerings', to: '/#offerings' },
  { label: 'Our team', to: '/#team' },
  { label: 'Contact us', to: '/#contact' },
]
