import { useState } from 'react'
import Logo from '../Logo/Logo.jsx'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Monthly Blog', href: '#monthly-blog' },
  { label: 'Monthly Podcast', href: '#monthly-podcast' },
  { label: 'Inspiration', href: '#inspiration' },
  { label: 'Trending Fashion', href: '#trending-fashion' },
  { label: 'Handicraft', href: '#handicraft' },
  { label: 'My Pets', href: '#my-pets' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Recipes', href: '#recipes' },
  { label: 'Grandfathers', href: '#grandfathers' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-[100] border-b border-line bg-night/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-8 gap-y-3 px-[4vw] py-4">
        <Logo />

        {/* <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.15em] text-fog md:inline">
          Issue 014 · July 2026
        </span> */}

        <button
          className="ml-auto flex flex-col gap-[5px] border-none bg-transparent p-2 lg:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="block h-0.5 w-[22px] bg-cloud" />
          <span className="block h-0.5 w-[22px] bg-cloud" />
          <span className="block h-0.5 w-[22px] bg-cloud" />
        </button>

        <nav
          className={`${
            isOpen ? 'flex' : 'hidden'
          } absolute left-0 right-0 top-full flex-col items-stretch border-b border-line bg-night px-[4vw] pb-4 pt-2
          lg:static lg:ml-auto lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:gap-1 lg:border-none lg:bg-transparent lg:p-0`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded px-3 py-[0.6rem] text-[0.86rem] font-medium text-fog transition-colors hover:text-cloud"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#monthly-blog"
          className="hidden flex-shrink-0 rounded-full bg-signal px-5 py-2.5 text-[0.85rem] font-semibold text-night transition-colors hover:bg-cyan-300 lg:inline-block"
        >
          Join the Thinkartpress
        </a>
      </div>
    </header>
  )
}

export default Navbar
