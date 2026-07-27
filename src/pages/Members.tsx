import { incorporators, members } from '../data/members'
import type { Member } from '../data/members'

function MemberGrid({
  people,
  delayOffset = 0,
}: {
  people: Member[]
  delayOffset?: number
}) {
  return (
    <ul className="member-grid">
      {people.map((member, index) => (
        <li
          key={member.id}
          className="member-card"
          style={{ animationDelay: `${(delayOffset + index) * 40}ms` }}
        >
          <div className="member-photo-wrap">
            <img
              className="member-card-image"
              src={member.image}
              alt=""
              loading="lazy"
            />
          </div>
          <div className="member-card-meta">
            <h3>{member.name}</h3>
            <p className="member-role">{member.role}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Members() {
  return (
    <div className="page members-page">
      <header className="page-header">
        <p className="eyebrow">Our team</p>
        <h1>Members</h1>
        <p className="page-lede">
          The paddlers and coaches of Pink Dragons Philippines — survivors and
          allies paddling stronger together in Cebu City.
        </p>
      </header>

      <section className="member-section" aria-labelledby="incorporators-heading">
        <div className="member-section-header">
          <p className="eyebrow">Founding crew</p>
          <h2 id="incorporators-heading">Incorporators</h2>
        </div>
        <MemberGrid people={incorporators} />
      </section>

      <section className="member-section" aria-labelledby="members-heading">
        <div className="member-section-header">
          <p className="eyebrow">On the water</p>
          <h2 id="members-heading">Members</h2>
        </div>
        <MemberGrid people={members} delayOffset={incorporators.length} />
      </section>
    </div>
  )
}
