import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import GalleryLayout from './components/GalleryLayout'
import ImageCarousel from './components/ImageCarousel'
import ClimbingSwiper from './components/ClimbingSwiper'
import PortraitGallery from './components/PortraitGallery'
import CityCarousel from './components/CityCarousel'
import Slider from './components/Slider'
import Carousel3d from './components/Carousel3d'
import TeamCarousel from './components/TeamCarousel'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route element={<GalleryLayout />}>
        <Route path="/culture" element={<ImageCarousel watermarkText="Culture" />} />
        <Route path="/climbing" element={<ClimbingSwiper fullPage />} />
        <Route path="/portrait" element={<PortraitGallery />} />
        <Route path="/city" element={<CityCarousel />} />
        <Route path="/slider" element={<Slider />} />
        <Route path="/carousel-3d" element={<Carousel3d />} />
        <Route path="/team" element={<TeamCarousel />} />
      </Route>
    </Routes>
  )
}
