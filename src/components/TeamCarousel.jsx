import { useState, useCallback, useEffect, useRef } from 'react'
import './TeamCarousel.css'

const TEAM_MEMBERS = [
  {
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    name: 'Emily Kim',
    role: 'Founder',
  },
  {
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    name: 'Michael Steward',
    role: 'Creative Director',
  },
  {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww',
    name: 'Emma Rodriguez',
    role: 'Lead Developer',
  },
  {
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww',
    name: 'Julia Gimmel',
    role: 'UX Designer',
  },
  {
    image: 'https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2Zlc3Npb25hbCUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D',
    name: 'Lisa Anderson',
    role: 'Marketing Manager',
  },
  {
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    name: 'James Wilson',
    role: 'Product Manager',
  },
]

const N = TEAM_MEMBERS.length

function getPositionClass(offset) {
  if (offset === 0) return 'center'
  if (offset === 1) return 'right-1'
  if (offset === 2) return 'right-2'
  if (offset === N - 1) return 'left-1'
  if (offset === N - 2) return 'left-2'
  return 'hidden'
}

export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [memberInfoVisible, setMemberInfoVisible] = useState(true)
  const [displayMember, setDisplayMember] = useState(TEAM_MEMBERS[0])

  const updateCarousel = useCallback(
    (newIndex) => {
      if (isAnimating) return
      setIsAnimating(true)
      const idx = (newIndex + N) % N
      setCurrentIndex(idx)
      setMemberInfoVisible(false)
      const t1 = setTimeout(() => {
        setDisplayMember(TEAM_MEMBERS[idx])
        setMemberInfoVisible(true)
      }, 300)
      const t2 = setTimeout(() => setIsAnimating(false), 800)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
      }
    },
    [isAnimating]
  )

  const goPrev = useCallback(() => updateCarousel(currentIndex - 1), [currentIndex, updateCarousel])
  const goNext = useCallback(() => updateCarousel(currentIndex + 1), [currentIndex, updateCarousel])
  const goTo = useCallback((i) => updateCarousel(i), [updateCarousel])

  useEffect(() => {
    const handleKeydown = (e) => {
      if (e.key === 'ArrowLeft') updateCarousel(currentIndex - 1)
      else if (e.key === 'ArrowRight') updateCarousel(currentIndex + 1)
    }
    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [currentIndex, updateCarousel])

  const touchStartX = useRef(0)
  const currentIndexRef = useRef(currentIndex)
  currentIndexRef.current = currentIndex

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.changedTouches[0].screenX
  }, [])

  const handleTouchEnd = useCallback(
    (e) => {
      const touchEndX = e.changedTouches[0].screenX
      const diff = touchStartX.current - touchEndX
      if (Math.abs(diff) > 50) {
        if (diff > 0) updateCarousel(currentIndexRef.current + 1)
        else updateCarousel(currentIndexRef.current - 1)
      }
    },
    [updateCarousel]
  )

  return (
    <div
      className="team-carousel-page"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h1 className="about-title">OUR TEAM</h1>

      <div className="carousel-container">
        <button
          type="button"
          className="nav-arrow left"
          onClick={goPrev}
          aria-label="Previous"
        >
          ‹
        </button>
        <div className="carousel-track">
          {TEAM_MEMBERS.map((member, i) => {
            const offset = (i - currentIndex + N) % N
            const positionClass = getPositionClass(offset)
            return (
              <div
                key={i}
                role="button"
                tabIndex={0}
                className={`card ${positionClass}`}
                data-index={i}
                onClick={() => goTo(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    goTo(i)
                  }
                }}
              >
                <img src={member.image} alt={`Team Member ${i + 1}`} />
              </div>
            )
          })}
        </div>
        <button
          type="button"
          className="nav-arrow right"
          onClick={goNext}
          aria-label="Next"
        >
          ›
        </button>
      </div>

      <div
        className="member-info"
        style={{ opacity: memberInfoVisible ? 1 : 0 }}
      >
        <h2 className="member-name">{displayMember.name}</h2>
        <p className="member-role">{displayMember.role}</p>
      </div>

      <div className="dots">
        {TEAM_MEMBERS.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`dot ${i === currentIndex ? 'active' : ''}`}
            data-index={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
</think>
Fixing the component: adding the missing `useRef` import and correcting the touch handlers.
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
StrReplace