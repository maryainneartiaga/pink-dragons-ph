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
            {member.survivor ? (
              <p className="member-survivor">
                <span aria-hidden="true">♥</span> BCS Survivor{' '}
                <span aria-hidden="true">♥</span>
              </p>
            ) : null}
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
        <h1>Meet the Pink Dragons</h1>
        <p className="page-lede">
          Every member of Pink Dragons Philippines has a unique story. Some are
          breast cancer survivors reclaiming their strength. Others are
          supporters, volunteers, and paddlers who stand beside them. Together,
          we are more than a team. We are a family united by hope, courage, and
          community.
        </p>
      </header>

      <section className="member-section" aria-labelledby="incorporators-heading">
        <div className="member-section-header">
          <p className="eyebrow">Founding crew</p>
          <h2 id="incorporators-heading">
            Incorporators
            <span className="member-count">{incorporators.length} members</span>
          </h2>
        </div>
        <MemberGrid people={incorporators} />
      </section>

      <section className="member-section" aria-labelledby="members-heading">
        <div className="member-section-header">
          <p className="eyebrow">On the water</p>
          <h2 id="members-heading">
            Our Crew
            <span className="member-count">{members.length} members</span>
          </h2>
        </div>
        <MemberGrid people={members} delayOffset={incorporators.length} />
      </section>

      <section className="member-section members-join" aria-labelledby="join-heading">
        <div className="members-join-copy">
          <p className="eyebrow">Join us</p>
          <h2 id="join-heading">Join Our Journey</h2>
          <p>
            Whether you are a breast cancer survivor seeking a supportive
            community, a supporter wanting to make a difference, a volunteer, a
            healthcare professional advocating for wellness, or an organization
            looking to partner with a meaningful cause, Pink Dragons Philippines
            Dragon Boat Team Inc. welcomes you.
          </p>
          <p>
            Together, we celebrate life, strengthen one another, and paddle
            toward a future filled with hope, healing, and resilience.
          </p>
        </div>
        <div className="members-join-aside">
          <p className="members-join-motto">
            Every stroke tells a story. Every survivor inspires a community.
            Together, We Rise. We Paddle. We Win.
          </p>
          <a
            className="btn btn-primary"
            href="https://www.facebook.com/profile.php?id=61575777634750"
            target="_blank"
            rel="noreferrer"
          >
            Reach us on Facebook
          </a>
        </div>
      </section>
    </div>
  )
}
