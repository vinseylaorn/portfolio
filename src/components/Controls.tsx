'use client'

import { useEffect, useRef, useState } from 'react'
import { AtSign, Download, Menu, Moon, Send, Sun, UserRound, X } from 'lucide-react'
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
  const prefix = caseStudy ? basePath + '/' : ''

  useEffect(() => {
    if (caseStudy) return
    const update = () => {
      const current = links.filter(
        ([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 150,
      )
      setActive(current.at(-1)?.[0] || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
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
        <nav id="main-navigation" aria-label="Main navigation" className={open ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? 'location' : undefined}
              href={prefix + '#' + id}
              onClick={() => setOpen(false)}
            >
              {label}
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
      <div className="contact-pair">
        <label>
          Your name
          <div className="contact-control">
            <UserRound aria-hidden="true" />
            <input name="Name" autoComplete="name" required placeholder="Full name" />
          </div>
        </label>
        <label>
          Email address
          <div className="contact-control">
            <AtSign aria-hidden="true" />
            <input name="Email" type="email" autoComplete="email" required placeholder="you@company.com" />
          </div>
        </label>
      </div>
      <label>
        Subject
        <input name="Subject" required placeholder="What’s your message about?" />
      </label>
      <label>
        Message
        <textarea name="Message" required rows={5} placeholder="Tell me about your project or opportunity…" />
      </label>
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
          'Review and send your message in your email app.'
        )}
      </p>
    </form>
  )
}
