import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const fillRef = useRef(null)

  useEffect(() => {
    let raf = null

    const update = () => {
      raf = null
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress})`
      }
    }

    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={fillRef} />
    </div>
  )
}
