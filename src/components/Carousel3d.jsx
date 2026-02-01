import { useState, useRef, useCallback, useEffect } from 'react'
import './Carousel3d.css'

const PADDING = 200
const SLIDES_COUNT = 3 - 1 // 2 slides offset range

function map(x, inMin, inMax, outMin, outMax) {
  return ((x - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}

export default function Carousel3d() {
  const [percent, setPercent] = useState(0)
  const wrapperRef = useRef(null)

  const handleMouseMove = useCallback(
    (e) => {
      const wrapper = wrapperRef.current
      if (!wrapper) return
      const rect = wrapper.getBoundingClientRect()
      const mouseX = Math.min(
        Math.max(e.clientX - PADDING, 0),
        rect.width - PADDING * 2
      )
      const rawPercent = map(
        mouseX,
        0,
        rect.width - PADDING * 2,
        100 - 100 * SLIDES_COUNT,
        100
      )
      setPercent(Math.round(rawPercent))
    },
    []
  )

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return (
    <div className="carousel-3d-page">
      <div
        ref={wrapperRef}
        className="wrapper carousel-3d-wrapper"
        id="wrapper"
      >
        <div className="wrapper-3d">
          <div className="carousel-wrapper center-3d">
            <div
              className="carousel-container"
              id="center"
              style={{ transform: `translateX(${percent - 100}%)` }}
            >
              <div className="slide first" />
              <div className="slide second" />
              <div className="slide third" />
            </div>
            <div className="first image" id="img" aria-hidden="true" />
          </div>
          <div className="carousel-wrapper left-3d center-3d">
            <div
              className="carousel-container"
              id="left"
              style={{ transform: `translateX(${percent}%)` }}
            >
              <div className="slide first" />
              <div className="slide second" />
              <div className="slide third" />
            </div>
          </div>
          <div className="carousel-wrapper right-3d center-3d">
            <div
              className="carousel-container"
              id="right"
              style={{ transform: `translateX(${percent - 200}%)` }}
            >
              <div className="slide first" />
              <div className="slide second" />
              <div className="slide third" />
            </div>
          </div>
        </div>
      </div>

      <p className="debug debug-top" aria-live="polite">
        {percent}
      </p>
      <p className="debug debug-bot">
        <br />
        Move your mouse horizontally
      </p>
    </div>
  )
}
