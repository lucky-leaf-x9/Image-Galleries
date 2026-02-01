import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import './ClimbingSwiper.css'

const SLIDES = [
  {
    image: 'https://cdn.josetxu.com/img/gp-tonin-rocodromo.jpg',
    climber: 'Carlos Rubio',
    photo: 'Josetxu López',
    route: 'Toñin (7b)',
    sector: 'El Rocodromo',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-normal-caliz.jpg',
    climber: 'Josetxu López',
    photo: 'Uge Garcia',
    route: 'Normal (Ae)',
    sector: 'El Caliz',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-cumbre-totem.jpg',
    climber: 'Antonio, Aitor, Uge & Josefer',
    photo: 'Josetxu López',
    route: 'Sur Clasica (6a)',
    sector: 'El Totem',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-oscar-raul-hueco-hoces2.jpg',
    climber: 'Aitor Saz',
    photo: 'Tximo',
    route: 'Oscar & Raul (6a)',
    sector: 'Hueco de las Hoces',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-gallego-cueva-mora.jpg',
    climber: 'Jarutxi Mora',
    photo: 'Fernando Bulnes',
    route: 'Gallego (V+)',
    sector: 'Cueva de la Mora',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-chimenea-tortuga.jpg',
    climber: 'Nacho Ruiz',
    photo: 'Josetxu López',
    route: 'Chimenea (6a)',
    sector: 'La Tortuga',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-blues-ojos-bonitos-tres-coronas.jpg',
    climber: 'Marino',
    photo: 'Josetxu López',
    route: 'Blues de los ojos bonitos (6a+)',
    sector: 'Tres Coronas',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-capuchon-sarcofago.jpg',
    climber: 'Josetxu & Uge',
    photo: 'Antonio Montes',
    route: 'El Capuchon (6a/A1)',
    sector: 'El Sarcofago',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-rosario-cueva-mora.jpg',
    climber: 'Eloy Atajos',
    photo: 'Josetxu López',
    route: 'Rosario (Vº)',
    sector: 'Cueva de la Mora',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-me-pesa-hasta-el-aire-dehesilla.jpg',
    climber: 'Indio',
    photo: 'Jarutxi Mora',
    route: 'Me pesa hasta el aire (A2/A3?)',
    sector: 'Risco de la Dehesilla',
    zone: 'La Pedriza',
  },
  {
    image: 'https://cdn.josetxu.com/img/gp-anonima-tres-coronas.jpg',
    climber: 'Krispin Talavera',
    photo: 'Josetxu López',
    route: 'Anónima (6c)',
    sector: 'Tres Coronas',
    zone: 'La Pedriza',
  },
]

export default function ClimbingSwiper({ fullPage = false }) {
  const content = (
    <Swiper
      className="swiper climbing-swiper"
      modules={[EffectCoverflow, Pagination]}
      effect="coverflow"
      loop
      grabCursor
      centeredSlides
      slidesPerView={1}
      coverflowEffect={{
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      }}
      pagination={{ clickable: true }}
      breakpoints={{
        320: { slidesPerView: 1.5 },
        580: { slidesPerView: 2 },
        767: { slidesPerView: 3 },
        992: { slidesPerView: 3.5 },
        1200: { slidesPerView: 4 },
        1400: { slidesPerView: 4.5 },
      }}
    >
      {SLIDES.map((slide, i) => (
        <SwiperSlide key={i} style={{ backgroundImage: `url(${slide.image})` }}>
          <div className="info">
            <span title="Climber">{slide.climber}</span>
            <span title="Photo">{slide.photo}</span>
            <span title="Route">{slide.route}</span>
            <span title="Sector">{slide.sector}</span>
            <span title="Zone">{slide.zone}</span>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
  return fullPage ? (
    <div className="climbing-swiper-wrap">{content}</div>
  ) : (
    content
  )
}
