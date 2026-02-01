import ImageCarousel from './components/ImageCarousel'
import ClimbingSwiper from './components/ClimbingSwiper'
import PortraitGallery from './components/PortraitGallery'
import CityCarousel from './components/CityCarousel'
import Slider from './components/Slider'
import Carousel3d from './components/Carousel3d'
import TeamCarousel from './components/TeamCarousel'

function App() {
  return (
    <>
      <ImageCarousel watermarkText="Culture" />
      <ClimbingSwiper fullPage />
      <PortraitGallery />
      <CityCarousel />
      <Slider />
      <Carousel3d />
      <TeamCarousel />
    </>
  )
}

export default App
