import { useEffect, useState } from 'react'

export default function ProjectCarousel({ images, title, language }) {
  const isEnglish = language === 'en'
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = images.length
  const safeIndex = Math.min(index, count - 1)

  const go = (i) => setIndex((i + count) % count)

  useEffect(() => {
    if (paused || count <= 1) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 5000)
    return () => clearInterval(id)
  }, [paused, count])

  if (count === 0) return null

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="carousel-main">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${safeIndex * 100}%)` }}
        >
          {images.map((src, i) => (
            <img
              key={src}
              className="carousel-slide"
              src={src}
              alt={`${title}, image ${i + 1} ${isEnglish ? 'of' : 'sur'} ${count}`}
            />
          ))}
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              className="carousel-arrow carousel-prev"
              onClick={() => go(safeIndex - 1)}
              aria-label={isEnglish ? 'Previous image' : 'Image précédente'}
            >
              ‹
            </button>
            <button
              type="button"
              className="carousel-arrow carousel-next"
              onClick={() => go(safeIndex + 1)}
              aria-label={isEnglish ? 'Next image' : 'Image suivante'}
            >
              ›
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="project-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={i === safeIndex ? 'active' : ''}
              onClick={() => go(i)}
              aria-label={isEnglish ? `View image ${i + 1}` : `Voir l'image ${i + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
