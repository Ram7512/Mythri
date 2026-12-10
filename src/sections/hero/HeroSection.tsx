import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, WalletCards } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import type { Swiper as SwiperInstance } from 'swiper'
import { A11y, Autoplay, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import '../../css/Hero.css'
import { ActionLink, OrbitRings } from '../../components/SectionLayout'
import { heroSlides } from '../../data/heroSlides'

const control = 'grid size-10 place-items-center rounded-full border border-white/15 bg-black/45 text-white transition hover:border-mythri-gold hover:text-mythri-gold'

export default function HeroSection() {
  const swiper = useRef<SwiperInstance | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = Boolean(useReducedMotion())
  const RotationIcon = paused ? Play : Pause

  function stopRotation() {
    if (!reducedMotion) {
      swiper.current?.autoplay.stop()
      setPaused(true)
    }
  }

  function step(direction: 1 | -1) {
    stopRotation()
    if (direction === 1) swiper.current?.slideNext()
    else swiper.current?.slidePrev()
  }

  return (
    <section
      aria-label="Featured digital financial services"
      aria-roledescription="carousel"
      className="hero-section orbit-field px-5 text-center"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          step(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <OrbitRings />
      <div className="hero-main mx-auto max-w-[940px]">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#253659] bg-[#122142]/85 py-1.5 pr-3.5 pl-1.5 text-xs text-[#d0dcfa] sm:text-sm">
          <span className="grid size-6 place-items-center rounded-full bg-mythri-blue text-white"><WalletCards aria-hidden="true" className="size-3.5" /></span>
          Mythri DigiTech Solutions
        </p>
        <Swiper
          a11y={{ enabled: true, wrapperLiveRegion: false }}
          autoplay={reducedMotion ? false : { delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          className="hero-swiper mt-5"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          modules={[A11y, Autoplay, EffectFade]}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          onSwiper={(instance) => { swiper.current = instance }}
          onSliderFirstMove={stopRotation}
          speed={reducedMotion ? 0 : 480}
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              {({ isActive }) => (
                <m.div
                  animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  aria-hidden={!isActive}
                  className="mx-auto grid min-h-[260px] content-start justify-items-center"
                  inert={!isActive}
                  initial={false}
                  onFocus={stopRotation}
                  transition={{ duration: reducedMotion ? 0 : 0.45 }}
                >
                  <h1 className="max-w-[20ch] text-balance text-[clamp(2.65rem,6.65vw,5.125rem)] leading-[1.1] font-medium tracking-[-0.03em]">
                    {slide.title.slice(0, -slide.accent.length).trimEnd()}{' '}
                    <span className="gradient-title block">{slide.accent}</span>
                  </h1>
                  <p className="mt-7 max-w-[53ch] text-pretty text-base leading-6 text-mythri-gray sm:mt-8">{slide.summary}</p>
                  <div className="mt-7"><ActionLink href="#services">Explore services</ActionLink></div>
                </m.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="mx-auto mt-7 max-w-3xl pb-14 sm:mt-12 sm:pb-19">
        <p className="mx-auto flex max-w-lg items-center justify-center gap-3 text-sm font-medium text-white/85 before:h-px before:flex-1 before:bg-white/20 after:h-px after:flex-1 after:bg-white/20">Explore digital financial services</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <div aria-label="Choose a featured service" className="inline-flex" role="group">
            {heroSlides.map((slide, index) => (
              <button
                aria-current={activeIndex === index ? 'true' : undefined}
                aria-label={`Show ${slide.title} slide`}
                className="group grid h-10 min-w-8 place-items-center rounded-full px-2"
                key={slide.id}
                onClick={() => {
                  stopRotation()
                  swiper.current?.slideToLoop(index)
                }}
                type="button"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/55 transition-[width,background-color] group-hover:bg-white group-aria-current:w-5 group-aria-current:bg-mythri-gold" />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button aria-label="Previous featured service" className={control} onClick={() => step(-1)} type="button"><ArrowLeft aria-hidden="true" className="size-4" /></button>
            {!reducedMotion && (
              <button aria-label={paused ? 'Start slide rotation' : 'Pause slide rotation'} className={control} onClick={() => {
                if (paused) {
                  swiper.current?.autoplay.start()
                  setPaused(false)
                } else stopRotation()
              }} type="button"><RotationIcon aria-hidden="true" className="size-3.5" /></button>
            )}
            <button aria-label="Next featured service" className={control} onClick={() => step(1)} type="button"><ArrowRight aria-hidden="true" className="size-4" /></button>
          </div>
        </div>
        <span aria-live={paused || reducedMotion ? 'polite' : 'off'} className="sr-only">{heroSlides[activeIndex].title}</span>
      </div>
    </section>
  )
}


