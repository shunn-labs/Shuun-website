import { team, type TeamMember } from '../data/team'

const frame = 'relative block aspect-square w-full overflow-hidden rounded-xl bg-line'

function Portrait({ member }: { member: TeamMember }) {
  const { crop } = member
  const picture = member.photo ? (
    <img
      src={member.photo}
      alt={member.name}
      loading="lazy"
      className={crop ? 'absolute h-auto max-w-none' : 'h-full w-full object-cover'}
      style={
        crop && {
          width: `${(crop.photoWidth / crop.size) * 100}%`,
          left: `${(-crop.left / crop.size) * 100}%`,
          top: `${(-crop.top / crop.size) * 100}%`,
        }
      }
    />
  ) : (
    <span
      aria-hidden="true"
      className="title-1 grid h-full w-full place-items-center bg-forest text-white"
    >
      {member.name.charAt(0)}
    </span>
  )

  if (!member.linkedin) return <div className={frame}>{picture}</div>
  // Deliberately no visual hint that the photo is a link, not even the cursor.
  return (
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
      className={`cursor-default ${frame}`}
    >
      {picture}
    </a>
  )
}

export function TeamSection() {
  return (
    <section id="team">
      <div className="wrap band">
        <h2 className="title-2 rise">The people building it.</h2>
        <ul className="people mt-12 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {team.map((member) => (
            <li key={member.name}>
              <Portrait member={member} />
              <p className="mt-4 text-xl leading-tight font-medium">{member.name}</p>
              <p className="mt-1 text-muted">{member.label}</p>
              {member.background && <p className="text-muted">{member.background}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
