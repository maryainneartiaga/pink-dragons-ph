import { useEffect, useState } from 'react'
import { incorporators, members } from '../data/members'
import type { Member } from '../data/members'
import { stories } from '../data/stories'
import type { Story } from '../data/stories'

const storiesById = Object.fromEntries(
  stories.map((story) => [story.id, story]),
) as Record<string, Story>

function MemberGrid({
  people,
  delayOffset = 0,
  onOpenStory,
}: {
  people: Member[]
  delayOffset?: number
  onOpenStory: (story: Story) => void
}) {
  return (
    <ul className="member-grid">
      {people.map((member, index) => {
        const story = storiesById[member.id]
        const photo = (
          <img
            className="member-card-image"
            src={member.image}
            alt=""
            loading="lazy"
          />
        )

        return (
          <li
            key={member.id}
            className="member-card"
            style={{ animationDelay: `${(delayOffset + index) * 40}ms` }}
          >
            {story ? (
              <button
                type="button"
                className="member-photo-wrap member-photo-button"
                onClick={() => onOpenStory(story)}
                aria-label={`View ${member.name}'s story`}
              >
                {photo}
              </button>
            ) : (
              <div className="member-photo-wrap">{photo}</div>
            )}
            <div className="member-card-meta">
              <h3>{member.name}</h3>
              {member.survivor ? (
                <p className="member-survivor">
                  <svg
                    className="member-survivor-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.2 3.2c1.1-1.1 2.5-.8 3.1.5l.2.5.2-.5c.6-1.3 2-1.6 3.1-.5 1.2 1.2 1.2 3.2.1 5.2L13.8 12l3.5 7.4-2.5 1.2-2.3-5-2.3 5-2.5-1.2 3.5-7.4-2.1-3.6c-1.1-2-1.1-4 .1-5.2Z"
                      fill="currentColor"
                    />
                  </svg>
                  Breast Cancer Survivor
                </p>
              ) : null}
              <p className="member-role">{member.role}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function Members() {
  const [openStory, setOpenStory] = useState<Story | null>(null)

  useEffect(() => {
    if (!openStory) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenStory(null)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openStory])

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
        <MemberGrid people={incorporators} onOpenStory={setOpenStory} />
      </section>

      <section className="member-section" aria-labelledby="members-heading">
        <div className="member-section-header">
          <p className="eyebrow">On the water</p>
          <h2 id="members-heading">
            Our Crew
            <span className="member-count">{members.length} members</span>
          </h2>
        </div>
        <MemberGrid
          people={members}
          delayOffset={incorporators.length}
          onOpenStory={setOpenStory}
        />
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

      {openStory ? (
        <div
          className="story-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${openStory.name} full screen story`}
          onClick={() => setOpenStory(null)}
        >
          <button
            className="story-lightbox-close"
            type="button"
            onClick={() => setOpenStory(null)}
            aria-label="Close full screen story"
          >
            ×
          </button>
          <img
            className="story-lightbox-image"
            src={openStory.image}
            alt={`${openStory.name} — story of strength`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  )
}
