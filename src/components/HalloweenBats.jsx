import { useState } from 'react'

const createBats = () =>
  Array.from({ length: 8 }, (_, id) => ({
    id,
    top: `${8 + Math.random() * 82}%`,
    size: `${18 + Math.random() * 28}px`,
    opacity: 0.28 + Math.random() * 0.42,
    duration: `${22 + Math.random() * 28}s`,
    delay: `${-Math.random() * 45}s`,
  }))

const createGhosts = () =>
  Array.from({ length: 3 }, (_, id) => ({
    id,
    left: `${8 + Math.random() * 84}%`,
    size: `${24 + Math.random() * 22}px`,
    opacity: 0.28 + Math.random() * 0.24,
    duration: `${32 + Math.random() * 16}s`,
    delay: `${Math.random() * 36}s`,
  }))

export default function HalloweenBats() {
  const [bats] = useState(createBats)
  const [ghosts] = useState(createGhosts)

  return (
    <div className="halloween-bats" aria-hidden="true">
      {ghosts.map((ghost) => (
        <svg
          key={ghost.id}
          className="halloween-ghost"
          viewBox="0 0 48 64"
          style={{
            '--ghost-left': ghost.left,
            '--ghost-size': ghost.size,
            '--ghost-opacity': ghost.opacity,
            '--ghost-duration': ghost.duration,
            '--ghost-delay': ghost.delay,
          }}
        >
          <path
            fill="currentColor"
            d="M24 3C12 3 6 13 6 26v28l9-5 9 8 9-8 9 5V26C42 13 36 3 24 3Z"
          />
          <ellipse cx="18" cy="27" rx="2.5" ry="4" fill="#38243d" />
          <ellipse cx="30" cy="27" rx="2.5" ry="4" fill="#38243d" />
          <ellipse cx="24" cy="37" rx="3" ry="4" fill="#38243d" />
        </svg>
      ))}
      {bats.map((bat) => (
        <svg
          key={bat.id}
          className="halloween-bat"
          viewBox="0 0 64 40"
          style={{
            '--flight-top': bat.top,
            '--bat-size': bat.size,
            '--bat-opacity': bat.opacity,
            '--flight-duration': bat.duration,
            '--flight-delay': bat.delay,
          }}
        >
          <path
            className="bat-wing bat-wing-left"
            fill="currentColor"
            d="M30 17C24 9 17 5 9 5c4 4 5 8 4 12-4-4-8-5-12-3 5 3 8 7 9 13 6-1 11-4 16-8l5 5Z"
          />
          <path
            className="bat-wing bat-wing-right"
            fill="currentColor"
            d="M34 17c6-8 13-12 21-12-4 4-5 8-4 12 4-4 8-5 12-3-5 3-8 7-9 13-6-1-11-4-16-8l-5 5Z"
          />
          <path
            className="bat-body"
            fill="#211626"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d="m27 14-2-8 7 5 7-5-2 8c3 3 4 8 2 13l-2 6-5-4-5 4-2-6c-2-5-1-10 2-13Z"
          />
          <path
            d="m29 19 2 2-2 1m6-3-2 2 2 1"
            fill="none"
            stroke="#ff9a38"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="m29 32-2 3m8-3 2 3"
            stroke="#f27c22"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  )
}
