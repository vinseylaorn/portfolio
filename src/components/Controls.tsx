'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Download, Menu, Moon, Send, Sun, Terminal, X } from 'lucide-react'
import { basePath, cv, email } from '../data'
import { Wordmark } from './TechMark'

const links = [
  ['home', 'Home'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['skills', 'Tech Stack'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

export function Nav({ caseStudy = false }: { caseStudy?: boolean }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(caseStudy ? 'projects' : 'home')
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const navigation = useRef<HTMLElement>(null)
  const prefix = caseStudy ? basePath + '/' : ''

  useLayoutEffect(() => {
    const nav = navigation.current
    if (!nav) return
    const root = document.documentElement
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const anchors = Array.from(nav.querySelectorAll('a'))
    const sections = links.map(([id]) => document.getElementById(id))
    let stops: { y: number; left: number; right: number }[] = []
    let frame = 0

    const draw = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const i = caseStudy ? 1 : Math.max(0, stops.filter(stop => stop.y <= y).length - 1)
      const from = stops[i]
      const to = stops[i + 1] ?? from
      // On long sections, keep the current label active until the next one is in view.
      const travelled = Math.min(y - from.y, window.innerHeight / 2)
      const remaining = to.y - y
      const progress = caseStudy || from === to ? 0 : travelled / (travelled + remaining)
      const next = progress >= .5
      setActive(links[next ? i + 1 : i][0])
      if (from.right === from.left) return

      // Move the leading edge faster so the line stretches, then settles under the next label.
      const t = reduced.matches ? Number(next) : progress
      const stretch = .55 * t * (1 - t)
      const left = from.left + (to.left - from.left) * (t - stretch)
      const right = from.right + (to.right - from.right) * (t + stretch)
      nav.style.setProperty('--marker-x', left + 'px')
      nav.style.setProperty('--marker-width', (right - left) + 'px')
    }

    const measure = () => {
      const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      const bottom = Math.max(0, root.scrollHeight - window.innerHeight)
      const origin = nav.getBoundingClientRect().left
      stops = anchors.map((anchor, index) => {
        const rect = anchor.getBoundingClientRect()
        const top = sections[index]?.getBoundingClientRect().top ?? 0
        const y = Math.min(bottom, Math.max(0, Math.round(top + window.scrollY - inset)))
        return { y, left: rect.left - origin, right: rect.right - origin }
      })
      cancelAnimationFrame(frame)
      draw()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    observer.observe(document.body)
    sections.forEach(section => { if (section) observer.observe(section) })
    if (!caseStudy) window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    reduced.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      reduced.removeEventListener('change', measure)
      cancelAnimationFrame(frame)
    }
  }, [caseStudy])

  useEffect(() => {
    if (!open) return
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  function changeTheme() {
    const root = document.documentElement
    const current =
      root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const theme = current === 'dark' ? 'light' : 'dark'
    root.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      /* The current page still uses the selected theme. */
    }
  }

  return (
    <header className="site-header" ref={header}>
      <div className="wrap bar">
        <a
          href={prefix + '#home'}
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Vinseyla.dev home"
        >
          <Wordmark />
        </a>
        <nav ref={navigation} id="main-navigation" aria-label="Main navigation" className={open ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? 'location' : undefined}
              href={prefix + '#' + id}
              onClick={() => setOpen(false)}
            >
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme" aria-label="Switch color theme" onClick={changeTheme}>
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <a className="button secondary header-cv" href={cv} download>
            <Download /> <span>Download CV</span>
          </a>
          <button
            className="icon-button menu"
            ref={toggle}
            aria-controls="main-navigation"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function PhnomPenhTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Phnom_Penh', hour: 'numeric', minute: '2-digit',
    })
    let timer: number
    const tick = () => {
      setTime(clock.format(new Date()))
      timer = window.setTimeout(tick, 60000 - Date.now() % 60000)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [])
  return time ? <span className="footer-clock">{time}</span> : null
}

export function ContactForm() {
  const [draft, setDraft] = useState('')
  return (
    <form
      className="contact-form"
      onChange={() => setDraft('')}
      onSubmit={(e) => {
        e.preventDefault()
        const d = new FormData(e.currentTarget)
        const href =
          'mailto:' +
          email +
          '?subject=' +
          encodeURIComponent(String(d.get('Subject'))) +
          '&body=' +
          encodeURIComponent(d.get('Message') + '\n\n' + d.get('Name') + '\n' + d.get('Email'))
        setDraft(href)
        window.location.href = href
      }}
    >
      <div className="terminal-title" aria-hidden="true">
        <span className="terminal-dots" />
        <span><Terminal size={15} /> vinseyla@portfolio</span>
        <span>zsh</span>
      </div>
      <div className="terminal-body">
        <div className="terminal-command" aria-hidden="true">
          <span>~/portfolio</span> <b>❯</b> ./contact.sh
        </div>
        <label>
          <span><span aria-hidden="true">--</span>name</span>
          <input name="Name" autoComplete="name" required placeholder="Your full name" />
        </label>
        <label>
          <span><span aria-hidden="true">--</span>email</span>
          <input name="Email" type="email" autoComplete="email" required placeholder="you@company.com" />
        </label>
        <label>
          <span><span aria-hidden="true">--</span>subject</span>
          <input name="Subject" required placeholder="What’s this about?" />
        </label>
        <label>
          <span><span aria-hidden="true">--</span>message</span>
          <textarea name="Message" required rows={2} placeholder="Tell me about your project…" />
        </label>
        <div className="terminal-actions">
          <button className="button primary" type="submit">
            <Send size={17} aria-hidden="true" />
            Open email draft
          </button>
          <p role="status">
            {draft ? (
              <>
                Draft prepared. Send it from your email app. <a href={draft}>Reopen draft</a>
              </>
            ) : (
              'Review and send in your email app.'
            )}
          </p>
        </div>
      </div>
    </form>
  )
}
