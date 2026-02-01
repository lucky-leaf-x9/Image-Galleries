import { useState, useCallback } from 'react'
import './Slider.css'

const SLIDES = [
  {
    image: 'https://cdn.mos.cms.futurecdn.net/dP3N4qnEZ4tCTCLq59iysd.jpg',
    title: '"Lossless Youths"',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.',
  },
  {
    image: 'https://i.redd.it/tc0aqpv92pn21.jpg',
    title: '"Estrange Bond"',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.',
  },
  {
    image: 'https://wharferj.files.wordpress.com/2015/11/bio_north.jpg',
    title: '"The Gate Keeper"',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.',
  },
  {
    image: 'https://images7.alphacoders.com/878/878663.jpg',
    title: '"Last Trace Of Us"',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.',
  },
  {
    image: 'https://theawesomer.com/photos/2017/07/simon_stalenhag_the_electric_state_6.jpg',
    title: '"Urban Decay"',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.',
  },
  {
    image: 'https://da.se/app/uploads/2015/09/simon-december1994.jpg',
    title: '"The Migration"',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.',
  },
]

const N = SLIDES.length

function getOrderedIndices(currentIndex) {
  return [
    (currentIndex - 1 + N) % N,
    currentIndex,
    (currentIndex + 1) % N,
    (currentIndex + 2) % N,
    (currentIndex + 3) % N,
    (currentIndex + 4) % N,
  ]
}

export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const orderedIndices = getOrderedIndices(currentIndex)

  const goNext = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % N)
  }, [])

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + N) % N)
  }, [])

  return (
    <div className="slider-wrap">
    <main className="slider-main">
      <ul className="slider">
        {orderedIndices.map((slideIndex, position) => {
          const slide = SLIDES[slideIndex]
          const showContent = position === 1
          return (
            <li
              key={slideIndex}
              className="item"
              style={{ backgroundImage: `url('${slide.image}')` }}
            >
              <div className={`content ${showContent ? 'content--active' : ''}`}>
                <h2 className="title">{slide.title}</h2>
                <p className="description">{slide.description}</p>
                <button type="button">Read More</button>
              </div>
            </li>
          )
        })}
      </ul>
      <nav className="nav">
        <button
          type="button"
          className="btn prev"
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 512 512" aria-hidden="true">
            <path d="M289.94 256l95-95L351 127l-159 129 159 129 33.94-34z" fill="currentColor" />
          </svg>
        </button>
        <button
          type="button"
          className="btn next"
          onClick={goNext}
          aria-label="Next slide"
        >
          <svg viewBox="0 0 512 512" aria-hidden="true">
            <path d="M222.06 256L127 351l33.94 34 159-129-159-129L127 161z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </main>
    </div>
  )
}
