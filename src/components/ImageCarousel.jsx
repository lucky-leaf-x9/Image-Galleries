import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './ImageCarousel.css'

gsap.registerPlugin(ScrollTrigger)

const IMAGES = [
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-1.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-2.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-3.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-4.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-5.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-6.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-7.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-8.jpeg',
  'https://raw.githubusercontent.com/jankohlbach/canary-islands/main/assets/images/slider-9.jpeg',
]

const debounce = (func, timeout = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => func.apply(this, args), timeout)
  }
}

const VERTEX_SHADER = `
  float PI = 3.141592653589793;
  uniform vec2 uOffset;
  varying vec2 vUv;

  vec3 deformationCurve(vec3 position, vec2 uv) {
    position.x = position.x - (sin(uv.y * PI) * uOffset.x);
    return position;
  }

  void main() {
    vUv = uv;
    vec3 newPosition = deformationCurve(position, uv);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`

const FRAGMENT_SHADER = `
  uniform vec2 uOffset;
  uniform sampler2D uTexture;
  uniform float uAlpha;
  varying vec2 vUv;

  vec3 rgbShift(sampler2D textureImage, vec2 uv, vec2 offset) {
    vec2 rg = texture2D(textureImage, uv).rg;
    float b = texture2D(textureImage, uv + offset).b;
    return vec3(rg, b);
  }

  void main() {
    vec3 color = rgbShift(uTexture, vUv, uOffset);
    gl_FragColor = vec4(color, uAlpha);
  }
`

export default function ImageCarousel({ watermarkText = 'Culture' }) {
  const watermarkWrapRef = useRef(null)
  const watermarkTextRef = useRef(null)
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const watermarkWrap = watermarkWrapRef.current
    const watermarkTextEl = watermarkTextRef.current
    const wrap = wrapRef.current
    const canvas = canvasRef.current

    if (!watermarkWrap || !watermarkTextEl || !wrap || !canvas) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const onTicker = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(onTicker)
    gsap.ticker.lagSmoothing(0)

    const tlWatermark = gsap.timeline({
      scrollTrigger: {
        trigger: watermarkWrap,
        start: 'top top',
        end: '+=600%',
        scrub: true,
        pin: true,
        pinSpacing: false,
      },
      defaults: { ease: 'none' },
    })

    tlWatermark.fromTo(watermarkTextEl, { x: '20%' }, { x: '-60%' })

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: 'top top',
      end: '+=500%',
      pin: true,
    })

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.z = 1.75
    camera.position.y = 0.3
    camera.rotation.z = 2 * Math.PI * 0.01

    const textureLoader = new THREE.TextureLoader()
    const imageUrls = [
      IMAGES[IMAGES.length - 2],
      IMAGES[IMAGES.length - 1],
      ...IMAGES.slice(0, -2),
    ]
    const textures = imageUrls.map((url) => textureLoader.load(url))

    const geometry = new THREE.PlaneGeometry(1, 0.75, 10, 10)
    const uOffset = new THREE.Vector2(0, 0)
    const items = []

    for (let i = 0; i < textures.length; i++) {
      const mesh = new THREE.Mesh(
        geometry,
        new THREE.ShaderMaterial({
          uniforms: {
            uOffset: { value: uOffset },
            uTexture: { value: textures[i] },
            uAlpha: { value: 1.0 },
          },
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
        })
      )
      items.push({ mesh, index: i })
      scene.add(mesh)
    }

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const resizeCanvas = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    const updateMeshes = () => {
      const width = 1.1
      const wholeWidth = items.length * width
      items.forEach((item) => {
        item.mesh.position.x =
          ((width * item.index - st.progress * 10 + 42069 * wholeWidth) %
            wholeWidth) -
          2 * width
        item.mesh.rotation.y = 2 * Math.PI * 0.03
      })
    }

    let renderId
    const render = () => {
      if (st.isActive) {
        uOffset.set(st.getVelocity() * 0.00002, 0)
      } else {
        uOffset.set(0, 0)
      }
      updateMeshes()
      renderer.render(scene, camera)
      renderId = requestAnimationFrame(render)
    }
    renderId = requestAnimationFrame(render)

    const debouncedResize = debounce(resizeCanvas)
    window.addEventListener('resize', debouncedResize)

    return () => {
      gsap.ticker.remove(onTicker)
      cancelAnimationFrame(renderId)
      window.removeEventListener('resize', debouncedResize)
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      lenis.destroy()
      geometry.dispose()
      textures.forEach((t) => t.dispose())
      items.forEach(({ mesh }) => {
        mesh.material.dispose()
      })
      renderer.dispose()
    }
  }, [])

  return (
    <>
      <div ref={watermarkWrapRef} className="watermark-wrap">
        <span ref={watermarkTextRef} className="watermark-text">
          {watermarkText}
        </span>
      </div>
      <div ref={wrapRef} className="carousel-wrap">
        <canvas ref={canvasRef} className="carousel-canvas" />
      </div>
    </>
  )
}
