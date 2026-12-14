'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { basePath, type Project } from '../data'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const retail = [
  ['Sales dashboard', 'Sales trends, order totals, and top-selling products on the retail dashboard'],
  ['Sign in', 'Retail Management sign-in screen with a point-of-sale illustration'],
  ['Account profile', 'Profile dialog with personal information and account security tabs'],
  ['Notifications', 'Dashboard notifications for stock requests and transfers'],
  ['Quick navigation', 'Search menu with shortcuts to branches, products, discounts, and orders'],
  ['Branches', 'Branch directory with manager, sales, and operating status columns'],
  ['Product catalog', 'Product cards showing snack and drink photos, prices, and stock levels'],
  ['Discounts', 'Discount rules with their values, validity dates, and status'],
  ['Orders', 'Retail orders listed by branch, customer, cashier, and status'],
  ['Payments', 'Payment records showing branch, payment method, amount, and status'],
  ['Reports', 'Revenue, expenses, and net profit alongside sales and product charts'],
  ['Stock overview', 'Product inventory with stock levels and reorder actions'],
  ['FIFO stock batches', 'Stock batches for a selected product, grouped by location and receipt date'],
  ['Manual income', 'Income entries with source, category, date, and amount'],
  ['POS sales income', 'Point-of-sale receipts with payment methods and totals'],
  ['User activity', 'Branch visits, completed sales, and drawer reviews for the selected user'],
  ['Company settings', 'Company branding, workspace preferences, and alert settings'],
  ['POS and stock settings', 'Currency, payment, tax, receipt, and inventory settings'],
]

const rms = [
  ['System selection', 'Admin and point-of-sale system choices'],
  ['Restaurant dashboard', 'Revenue, orders and table status'],
  ['Menu management', 'Menu items, categories and prices'],
  ['Table management', 'Table availability and floor layout'],
  ['Stock management', 'Inventory quantities and stock levels'],
  ['Reports and analytics', 'Revenue, order volume and expenses'],
  ['POS table selection', 'Restaurant tables grouped by floor'],
  ['Order entry', 'Menu selection and items on the current order'],
  ['Collect payment', 'Order summary and payment methods'],
]

export default function ProjectGallery({
  group,
  fullWidth = false,
}: {
  group: Project['group']
  fullWidth?: boolean
}) {
  const sizes = fullWidth
    ? '(max-width: 1100px) 90vw, 1020px'
    : '(max-width: 760px) 90vw, (max-width: 1380px) 44vw, 610px'
  if (group === 'portfolio') {
    const dir = basePath + '/images/portfolio/'
    return (
      <div className="retail-gallery">
        <img
          src={dir + 'portfolio1.webp'}
          srcSet={dir + 'cover-720.webp 720w, ' + dir + 'portfolio1.webp 1440w'}
          sizes={sizes}
          alt="Orn Vinseyla’s portfolio homepage with a three-layer system architecture diagram"
          width={1440}
          height={810}
          loading={fullWidth ? 'eager' : 'lazy'}
        />
      </div>
    )
  }
  return <ScreenshotCarousel group={group} sizes={sizes} fullWidth={fullWidth} />
}

function ScreenshotCarousel({
  group, sizes, fullWidth,
}: {
  group: 'retail' | 'rms'
  sizes: string
  fullWidth: boolean
}) {
  const slides = group === 'retail' ? retail : rms
  const source = (i: number) => basePath + '/images/' + group + '/' + group + (i + 1) + '.webp'
  const coverSources = basePath + '/images/' + group + '/cover-720.webp 720w, ' + source(0) + ' 1800w'
  const [frame, setFrame] = useState({ index: 0, previous: -1, direction: 1 })
  const { index, previous, direction } = frame
  const move = useCallback(
    (offset: number) => {
      setFrame((current) => ({
        previous: current.index,
        index: (current.index + offset + slides.length) % slides.length,
        direction: offset,
      }))
    },
    [slides.length],
  )
  const gallery = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setPlaying(!preference.matches)
    syncPreference()
    preference.addEventListener('change', syncPreference)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.25), {
      threshold: 0.25,
    })
    if (gallery.current) observer.observe(gallery.current)
    return () => {
      preference.removeEventListener('change', syncPreference)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [index, playing, visible, move])

  const touch = useRef<{ x: number; y: number } | null>(null)
  const [title, description] = slides[index]
  return (
    <section
      ref={gallery}
      className="retail-gallery"
      role="region"
      aria-roledescription="carousel"
      aria-label={
        {
          retail: 'Retail project screenshots',
          rms: 'Restaurant project screenshots',
        }[group]
      }
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <figure
        data-direction={direction > 0 ? 'left' : 'right'}
        onTouchStart={(event) => {
          const point = event.touches[0]
          touch.current = { x: point.clientX, y: point.clientY }
        }}
        onTouchCancel={() => {
          touch.current = null
        }}
        onTouchEnd={(event) => {
          const start = touch.current
          touch.current = null
          if (!start) return
          const point = event.changedTouches[0],
            dx = point.clientX - start.x
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(point.clientY - start.y)) move(dx < 0 ? 1 : -1)
        }}
      >
        <div className={previous >= 0 ? 'slide-pair moving' : 'slide-pair'} key={index}>
          {previous >= 0 && (
            <img
              className="slide-outgoing"
              aria-hidden="true"
              alt=""
              src={source(previous)}
              srcSet={previous === 0 ? coverSources : undefined}
              sizes={sizes}
            />
          )}
          <img
            className="slide-current"
            loading={previous < 0 && !fullWidth ? 'lazy' : 'eager'}
            src={source(index)}
            srcSet={index === 0 ? coverSources : undefined}
            sizes={sizes}
            alt={description}
            width={1800}
            height={1020}
          />
        </div>
      </figure>
      <div className="gallery-bar">
        <span aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <small>
            {index + 1} / {slides.length}
          </small>
          {title}
        </span>
        <div>
          <button
            type="button"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Next screenshot" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
