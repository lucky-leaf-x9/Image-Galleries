import { Link } from 'react-router-dom'
import './Home.css'

const GALLERIES = [
  { path: '/culture', name: 'Culture', description: 'Watermark + Three.js canvas carousel' },
  { path: '/climbing', name: 'Climbing', description: 'Coverflow swiper with info panels' },
  { path: '/portrait', name: 'Portrait', description: 'Scroll-driven seamless loop' },
  { path: '/city', name: 'City', description: 'Mouse-driven 3D carousel' },
  { path: '/slider', name: 'Slider', description: 'Prev/next card slider' },
  { path: '/carousel-3d', name: '3D Carousel', description: 'Mouse-driven 3-panel carousel' },
  { path: '/team', name: 'Team', description: 'Team member carousel with dots' },
]

export default function Home() {
  return (
    <div className="home-page">
      <h1 className="home-title">Image Gallery</h1>
      <p className="home-subtitle">Choose a gallery to view</p>
      <nav className="home-nav">
        {GALLERIES.map((g) => (
          <Link
            key={g.path}
            to={g.path}
            className="home-link"
          >
            <span className="home-link-name">{g.name}</span>
            <span className="home-link-desc">{g.description}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
