import { Link } from 'react-router-dom'
import { StoryAchievements } from '../components/StoryAchievements'

const coreValues = [
  {
    title: 'Hope',
    description:
      'We inspire survivors to embrace life with optimism, courage, and renewed purpose.',
    color: '#f70058',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.7 6.7l1.6 1.6M15.7 15.7l1.6 1.6M17.3 6.7l-1.6 1.6M8.3 15.7l-1.6 1.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Resilience',
    description:
      'We face every challenge with determination, strength, and perseverance, proving that every obstacle can become an opportunity for growth.',
    color: '#e11d74',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4.5 18.5 7.2v5.1c0 4.2-2.8 7.4-6.5 8.7-3.7-1.3-6.5-4.5-6.5-8.7V7.2L12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 12.2 11.1 14l3.7-4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Teamwork',
    description:
      'We paddle as one, supporting, encouraging, and uplifting one another because together we are stronger than any challenge.',
    color: '#ff4d8d',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="15.5" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M4.8 17.5c1-2.2 2.7-3.3 4.8-3.3s3.8 1.1 4.8 3.3"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M13.2 17.5c.9-1.8 2.3-2.7 4.2-2.7 1.4 0 2.6.5 3.5 1.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Respect',
    description:
      "We honor every individual, every survivor's unique journey, and the diversity of our community with dignity, inclusivity, and understanding.",
    color: '#c2185b',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 14.5c-1.8-.4-3.2-1.8-3.2-3.7 0-2.1 1.7-3.8 3.8-3.8 1.4 0 2.6.7 3.3 1.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M15.5 14.5c1.8-.4 3.2-1.8 3.2-3.7 0-2.1-1.7-3.8-3.8-3.8-1.4 0-2.6.7-3.3 1.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M7.5 17.5c1.3-1.6 2.9-2.4 4.5-2.4s3.2.8 4.5 2.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Integrity',
    description:
      'We serve our members, partners, donors, and communities with honesty, transparency, accountability, and professionalism in everything we do.',
    color: '#ff7aaa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 8.5h10M7 12h10M7 15.5h6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M6.5 4.5h11A1.5 1.5 0 0 1 19 6v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18V6A1.5 1.5 0 0 1 6.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    title: 'Compassion',
    description:
      'We foster a culture of kindness, empathy, encouragement, and genuine care, ensuring that no survivor walks their journey alone.',
    color: '#d5004f',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20s-6.2-3.8-8.2-7.2C2.4 10.4 3.6 7.5 6.4 7c1.5-.3 2.9.4 3.8 1.5C11.1 7.4 12.5 6.7 14 7c2.8.5 4 3.4 2.6 5.8C14.6 16.2 12 20 12 20Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

const visionPoints = [
  {
    title:
      'Be the leading breast cancer survivor dragon boat organization in the Philippines.',
    color: '#f70058',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 18.5h11M8 18.5V10l4-3.5 4 3.5v8.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 13.5h4M12 10.5v6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Promote wellness, empowerment, and hope for breast cancer survivors.',
    color: '#e11d74',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20s-6.2-3.8-8.2-7.2C2.4 10.4 3.6 7.5 6.4 7c1.5-.3 2.9.4 3.8 1.5C11.1 7.4 12.5 6.7 14 7c2.8.5 4 3.4 2.6 5.8C14.6 16.2 12 20 12 20Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Help survivors become ambassadors of strength, resilience, and courage through dragon boat paddling.',
    color: '#ff4d8d',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4.5 14.2 9l4.8.7-3.5 3.4.8 4.9L12 15.6 7.7 18l.8-4.9L5 9.7 9.8 9 12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Empower communities to believe in the power of teamwork, compassion, and the human spirit.',
    color: '#c2185b',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="15.5" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M4.8 17.5c1-2.2 2.7-3.3 4.8-3.3s3.8 1.1 4.8 3.3"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M13.2 17.5c.9-1.8 2.3-2.7 4.2-2.7 1.4 0 2.6.5 3.5 1.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Inspire hope, improve lives, and represent the Philippines with excellence in local and international competitions.',
    color: '#ff7aaa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 14.5V5.8l9 2.2-9 2.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M8 18.5h8M8 14.5v4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Advance breast cancer awareness, early detection, survivorship, and advocacy for a healthier, more compassionate society.',
    color: '#d5004f',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21c0-3.2 2.4-5.2 4.4-7.1 1.6-1.5 2.6-2.8 2.6-4.6A4 4 0 0 0 12 6.2 4 4 0 0 0 5 9.3c0 1.8 1 3.1 2.6 4.6C9.6 15.8 12 17.8 12 21Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const

const missionPoints = [
  {
    title:
      'Empowering breast cancer survivors through dragon boat paddling and lifelong wellness.',
    color: '#f70058',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 16.5c3.2-1.2 6.2-4.4 8.5-8.8 1.1 2.4 2.8 4.4 5.2 5.7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M5.5 18.5h13"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="17.5" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    title:
      'Promoting physical, mental, and emotional health through sport and active living.',
    color: '#e11d74',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20s-6.2-3.8-8.2-7.2C2.4 10.4 3.6 7.5 6.4 7c1.5-.3 2.9.4 3.8 1.5C11.1 7.4 12.5 6.7 14 7c2.8.5 4 3.4 2.6 5.8C14.6 16.2 12 20 12 20Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Raising awareness about breast cancer, emphasizing early detection, education, prevention, and survivorship.',
    color: '#ff4d8d',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21c0-3.2 2.4-5.2 4.4-7.1 1.6-1.5 2.6-2.8 2.6-4.6A4 4 0 0 0 12 6.2 4 4 0 0 0 5 9.3c0 1.8 1 3.1 2.6 4.6C9.6 15.8 12 17.8 12 21Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Building a compassionate and inclusive community for survivors, their families, supporters, volunteers, healthcare professionals, and partners.',
    color: '#c2185b',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="15.5" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M4.8 17.5c1-2.2 2.7-3.3 4.8-3.3s3.8 1.1 4.8 3.3"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M13.2 17.5c.9-1.8 2.3-2.7 4.2-2.7 1.4 0 2.6.5 3.5 1.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Inspiring hope through outreach, education, volunteerism, advocacy, and community engagement.',
    color: '#ff7aaa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.7 6.7l1.6 1.6M15.7 15.7l1.6 1.6M17.3 6.7l-1.6 1.6M8.3 15.7l-1.6 1.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title:
      'Representing the Philippines with excellence, sportsmanship, and pride in local and international dragon boat competitions.',
    color: '#d5004f',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 14.5V5.8l9 2.2-9 2.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M8 18.5h8M8 14.5v4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const

export function About() {
  return (
    <div className="page about-page">
      <header className="page-header">
        <p className="eyebrow">About us</p>
        <h1>About Pink Dragons</h1>
        <p className="page-lede">
          The story, purpose, and guiding values of Pink Dragons Philippines
          Dragon Boat Team, Inc.
        </p>
      </header>

      <section className="about-motto">
        <p className="eyebrow">Our motto</p>
        <p className="about-motto-text">
          Together, We Rise. We Paddle. We Win.
        </p>
      </section>

      <section className="about-section about-story-section">
        <div className="about-story">

          <StoryAchievements />

          <div className="about-story-intro">
            <p className="eyebrow">Our story</p>
            {/* <h2>Born from survivorship, strengthened by the water.</h2> */}
          </div>

          <div className="about-story-flow">
            <div className="about-copy">
              <p>
                Pink Dragons Philippines Dragon Boat Team Inc. is an
                SEC-registered breast cancer survivor dragon boat organization
                based in Cebu, Philippines. Officially incorporated on April 22,
                2025, as a non-stock, non-profit corporation, our organization
                was founded with a clear purpose: to empower breast cancer
                survivors through dragon boat paddling while promoting hope,
                healing, wellness, and breast cancer awareness.
              </p>
            </div>

            <div className="about-copy">
              <p>
                Inspired by the global Pink Dragon movement, our founders
                envisioned more than just a sports team. They created a
                community where survivors can regain their physical strength,
                rebuild their confidence, and form lifelong friendships with
                people who truly understand their journey.
              </p>
              <p>
                Dragon boat paddling has become a powerful symbol of resilience.
                Every stroke represents courage over fear, hope over adversity,
                and the unwavering determination to move forward together.
              </p>
            </div>

            <div className="about-copy">
              <p>
                Today, Pink Dragons Philippines welcomes breast cancer
                survivors, supporters, coaches, volunteers, healthcare
                professionals, and community partners who share our commitment
                to improving lives through sport, wellness, and advocacy.
              </p>
              <p>
                As an officially incorporated organization, we continue to
                expand our programs, participate in local and international
                dragon boat competitions, promote healthy and active lifestyles,
                and advocate for breast cancer awareness, early detection,
                survivorship, and community education throughout the
                Philippines.
              </p>
            </div>

            <div className="about-copy about-copy-closing">
              <p>
                We believe that every survivor has a story worth celebrating and
                that no one should face their journey alone. Through every
                paddle stroke, we honor the courage of survivors, strengthen our
                community, and inspire hope for future generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-grid">
          <article className="about-card">
            <p className="eyebrow">Vision</p>
            <h2>Leading with wellness, empowerment, and hope.</h2>
            <ul className="about-point-list">
              {visionPoints.map((point) => (
                <li key={point.title} className="about-point-item">
                  <span
                    className="about-point-icon"
                    style={{ color: point.color, background: `${point.color}18` }}
                  >
                    {point.icon}
                  </span>
                  <span>{point.title}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="about-card">
            <p className="eyebrow">Mission</p>
            <h2>Empowered by the water.</h2>
            <p>
              Pink Dragons Philippines Dragon Boat Team Inc. is committed to
              empowering and inspiring breast cancer survivors through the
              strength, discipline, and unity of dragon boat paddling. We
              provide a safe, supportive, and inclusive community where
              survivors can rebuild their physical, mental, and emotional
              well-being, regain confidence, foster lifelong friendships, and
              discover renewed purpose through sport.
            </p>
            <ul className="about-point-list">
              {missionPoints.map((point) => (
                <li key={point.title} className="about-point-item">
                  <span
                    className="about-point-icon"
                    style={{ color: point.color, background: `${point.color}18` }}
                  >
                    {point.icon}
                  </span>
                  <span>{point.title}</span>
                </li>
              ))}
            </ul>
            <p>
              Together, we paddle with determination, resilience, and
              hope—creating a community of warriors who inspire others to
              overcome life&apos;s challenges, celebrate every victory, and live
              life to the fullest.
            </p>
          </article>
        </div>
      </section>

      <section className="about-section">
        <p className="eyebrow">Core values</p>
        <h2 className="about-values-title">What guides our crew</h2>
        <div className="about-values">
          {coreValues.map((value) => (
            <article key={value.title} className="about-value">
              <div className="about-value-heading">
                <span
                  className="about-value-icon"
                  style={{ color: value.color, background: `${value.color}18` }}
                >
                  {value.icon}
                </span>
                <h3>{value.title}</h3>
              </div>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section about-cta">
        <h2>See the people behind the story.</h2>
        <p>
          Meet the incorporators, members, and supporters who continue to shape
          the team.
        </p>
        <Link className="btn btn-primary" to="/members">
          Meet the team
        </Link>
      </section>
    </div>
  )
}
