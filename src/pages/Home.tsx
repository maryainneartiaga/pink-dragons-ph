import { Link } from 'react-router-dom'
import { StoryAchievements } from '../components/StoryAchievements'
import { merchItems } from '../data/merch'
import { newsArticles } from '../data/news'
import { donorSponsors, partnerSponsors } from '../data/sponsors'

const latestNews = [...newsArticles]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 3)

const merchTeasers = merchItems.slice(0, 3)

export function Home() {
  return (
    <>
      <section className="hero" aria-label="Pink Dragons Philippines introduction">
        <div className="hero-media" aria-hidden="true">
          <img
            className="hero-image"
            src="/images/hero/main-photo.jpg"
            alt=""
          />
          <div className="hero-wash" />
        </div>

        <div className="hero-content">
          <img
            className="hero-logo animate-rise"
            src="/images/logo.png"
            alt="Pink Dragons Philippines Est. 2025"
          />
          <p className="hero-org animate-rise delay-1">
            Pink Dragons Philippines Dragon Boat Team, Inc.
          </p>
          <h1 className="hero-headline animate-rise delay-2">
            Empowering Breast Cancer Survivors Through Dragon Boat
          </h1>
          <p className="hero-lede animate-rise delay-3">
            An amateur dragon boat team of breast cancer survivors and supporters in Cebu Philippines,
            paddling together since 2025.
          </p>
          <div className="hero-actions animate-rise delay-4">
            <Link className="btn btn-primary" to="/members">
              Meet the team
            </Link>
            <Link className="btn btn-ghost" to="/merch">
              Shop merch
            </Link>
          </div>
        </div>
      </section>

      <section className="section story">
        <div className="section-inner story-grid">
          <div className="story-copy">
            <p className="eyebrow">Our story</p>
            <h2>The story behind the team.</h2>
            <p>
              Pink Dragons Philippines Dragon Boat Team, Inc. was created in
              Cebu Philippines as a space where breast cancer survivors could rebuild
              strength, confidence, and community through dragon boat racing.
            </p>
            <p>
              What began as shared healing became one crew moving in rhythm. Our
              full story, vision, mission, and values now live on a dedicated
              page.
            </p>
            <Link className="text-link" to="/about">
              Read our story →
            </Link>
          </div>
          <aside className="story-aside" aria-label="Team facts">
            <StoryAchievements vertical />
          </aside>
        </div>
      </section>

      <section className="section chant" aria-label="Team chant">
        <div className="section-inner chant-inner">
          <p className="eyebrow">Our chant</p>
          <h2>Say it with us.</h2>
          <ol className="chant-lines">
            <li className="chant-pair">
              <p className="chant-leader">
                <span className="chant-who">Leader:</span>
                Pink Dragons!
              </p>
              <p className="chant-all">
                <span className="chant-who">All:</span>
                Stronger Together!
              </p>
            </li>
            <li className="chant-pair">
              <p className="chant-leader">
                <span className="chant-who">Leader:</span>
                Survivors!
              </p>
              <p className="chant-all">
                <span className="chant-who">All:</span>
                Fearless Forever!
              </p>
            </li>
            <li className="chant-pair chant-pair-finale">
              <p className="chant-leader">
                <span className="chant-who">Leader:</span>
                Pink Dragons! <em>Together</em>
              </p>
              <p className="chant-all chant-finale">
                <span className="chant-who">All:</span>
                We Rise! We Paddle! We Win! 🩷🐉
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section sponsors" aria-label="Boat sponsors">
        <div className="section-inner sponsors-inner">
          <p className="eyebrow">With gratitude</p>
          <h2>Thanks to our boat sponsors</h2>
          <p className="sponsors-lede">
            Boat donors, sponsors, and partners who help keep Pink Dragons on
            the water.
          </p>

          <div className="sponsors-groups">
            <div className="sponsors-group">
              <h3>Partners</h3>
              <ul className="sponsors-logos">
                {partnerSponsors.map((partner) => (
                  <li key={partner.name}>
                    {partner.logo ? (
                      <img
                        className="sponsors-logo"
                        src={partner.logo}
                        alt=""
                      />
                    ) : (
                      <span
                        className="sponsors-logo sponsors-logo-placeholder"
                        aria-hidden="true"
                      />
                    )}
                    <span className="sponsors-logo-name">{partner.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sponsors-group">
              <h3>Donors & sponsors</h3>
              <ul className="sponsors-list">
                {donorSponsors.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section paddle">
        <div className="section-inner paddle-inner">
          <p className="eyebrow">Why we paddle</p>
          <h2>Every stroke is a reclaiming.</h2>
          <p className="paddle-lede">
            Dragon boat racing gives us rhythm, community, and a place where our
            bodies feel powerful again. We train hard, cheer louder, and welcome
            anyone rebuilding life after breast cancer.
          </p>
          <Link className="text-link" to="/members">
            See who paddles with us →
          </Link>
        </div>
      </section>

      <section className="section news-teaser">
        <div className="section-inner">
          <p className="eyebrow">Coming up</p>
          <h2>Events, races & news</h2>
          <p className="news-teaser-lede">
            Stay close to the calendar — practices, regattas, and community
            days from Pink Dragons Philippines.
          </p>
          <ul className="news-teaser-list">
            {latestNews.map((article) => (
              <li key={article.id}>
                <Link className="news-teaser-link" to={`/news/${article.slug}`}>
                  <img
                    className="news-teaser-thumb"
                    src={article.image}
                    alt=""
                    loading="lazy"
                  />
                  <span className="news-teaser-copy">
                    <span>
                      {article.category} · {article.dateLabel}
                    </span>
                    <strong>{article.title}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="text-link" to="/news">
            See all news →
          </Link>
        </div>
      </section>

      <section className="section support">
        <div className="section-inner support-inner">
          <h2>Wear the pink. Fuel the crew.</h2>
          <p>
            Merch keeps our practices going and our story visible — from Cebu’s
            docks to daily life.
          </p>
          <ul className="merch-teaser-list">
            {merchTeasers.map((item) => (
              <li key={item.id}>
                <Link className="merch-teaser-link" to="/merch">
                  <span className="merch-teaser-visual">
                    <img src={item.image} alt="" loading="lazy" />
                  </span>
                  <span className="merch-teaser-name">{item.name}</span>
                  <span className="merch-teaser-price">{item.price}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn btn-primary" to="/merch">
            Browse merch
          </Link>
        </div>
      </section>

      <section className="section contact" aria-labelledby="contact-heading">
        <div className="section-inner contact-inner">
          <p className="eyebrow">Contact us</p>
          <h2 id="contact-heading">Get in touch.</h2>
          <p className="contact-lede">
            Questions about joining, partnering, or supporting the team? Email
            us or reach out on Facebook — we&apos;d love to hear from you.
          </p>
          <div className="contact-actions">
            <a className="contact-email" href="mailto:admin@pinkdragons.ph">
              <svg
                className="contact-email-icon"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M4 7.5 12 13l8-5.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              admin@pinkdragons.ph
            </a>
            <a
              className="contact-facebook"
              href="https://www.facebook.com/profile.php?id=61575777634750"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                className="contact-facebook-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M14 13.5h2.5l.5-3H14v-1.5c0-.9.2-1.5 1.5-1.5H17V5.1C16.6 5 15.7 5 14.8 5 12.7 5 11.2 6.3 11.2 8.7V10.5H9v3h2.2V19h2.8v-5.5z" />
              </svg>
              Reach us on Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
