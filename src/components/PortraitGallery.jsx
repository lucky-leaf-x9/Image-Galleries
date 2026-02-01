import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './PortraitGallery.css'

gsap.registerPlugin(ScrollTrigger)

const IMAGES = [
  'https://assets.codepen.io/16327/portrait-number-1.png',
  'https://assets.codepen.io/16327/portrait-number-2.png',
  'https://assets.codepen.io/16327/portrait-number-3.png',
  'https://assets.codepen.io/16327/portrait-number-4.png',
  'https://assets.codepen.io/16327/portrait-number-5.png',
]

const CARDS = [...IMAGES, ...IMAGES] // 10 cards as in original

function buildSeamlessLoop(items, spacing) {
  const overlap = Math.ceil(1 / spacing)
  const startTime = items.length * spacing + 0.5
  const loopTime = (items.length + overlap) * spacing + 1
  const rawSequence = gsap.timeline({ paused: true })
  const seamlessLoop = gsap.timeline({
    paused: true,
    repeat: -1,
    onRepeat() {
      this._time === this._dur && (this._tTime += this._dur - 0.01)
    },
  })
  const l = items.length + overlap * 2
  let time = 0
  let i, index, item

  gsap.set(items, { xPercent: 400, opacity: 0, scale: 0 })

  for (i = 0; i < l; i++) {
    index = i % items.length
    item = items[index]
    time = i * spacing
    rawSequence
      .fromTo(
        item,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          zIndex: 100,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: 'power1.in',
          immediateRender: false,
        },
        time
      )
      .fromTo(
        item,
        { xPercent: 400 },
        { xPercent: -400, duration: 1, ease: 'none', immediateRender: false },
        time
      )
    i <= items.length && seamlessLoop.add('label' + i, time)
  }

  rawSequence.time(startTime)
  seamlessLoop
    .to(rawSequence, {
      time: loopTime,
      duration: loopTime - startTime,
      ease: 'none',
    })
    .fromTo(
      rawSequence,
      { time: overlap * spacing + 1 },
      {
        time: startTime,
        duration: startTime - (overlap * spacing + 1),
        immediateRender: false,
        ease: 'none',
      }
    )
  return seamlessLoop
}

export default function PortraitGallery() {
  const galleryRef = useRef(null)
  const cardsRef = useRef(null)
  const prevBtnRef = useRef(null)
  const nextBtnRef = useRef(null)

  useEffect(() => {
    const gallery = galleryRef.current
    const cardsList = cardsRef.current
    if (!gallery || !cardsList) return

    const spacing = 0.1
    const snap = gsap.utils.snap(spacing)
    const cards = gsap.utils.toArray(cardsList.querySelectorAll('li'))
    const seamlessLoop = buildSeamlessLoop(cards, spacing)
    let iteration = 0

    gsap.to(cardsList.querySelectorAll('img'), { opacity: 1, delay: 0.1 })

    const scrub = gsap.to(seamlessLoop, {
      totalTime: 0,
      duration: 0.5,
      ease: 'power3',
      paused: true,
    })

    const trigger = ScrollTrigger.create({
      start: 0,
      onUpdate(self) {
        if (self.progress === 1 && self.direction > 0 && !self.wrapping) {
          iteration++
          self.wrapping = true
          self.scroll(self.start + 1)
        } else if (
          self.progress < 1e-5 &&
          self.direction < 0 &&
          !self.wrapping
        ) {
          iteration--
          if (iteration < 0) {
            iteration = 9
            seamlessLoop.totalTime(
              seamlessLoop.totalTime() + seamlessLoop.duration() * 10
            )
            scrub.pause()
          }
          self.wrapping = true
          self.scroll(self.end - 1)
        } else {
          scrub.vars.totalTime = snap(
            (iteration + self.progress) * seamlessLoop.duration()
          )
          scrub.invalidate().restart()
          self.wrapping = false
        }
      },
      end: '+=3000',
      pin: gallery,
    })

    function scrubTo(totalTime) {
      const progress =
        (totalTime - seamlessLoop.duration() * iteration) /
        seamlessLoop.duration()
      if (progress > 1) {
        iteration++
        trigger.wrapping = true
        trigger.scroll(trigger.start + 1)
      } else if (progress < 0) {
        iteration--
        if (iteration < 0) {
          iteration = 9
          seamlessLoop.totalTime(
            seamlessLoop.totalTime() + seamlessLoop.duration() * 10
          )
          scrub.pause()
        }
        trigger.wrapping = true
        trigger.scroll(trigger.end - 1)
      } else {
        trigger.scroll(
          trigger.start + progress * (trigger.end - trigger.start)
        )
      }
    }

    const onNext = () => scrubTo(scrub.vars.totalTime + spacing)
    const onPrev = () => scrubTo(scrub.vars.totalTime - spacing)

    const prevBtn = prevBtnRef.current
    const nextBtn = nextBtnRef.current
    if (prevBtn) prevBtn.addEventListener('click', onPrev)
    if (nextBtn) nextBtn.addEventListener('click', onNext)

    return () => {
      if (prevBtn) prevBtn.removeEventListener('click', onPrev)
      if (nextBtn) nextBtn.removeEventListener('click', onNext)
      trigger.kill()
    }
  }, [])

  return (
    <div className="portrait-gallery-wrap">
      <div ref={galleryRef} className="portrait-gallery gallery">
        <ul ref={cardsRef} className="cards">
          {CARDS.map((src, i) => (
            <li key={i}>
              <img src={src} alt="" />
            </li>
          ))}
        </ul>
        <div className="actions">
          <button ref={prevBtnRef} type="button" className="prev">
            Prev
          </button>
          <button ref={nextBtnRef} type="button" className="next">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
