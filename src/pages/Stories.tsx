import { useEffect, useState } from 'react'
import { stories } from '../data/stories'

export function Stories() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<'previous' | 'next'>('next')
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const story = stories[activeIndex]

  const showPrevious = () => {
    setDirection('previous')
    setActiveIndex((current) => (current - 1 + stories.length) % stories.length)
  }

  const showNext = () => {
    setDirection('next')
    setActiveIndex((current) => (current + 1) % stories.length)
  }

  const showStory = (index: number) => {
    if (index === activeIndex) return
    setDirection(index > activeIndex ? 'next' : 'previous')
    setActiveIndex(index)
  }

  const openLightbox = () => setIsLightboxOpen(true)
  const closeLightbox = () => setIsLightboxOpen(false)

  useEffect(() => {
    if (!isLightboxOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isLightboxOpen])

  return (
    <div className="page stories-page">
      <header className="page-header">
        <p className="eyebrow">Member voices</p>
        <h1>Stories of Strength</h1>
        <p className="page-lede">
          Every Pink Dragon has a reason for joining, survivors reclaiming
          strength, supporters paddling beside them. Here are their stories of
          why they chose this team, this water, and this family.
        </p>
      </header>

      <section
        className="stories-carousel"
        aria-roledescription="carousel"
        aria-label="Member stories"
      >
        <div className="stories-carousel-bar">
          <p className="stories-carousel-count" aria-live="polite">
            Story {activeIndex + 1} of {stories.length}
          </p>
          <div className="stories-carousel-controls">
            <button
              className="stories-carousel-button"
              type="button"
              onClick={showPrevious}
              aria-label="Previous story"
            >
              ←
            </button>
            <button
              className="stories-carousel-button"
              type="button"
              onClick={showNext}
              aria-label="Next story"
            >
              →
            </button>
          </div>
        </div>

        <article
          key={story.id}
          className={`story-entry story-entry-${direction}`}
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${stories.length}: ${story.name}`}
        >
          <div className="story-entry-header">
            <h2>{story.name}</h2>
            <p className="story-entry-status">{story.status}</p>
          </div>
          <button
            className="story-entry-image-button"
            type="button"
            onClick={openLightbox}
            aria-label={`View ${story.name}'s story full screen`}
          >
            <img
              className="story-entry-image"
              src={story.image}
              alt={`${story.name} — story of strength`}
            />
            <span className="story-entry-zoom" aria-hidden="true">
              View full screen
            </span>
          </button>
        </article>

        <div className="stories-carousel-dots" aria-label="Choose a story">
          {stories.map((item, index) => (
            <button
              key={item.id}
              className={
                index === activeIndex
                  ? 'stories-carousel-dot is-active'
                  : 'stories-carousel-dot'
              }
              type="button"
              onClick={() => showStory(index)}
              aria-label={`Show ${item.name}'s story`}
              aria-current={index === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
      </section>

      {isLightboxOpen ? (
        <div
          className="story-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${story.name} full screen story`}
          onClick={closeLightbox}
        >
          <button
            className="story-lightbox-close"
            type="button"
            onClick={closeLightbox}
            aria-label="Close full screen story"
          >
            ×
          </button>
          <button
            className="story-lightbox-nav story-lightbox-prev"
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showPrevious()
            }}
            aria-label="Previous story"
          >
            ←
          </button>
          <img
            key={story.id}
            className="story-lightbox-image"
            src={story.image}
            alt={`${story.name} — story of strength`}
            onClick={(event) => event.stopPropagation()}
          />
          <button
            className="story-lightbox-nav story-lightbox-next"
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              showNext()
            }}
            aria-label="Next story"
          >
            →
          </button>
        </div>
      ) : null}
    </div>
  )
}
