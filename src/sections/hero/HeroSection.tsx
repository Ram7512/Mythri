import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  ShieldCheck,
  Wifi,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Swiper as SwiperInstance } from 'swiper'
import { A11y, Autoplay, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import '../../css/Hero.css'
import atmMachineVisual from '../../assets/atm-machine-visual.svg'
import { heroSlides } from '../../data/heroSlides'
import type { HeroSlide } from '../../types/hero'

const slideVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.1, delayChildren: 0.04 },
  },
}

const revealVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: 'easeOut' as const },
  },
}

const wordContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
}

const wordVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(7px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.38, ease: 'easeOut' as const },
  },
}

const reducedSlideVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
}

const reducedChildVariants = {
  hidden: { opacity: 1, y: 0, filter: 'blur(0px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

function HeroArtwork({
  slide,
  isActive,
  reducedMotion,
}: {
  slide: HeroSlide
  isActive: boolean
  reducedMotion: boolean
}) {
  const SlideIcon = slide.icon

  return (
    <div aria-hidden="true" className="hero-artwork relative mx-auto w-full">
      <motion.img
        alt=""
        animate={
          reducedMotion || !isActive
            ? { y: 0, opacity: isActive ? 1 : 0.65 }
            : { y: [0, -4, 0], opacity: 1 }
        }
        className="hero-artwork-image block h-auto w-full"
        src={atmMachineVisual}
        transition={
          reducedMotion || !isActive
            ? { duration: 0 }
            : { duration: 7, ease: 'easeInOut', repeat: Infinity }
        }
      />
      <motion.div
        animate={
          reducedMotion || !isActive
            ? { y: 0, rotateZ: -11, rotateY: 0 }
            : { y: [0, -10, 0], rotateZ: [-11, -8, -11], rotateY: [0, 5, 0] }
        }
        className="hero-payment-card"
        transition={
          reducedMotion || !isActive
            ? { duration: 0.35 }
            : {
                duration: 6,
                ease: 'easeInOut',
                repeat: Infinity,
                rotateY: { duration: 8, ease: 'easeInOut', repeat: Infinity },
              }
        }
      >
        <div className="hero-payment-card-top">
          <div>
            <span>MYTHRI</span>
            <small>DIGITAL FINANCE</small>
          </div>
          <Wifi aria-hidden="true" className="size-6" />
        </div>
        <div className="hero-payment-chip" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-payment-card-bottom">
          <span>Digital card</span>
          <CreditCard aria-hidden="true" className="size-[18px]" />
        </div>
      </motion.div>

      <motion.div
        animate={
          isActive
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: 12, y: 0 }
        }
        className="hero-service-badge"
        initial={reducedMotion ? false : { opacity: 0, x: 18, y: 12 }}
        key={slide.id}
        transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeOut' }}
      >
        <span className="hero-service-icon">
          <SlideIcon className="size-5" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <p>Featured service</p>
          <h2>{slide.title}</h2>
        </div>
        <ShieldCheck aria-hidden="true" className="hero-service-shield" />
      </motion.div>

      <motion.div
        animate={
          reducedMotion || !isActive ? { y: 0 } : { y: [0, -7, 0] }
        }
        className="hero-card-tag"
        transition={
          reducedMotion || !isActive
            ? { duration: 0 }
            : { duration: 4.5, ease: 'easeInOut', repeat: Infinity }
        }
      >
        <CreditCard aria-hidden="true" className="size-4" />
        <span>Digital access</span>
      </motion.div>
    </div>
  )
}

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const swiperRef = useRef<SwiperInstance | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const reducedMotion = Boolean(prefersReducedMotion)
  const activeSlide = heroSlides[activeIndex] ?? heroSlides[0]

  return (
    <section
      aria-label="Featured Mythri services"
      className="hero-section relative isolate overflow-hidden text-white"
    >
      <div
        aria-hidden="true"
        className="hero-glow hero-glow--blue pointer-events-none absolute -top-36 -right-28 size-[440px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="hero-glow hero-glow--gold pointer-events-none absolute -bottom-48 -left-36 size-[460px] rounded-full"
      />

      <div className="hero-container relative mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[68px]">
        <Swiper
          a11y={{ enabled: true }}
          autoplay={
            reducedMotion
              ? false
              : {
                  delay: 6500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
          }
          className="hero-swiper"
          keyboard={{ enabled: true, onlyInViewport: true }}
          loop
          modules={[A11y, Autoplay, Keyboard]}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          slidesPerView={1}
          speed={650}
        >
          {heroSlides.map((slide) => (
            <SwiperSlide
              key={slide.id}
            >
              {({ isActive }) => {
                const titleWords = slide.title.split(' ')
                const mainVariants = reducedMotion
                  ? reducedSlideVariants
                  : slideVariants
                const textVariants = reducedMotion
                  ? reducedChildVariants
                  : revealVariants
                const wordsVariants = reducedMotion
                  ? reducedSlideVariants
                  : wordContainerVariants
                const individualWordVariants = reducedMotion
                  ? reducedChildVariants
                  : wordVariants

                return (
                  <motion.div
                    animate={isActive ? 'visible' : 'hidden'}
                    aria-hidden={!isActive}
                    className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
                    initial={reducedMotion ? false : 'hidden'}
                    inert={!isActive}
                    variants={mainVariants}
                  >
                    <div className="max-w-[640px] pb-2 lg:pb-6">
                      <motion.p
                        className="hero-eyebrow mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-bold tracking-[0.14em] sm:text-xs"
                        variants={textVariants}
                      >
                        <span className="hero-eyebrow-dot size-2 rounded-full" />
                        MYTHRI DIGITECH SOLUTIONS
                      </motion.p>
                      <motion.h1
                        className="hero-title max-w-[680px] text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.04] font-bold tracking-[-0.055em] text-white"
                        variants={wordsVariants}
                      >
                        {titleWords.map((word, wordIndex) => (
                          <motion.span
                            className={`hero-heading-word${wordIndex === titleWords.length - 1 ? ' hero-heading-word--accent' : ''}`}
                            key={`${word}-${wordIndex}`}
                            variants={individualWordVariants}
                          >
                            {word}
                            {wordIndex < titleWords.length - 1 ? '\u00a0' : ''}
                          </motion.span>
                        ))}
                      </motion.h1>
                      <motion.p
                        className="mt-5 max-w-[560px] text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8"
                        variants={textVariants}
                      >
                        {slide.summary}
                      </motion.p>
                      <motion.div
                        className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9"
                        variants={textVariants}
                      >
                        <a
                          className="hero-primary-action inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 sm:px-6"
                          href="#services"
                        >
                          Explore services
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-[18px]"
                          />
                        </a>
                        <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
                          <ShieldCheck
                            aria-hidden="true"
                            className="size-4 text-mythri-gold"
                          />
                          Payments · transfers · digital access
                        </span>
                      </motion.div>
                    </div>

                    <HeroArtwork
                      isActive={isActive}
                      reducedMotion={reducedMotion}
                      slide={slide}
                    />
                  </motion.div>
                )
              }}
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-controls mt-3 flex items-center justify-between gap-4 sm:mt-1 lg:pl-1">
          <div className="flex items-center gap-2" aria-label="Hero slides">
            {heroSlides.map((slide, index) => (
              <button
                aria-current={activeIndex === index ? 'true' : undefined}
                aria-label={`Show ${slide.title} slide`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'w-8 bg-mythri-gold'
                      : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
                key={slide.id}
                onClick={() => swiperRef.current?.slideToLoop(index)}
                type="button"
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 hidden text-xs font-semibold tabular-nums text-slate-400 sm:inline">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(heroSlides.length).padStart(2, '0')}
            </span>
            <button
              aria-label="Previous featured service"
              className="hero-arrow grid size-10 place-items-center rounded-full"
              onClick={() => swiperRef.current?.slidePrev()}
              type="button"
            >
              <ArrowLeft aria-hidden="true" className="size-[18px]" />
            </button>
            <button
              aria-label="Next featured service"
              className="hero-arrow grid size-10 place-items-center rounded-full"
              onClick={() => swiperRef.current?.slideNext()}
              type="button"
            >
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </button>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {activeSlide.title}
        </span>
      </div>
    </section>
  )
}

export default HeroSection
