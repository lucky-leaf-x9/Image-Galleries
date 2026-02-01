import ImageCarousel from './components/ImageCarousel'
import ClimbingSwiper from './components/ClimbingSwiper'
import PortraitGallery from './components/PortraitGallery'
import CityCarousel from './components/CityCarousel'

function App() {
  return (
    <>
      <ImageCarousel watermarkText="Culture" />
      <ClimbingSwiper fullPage />
      <PortraitGallery />
      <CityCarousel />
    </>
  )
}

export default App
