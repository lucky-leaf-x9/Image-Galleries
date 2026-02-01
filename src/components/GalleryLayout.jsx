import { Link, Outlet } from 'react-router-dom'
import './GalleryLayout.css'

export default function GalleryLayout() {
  return (
    <div className="gallery-layout">
      <Link to="/" className="gallery-layout-back" aria-label="Back to gallery list">
        ← Back to gallery list
      </Link>
      <Outlet />
    </div>
  )
}
