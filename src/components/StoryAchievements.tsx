const achievements = [
  {
    value: '2025',
    label: 'Founded',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="20" cy="17.5" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M20 12.2l1.35 2.75 3.05.45-2.2 2.15.52 3.05L20 19.1l-2.72 1.5.52-3.05-2.2-2.15 3.05-.45L20 12.2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M15.2 24.2 13 29.5l7-2.4 7 2.4-2.2-5.3"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    value: 'Cebu',
    label: 'Home waters',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M20 11.5c-3.2 0-5.8 2.5-5.8 5.6 0 4.2 5.8 10.4 5.8 10.4s5.8-6.2 5.8-10.4c0-3.1-2.6-5.6-5.8-5.6Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="17" r="2" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M11 29.5c2.2-1.4 4.5-2.1 9-2.1s6.8.7 9 2.1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    value: 'Dragon Boat',
    label: 'Team',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M11 24.5c2.8-1.1 5.5-1.7 9-1.7s6.2.6 9 1.7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M13.5 27.5c2.2-.8 4.3-1.2 6.5-1.2s4.3.4 6.5 1.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M20 11.5v11.5M16.5 14.5 20 12.5l3.5 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="11" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    value: 'Hope',
    label: 'Through Sport',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="20" cy="20" r="4.2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M20 10.5v2.8M20 26.7v2.8M10.5 20h2.8M26.7 20h2.8M13.3 13.3l2 2M24.7 24.7l2 2M26.7 13.3l-2 2M15.3 24.7l-2 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    value: 'Community',
    label: 'Survivors • Supporters',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="14.5" cy="15" r="2.4" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="25.5" cy="15" r="2.4" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M10.5 24.5c1.1-2.1 2.9-3.2 5.2-3.2s4.1 1.1 5.2 3.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M19.1 24.5c1.1-2.1 2.9-3.2 5.2-3.2s4.1 1.1 5.2 3.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 29h16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const

export function StoryAchievements({
  vertical = false,
}: {
  vertical?: boolean
}) {
  return (
    <div
      className={
        vertical
          ? 'about-story-achievements about-story-achievements-vertical'
          : 'about-story-achievements'
      }
      role="group"
      aria-label="Story achievements"
    >
      {achievements.map((item) => (
        <div key={item.value} className="about-achievement">
          <span className="about-achievement-icon" aria-hidden="true">
            {item.icon}
          </span>
          <span className="about-achievement-value">{item.value}</span>
          <span className="about-achievement-label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
